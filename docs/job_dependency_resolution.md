# Resolving GitHub Actions Job Dependencies

## The Problem
When reconstructing a timeline of a GitHub Actions workflow execution, a crucial feature is displaying the dependency graph between jobs (i.e., which job waits for another job to complete before it starts). 

In the official GitHub Actions UI, you can see these structural links. However, when consuming GitHub Webhooks (e.g., `workflow_run` or `workflow_job`) or when polling the GitHub Actions REST API, **GitHub does not provide the `needs` array** that defines these dependencies. The payloads tell us when a job started, when it completed, and what its steps were, but not what it depended on.

## The Solution
Since the dependency graph is statically defined inside the `.yml` workflow file located in the repository's `.github/workflows/` directory, the only way to reconstruct the graph is to read and parse that YAML file directly.

We designed a solution that:
1. Catches the moment a workflow run starts.
2. Uses the GitHub Contents API to fetch the `.yml` file at the specific commit SHA that triggered the run.
3. Parses the YAML to extract the `needs` keys for every job.
4. Maps these text-based job names to the actual numerical GitHub Job IDs as the jobs arrive via webhooks or polling.

## Implementation Steps

### 1. Database Schema Additions
To store this new data efficiently without having to parse the YAML file repeatedly, we added two new JSONB columns to our database:
- `workflow_graph` on the `workflow_runs` table: Stores the full, parsed dependency graph (Job Name -> Needs array) for the entire run.
- `depends_on` on the `workflow_jobs` table: Stores an array of integer `github_job_id`s that a specific job depends on.

### 2. YAML Parsing Engine
We created a custom parser (`internal/helper/yaml.go`) using `github.com/goccy/go-yaml`.
- It uses an Installation Access Token (JWT) to authenticate with the GitHub API.
- It fetches the raw YAML using `GET /repos/{owner}/{repo}/contents/{path}?ref={sha}`.
- It unmarshals the YAML, safely handling the fact that the `needs` keyword in GitHub Actions can be either a single string (`needs: build`) or an array of strings (`needs: [lint, test]`).
- It produces an array of `GraphNode` structs containing the job key, display name, and its dependencies.

### 3. Worker Integration
Our background worker queue (`asynq`) processes the incoming webhooks:

**Run Initialization (`HandleWorkflowRunTask`)**:
When a `workflow_run` event arrives with the `requested` or `in_progress` action, the worker immediately triggers the YAML parser. It saves the resulting graph into the `workflow_runs` table.

**Job Resolution (`HandleWorkflowJobTask`)**:
When a `workflow_job` event arrives, the worker:
1. Loads the `workflow_graph` from the parent run.
2. Finds the job's node in the graph to see what text-based job names it depends on.
3. Queries the database for existing jobs in the same run to find the corresponding `github_job_id`s for those names.
4. Saves the resolved integer IDs into the `depends_on` column of the `workflow_jobs` table.
5. Emits the updated job data to the frontend via Redis Pub/Sub.

## Conclusion
By combining the static structural data from the repository's source code with the dynamic execution data from the webhooks, we successfully reconstructed the full execution graph of any GitHub Action workflow.
