# State Preservation & Architecture Optimizations

This document explains the subtle state management bugs we encountered when building the real-time GitHub Actions dashboard, and the architectural patterns we used to solve them. These concepts are incredibly important when dealing with asynchronous background workers and distributed state.

## 1. The Polling "Data Erasure" Bug

### The Problem
When a job is running, we rely on a background worker (`HandlePollJobStepsTask`) to poll the GitHub API every 4 seconds to get live terminal step logs. Once it gets the data, it reconstructs the `models.WorkflowJob` object and saves it to the database.

However, the GitHub Jobs API **does not return the `depends_on` information**. Because of this, the `WorkflowJob` struct had a blank (`nil`) `depends_on` array.

When the worker saved this back to the database, the Postgres `UPSERT` operation blindly overwrote the existing `depends_on` column (which contained our hard-earned job UUIDs) with `NULL`. 

Furthermore, the worker then published a Server-Sent Event (SSE) to the frontend with `depends_on: null`. The frontend interpreted this as "this job has no dependencies" and immediately deleted the visual connecting lines on the graph!

### The Database Fix: Postgres `COALESCE`
To protect the database, we modified the `UPSERT` SQL query inside `workflow_repository.go`. 

The Postgres `COALESCE` function returns the first non-null value in a list. By setting the updated column to `COALESCE(EXCLUDED.depends_on, workflow_jobs.depends_on)`, we instructed Postgres: *"If the incoming data (`EXCLUDED`) has a null dependency array, keep the old one!"*

```sql
-- apps/api/internal/repository/workflow_repository.go
INSERT INTO workflow_jobs (...)
VALUES (...)
ON CONFLICT (github_job_id) DO UPDATE SET
    status = EXCLUDED.status,
    -- ...
    -- If the worker sends null, gracefully fallback to the existing DB value
    depends_on = COALESCE(EXCLUDED.depends_on, workflow_jobs.depends_on)
```

### The In-Memory Worker Fix
While `COALESCE` protected our database, the worker was still sending `depends_on: null` directly to the frontend via SSE! 

To fix this, we updated `HandlePollJobStepsTask` to quickly fetch the existing job from the database *before* constructing the SSE payload. This way, we actively copy the dependencies over to the new struct.

```go
// apps/api/internal/workers/server.go

// 1. Fetch the existing job from the DB
existingJob, _ := repository.GetWorkflowJobByGithubID(ctx, jobResp.ID)
var dependsOnJSON json.RawMessage
if existingJob != nil {
    // 2. Preserve the existing dependencies!
    dependsOnJSON = existingJob.DependsOn
}

job := &models.WorkflowJob{
    RunID:       payload.RunID,
    GithubJobID: jobResp.ID,
    // ...
    Steps:       jobResp.Steps,
    DependsOn:   dependsOnJSON, // 3. Pass it to the struct
}
```

---

## 2. The Frontend State Merge

Because our React frontend (`use-simulated-run.ts`) maintains the live list of jobs, it receives the constant stream of SSE updates. When merging a new update into the existing list, we use the Javascript spread operator (`...`) to ensure we don't accidentally drop properties that the backend forgot to send.

```typescript
// apps/web/hooks/use-simulated-run.ts
return currentJobs.map((j) => {
    if (j.id === jobUpdate.id) {
    return {
        ...j, // Copies over EVERYTHING from the existing job state (including dependsOn)
        status: mappedJob.status, // Overwrites just the status
        durationSec: mappedJob.durationSec || j.durationSec,
        steps: mappedJob.steps.length > 0 ? mappedJob.steps : j.steps
    }
    }
    return j
})
```
By doing this, if the backend sends an empty array of steps or a missing duration, the frontend gracefully falls back to what it already had.

---

## 3. Optimizing YAML Network Requests

### The Problem
When a user pushes code, GitHub sends multiple `workflow_run` webhooks over the lifecycle of the run (e.g., `requested`, `in_progress`, `completed`). 

Our original code blindly fetched the `.yml` file from GitHub via the REST API every single time one of these webhooks arrived. If a run had 3 webhooks, we downloaded the exact same YAML 3 times, wasting network bandwidth and risking API rate limits.

### The Solution
We optimized `HandleWorkflowRunTask` to first check our local Postgres database to see if we already downloaded and parsed the `workflow_graph` for this specific run.

```go
// apps/api/internal/workers/server.go

// 1. Check if the run exists in the DB
existingRun, _ := repository.GetWorkflowRunByGithubID(ctx, payload.WorkflowRun.ID)

var workflowGraphJSON []byte

if existingRun != nil && len(existingRun.WorkflowGraph) > 0 {
    // 2. We already parsed it! Use the cached version.
    workflowGraphJSON = existingRun.WorkflowGraph
} else if payload.Action == "requested" || payload.Action == "in_progress" {
    // 3. We haven't fetched it yet. Use the head_sha to get the EXACT 
    // version of the file for this commit from GitHub.
    graph, _ := helper.FetchAndParseWorkflowYAML(
        // ...
        payload.WorkflowRun.HeadSha,
        token,
    )
    workflowGraphJSON, _ = json.Marshal(graph)
}
```

**Why we use `HeadSha`:**
Notice that we request the YAML file using `payload.WorkflowRun.HeadSha` (the exact Git Commit Hash). This guarantees that if a user edits their `.yml` file and commits the code, the *new* run will fetch the newly edited YAML perfectly, while older runs will still point to their historically accurate graphs!
