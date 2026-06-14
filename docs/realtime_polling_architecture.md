# Real-Time Polling Architecture

## The Problem
GitHub's Webhook architecture (`workflow_job` and `workflow_run` events) only emits events when an entire job or run changes state (e.g., transitions from `queued` to `in_progress`, or `in_progress` to `completed`). It **does not** emit webhook events when individual steps inside a job start or complete. 

This creates a significant visibility gap: without step-level events, the frontend jumps abruptly from showing no steps, straight to showing all steps as completed once the entire job finishes.

## The Solution: Active Job Poller
To achieve true real-time step observability, ActionScope employs a custom **Active Job Poller** using `asynq`. Instead of relying solely on push-based webhooks, the system actively queries the GitHub REST API (`GET /repos/{owner}/{repo}/actions/jobs/{job_id}`) which *does* track live step progression.

However, polling a third-party API aggressively introduces severe rate-limiting concerns. ActionScope circumvents this using two major optimizations: **Demand-Driven Polling** and **Conditional Requests (ETags)**.

### 1. Demand-Driven Polling (Redis Tracking)
To prevent wasting API rate limits on background jobs that no one is watching, ActionScope only polls jobs if a user is actively viewing the Run Dashboard.

1. **Connection Registration**: When a user opens the Run Dashboard, the frontend establishes an SSE connection (`GET /api/v1/runs/{id}/stream`). The backend registers this connection in Redis (e.g., `SADD active_streams {run_id}`).
2. **Targeted Polling**: When a `workflow_job` transitions to `in_progress`, an `asynq` task (`TypePollJobSteps`) is queued.
3. **Execution Gate**: Before the worker executes the GitHub API request, it checks Redis. If the `run_id` is *not* in `active_streams`, the worker gracefully exits and defers to standard webhooks. If the `run_id` *is* active, it polls the API.
4. **Cleanup**: When the user closes the dashboard tab, the SSE connection drops, the `run_id` is removed from Redis, and the polling worker terminates automatically.

This ensures 99% of background jobs consume exactly 0 rate limit points for polling.

### 2. Conditional Requests (ETags)
Even when a user is actively watching a job, polling every 4 seconds could consume 900 requests per hour per job. 

To mitigate this, ActionScope utilizes GitHub's support for HTTP `ETag` headers:
1. When the `asynq` worker fetches the job state, it extracts the `ETag` header from the response and caches it in Redis.
2. On the next polling iteration (4 seconds later), the worker includes the header `If-None-Match: <Cached-ETag>`.
3. If no new steps have started or completed, GitHub returns a lightweight `304 Not Modified` response.
4. **Crucially, GitHub does not count `304 Not Modified` responses against the primary API rate limit.**

### 3. Real-Time Broadcast
When the GitHub API returns a `200 OK` (indicating the step state has mutated), the backend updates the job record in the PostgreSQL database and immediately broadcasts the updated step array via Redis PubSub.

The SSE handler picks up this broadcast and pushes the new JSON payload to the React frontend, allowing the UI to instantly transition the individual step badges from `queued` to `running` to `success`.

## Summary
By combining `asynq` background workers with Redis connection tracking and ETag caching, ActionScope achieves the illusion of a WebSocket-based real-time CI/CD dashboard, while remaining strictly within the bounds of standard GitHub App rate limits.
