# Log Retrieval Architecture

## Problem Statement
When GitHub Actions jobs complete, they generate text logs that users need to view on our dashboard. These logs can be massive (hundreds of megabytes). We needed a system to fetch, store, and serve these logs without:
1. Blocking our webhook receivers.
2. Exhausting server RAM by buffering large strings.
3. Bloating our PostgreSQL database with large blobs.

## Architecture Overview
We implemented an asynchronous pipeline utilizing **MinIO** (S3-compatible Object Storage) for file persistence, **Asynq** for background processing, and **Pre-Signed URLs** for secure, low-overhead frontend delivery.

### Step-by-Step Execution Flow

#### 1. The Trigger (Webhook Receiver)
We hook into the `workflow_job` webhook. When a job's `action` evaluates to `"completed"`, the `HandleWorkflowJobTask` enqueues a `DownloadJobLogsPayload` to our Redis-backed Asynq worker pool.
* **Why?** Webhooks require sub-second acknowledgment. Offloading the actual download to a background worker prevents GitHub from timing out the webhook delivery.

#### 2. The Worker Process
The `HandleDownloadJobLogsTask` picks up the payload. It generates a short-lived GitHub Installation Access Token and initiates an HTTP GET request to the GitHub REST API (`/actions/jobs/{job_id}/logs`). GitHub natively responds with a 302 redirect to their own temporary S3 bucket, which the Go HTTP client automatically follows.

#### 3. Direct Stream Piping (RAM Optimization)
This is the most critical technical decision in the pipeline. Instead of reading the `resp.Body` into a string or byte array, we pass the `io.Reader` directly into our MinIO `PutObject` function (`storage.UploadLog`).
* **Why?** Go handles piping the TCP stream directly from GitHub into the TCP stream to MinIO. This ensures our memory footprint remains virtually zero regardless of how large the log file is, preventing Out-Of-Memory (OOM) crashes.

#### 4. Database Association & Real-time Notification
Once the upload completes, we generate a unique `objectKey` (e.g., `runs/{run_id}/jobs/{job_id}.txt`) and persist it to the `log_key` column on our `workflow_jobs` table. Finally, we publish a Redis PubSub event to notify the frontend via WebSockets that the log is ready.

---

## Serving the Logs (API & Security)

We implemented an API endpoint: `GET /api/v1/jobs/:job_id/logs`

When the frontend requests a log, we do not stream the log content through our Go backend. Instead, we use a **Pre-Signed URL** strategy coupled with strict authorization checks.

#### 1. CQRS Pattern for Authorization
To authorize the request, we must verify that the authenticated User actually owns the Repository that the Job belongs to. Doing this via standard ORM methods would require multiple database round-trips.
* **Solution:** We introduced a `customrepo` package (an implementation of the CQRS pattern) to isolate highly-specific, read-only SQL queries. Our custom `JOIN` query fetches the `log_key` and the `repository.user_id` in a single execution. If the `user_id` does not match the JWT token making the request, we return a `403 Forbidden`.

#### 2. Pre-Signed URLs
If authorized, the backend generates an AWS/MinIO Pre-Signed URL valid for a short duration and returns it as a JSON payload to the client.
* **Why?** This prevents IDOR (Insecure Direct Object Reference) vulnerabilities since the client never knows the actual bucket keys. Furthermore, it completely offloads the bandwidth of serving massive text files away from our API servers and directly onto the object storage cluster.
