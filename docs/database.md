# ActionScope Database Design

## Philosophy

The database stores structured CI/CD data.

It should answer questions like:

* What workflows ran yesterday?
* Which jobs fail most often?
* What is the average build duration?
* Which repositories have the highest failure rates?

The database is NOT responsible for:

* raw logs
* artifacts
* large files

Those belong in object storage.

---

# Entity Relationships

```text
User
 └── Installation
      └── Repository
            └── WorkflowRun
                  ├── WorkflowJob
                  └── WorkflowGraph

Repository
 └── AnalyticsSnapshot
```

---

# users

Represents authenticated users.

```sql
users
```

| Column     | Type      |
| ---------- | --------- |
| id         | UUID      |
| github_id  | BIGINT    |
| username   | TEXT      |
| avatar_url | TEXT      |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

Indexes:

* github_id unique

Purpose:

Maps GitHub users to ActionScope users.

---

# installations

Represents GitHub App installations.

```sql
installations
```

| Column                 | Type      |
| ---------------------- | --------- |
| id                     | UUID      |
| github_installation_id | BIGINT    |
| owner_type             | TEXT      |
| owner_name             | TEXT      |
| created_at             | TIMESTAMP |

Indexes:

* github_installation_id unique

Purpose:

Connects GitHub App installations to repositories.

---

# repositories

Tracked repositories.

```sql
repositories
```

| Column          | Type      |
| --------------- | --------- |
| id              | UUID      |
| installation_id | UUID      |
| github_repo_id  | BIGINT    |
| owner           | TEXT      |
| name            | TEXT      |
| default_branch  | TEXT      |
| private         | BOOLEAN   |
| created_at      | TIMESTAMP |
| updated_at      | TIMESTAMP |

Indexes:

* github_repo_id unique
* installation_id

Purpose:

Root entity for workflow tracking.

---

# workflow_runs

Most important table.

Represents a single workflow execution.

```sql
workflow_runs
```

| Column           | Type      |
| ---------------- | --------- |
| id               | UUID      |
| repository_id    | UUID      |
| github_run_id    | BIGINT    |
| workflow_name    | TEXT      |
| branch           | TEXT      |
| commit_sha       | TEXT      |
| actor            | TEXT      |
| status           | TEXT      |
| conclusion       | TEXT      |
| event            | TEXT      |
| started_at       | TIMESTAMP |
| completed_at     | TIMESTAMP |
| duration_seconds | INTEGER   |
| created_at       | TIMESTAMP |

Indexes:

* github_run_id unique
* repository_id
* status
* started_at

Purpose:

Stores workflow execution history.

---

# workflow_jobs

Represents individual jobs inside a workflow.

```sql
workflow_jobs
```

| Column           | Type      |
| ---------------- | --------- |
| id               | UUID      |
| workflow_run_id  | UUID      |
| github_job_id    | BIGINT    |
| name             | TEXT      |
| runner_name      | TEXT      |
| status           | TEXT      |
| conclusion       | TEXT      |
| started_at       | TIMESTAMP |
| completed_at     | TIMESTAMP |
| duration_seconds | INTEGER   |

Indexes:

* workflow_run_id
* github_job_id unique

Purpose:

Provides job-level analytics.

---

# workflow_graphs

Stores generated DAGs.

```sql
workflow_graphs
```

| Column          | Type      |
| --------------- | --------- |
| id              | UUID      |
| workflow_run_id | UUID      |
| graph_json      | JSONB     |
| generated_at    | TIMESTAMP |

Purpose:

Stores parsed workflow dependency graph.

Example:

```json
{
  "nodes": [],
  "edges": []
}
```

---

# log_objects

Metadata only.

Actual logs live in object storage.

```sql
log_objects
```

| Column          | Type      |
| --------------- | --------- |
| id              | UUID      |
| workflow_run_id | UUID      |
| storage_key     | TEXT      |
| compressed_size | BIGINT    |
| created_at      | TIMESTAMP |

Purpose:

Maps workflow runs to log files.

---

# analytics_snapshots

Precomputed metrics.

```sql
analytics_snapshots
```

| Column               | Type    |
| -------------------- | ------- |
| id                   | UUID    |
| repository_id        | UUID    |
| success_rate         | NUMERIC |
| avg_duration_seconds | INTEGER |
| total_runs           | INTEGER |
| failed_runs          | INTEGER |
| snapshot_date        | DATE    |

Purpose:

Fast analytics queries.

Avoids expensive aggregations.

---

# Future Tables

Do NOT build initially.

Possible additions:

* organizations
* teams
* notifications
* ai_insights
* billing
* audit_logs

---

# Database Rules

1. UUID primary keys everywhere.
2. Never store raw logs.
3. Prefer JSONB only for flexible structures.
4. Add indexes early.
5. Analytics should be precomputed whenever possible.

---

# Most Important Queries

The schema should efficiently answer:

1. Recent workflow runs.
2. Workflow failure history.
3. Repository health metrics.
4. Job duration trends.
5. Flaky workflow detection.
6. Workflow graph retrieval.
7. Log retrieval.
