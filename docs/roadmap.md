
# ActionScope Roadmap

## Project Vision

ActionScope is a CI/CD observability platform focused on making GitHub Actions easier to understand, debug, and analyze.

The long-term vision is to become a central dashboard for CI/CD visibility.

The MVP focuses entirely on GitHub Actions.

---

# Guiding Principles

## Build Vertically

Do not build every backend component first.

Instead:

1. Build a feature end-to-end.
2. Make it work.
3. Improve it later.

Example:

```text
Bad:
- Build all APIs
- Build all database tables
- Build all workers

Good:
- Connect GitHub
- Sync repositories
- Display repositories
```

Ship complete slices.

---

## Prioritize User Value

Features should be implemented in the following order:

1. Visibility
2. Reliability
3. Analytics
4. Intelligence

Not:

1. AI
2. Fancy UI
3. Marketing pages

---

# Phase 1 — Foundation

## Goal

Create a development environment and project skeleton.

---

## Deliverables

### Backend

* Go project initialized
* Gin configured
* PostgreSQL connected
* Redis connected

### Frontend

* Next.js initialized
* Tailwind configured
* shadcn/ui configured

### Infrastructure

* Docker Compose
* PostgreSQL
* Redis
* MinIO

### Tooling

* golangci-lint
* air
* makefile

---

## Exit Criteria

You can run:

```bash
docker compose up
```

and the entire local environment starts successfully.

---

# Phase 2 — Authentication

## Goal

Allow users to sign in with GitHub.

---

## Tasks

### GitHub App

Create:

* GitHub App
* permissions
* installation flow

---

### OAuth

Implement:

* login
* callback
* JWT/session handling

---

### User Persistence

Store:

* GitHub ID
* username
* avatar

---

## Exit Criteria

User can:

* sign in
* sign out
* view profile

---

# Phase 3 — Repository Sync

## Goal

Import repositories from GitHub.

---

## Tasks

### Repository Discovery

Fetch:

* repository name
* owner
* visibility
* default branch

---

### Persistence

Store repositories in PostgreSQL.

---

### Repository Dashboard

Create first dashboard page.

Display:

* repository name
* owner
* sync status

---

## Exit Criteria

User can see connected repositories.

---

# Phase 4 — Webhook Infrastructure

## Goal

Receive GitHub events reliably.

---

## Tasks

### Webhook Receiver

Support:

* workflow_run
* workflow_job

---

### Signature Validation

Verify:

* X-Hub-Signature-256

---

### Queue Integration

Push events into Redis/Asynq.

---

### Workers

Create first worker process.

---

## Exit Criteria

GitHub events enter the queue successfully.

---

# Phase 5 — Workflow Runs

## Goal

Store workflow execution history.

---

## Tasks

### Workflow Processor

Process:

* status
* branch
* actor
* event
* timing

---

### Database Storage

Populate:

* workflow_runs

---

### UI

Create workflow run list page.

Display:

* status
* duration
* branch
* timestamp

---

## Exit Criteria

Workflow history is visible in the UI.

---

# Phase 6 — Workflow Jobs

## Goal

Provide job-level visibility.

---

## Tasks

### Job Processor

Store:

* job name
* status
* duration
* runner

---

### Job View

Create:

* workflow details page

Display:

* jobs
* timings
* failures

---

## Exit Criteria

Workflow details page works.

---

# Phase 7 — Workflow Graphs

## Goal

Visualize workflow execution.

---

## Tasks

### YAML Parsing

Parse:

```yaml
needs:
```

relationships.

---

### Graph Generation

Generate:

* nodes
* edges

Store graph in database.

---

### Visualization

Use React Flow.

Render workflow DAG.

---

## Exit Criteria

Workflow graph renders correctly.

---

# Phase 8 — Logs

## Goal

Provide log visibility.

---

## Tasks

### Log Retrieval

Download logs from GitHub.

---

### Object Storage

Store logs in MinIO.

---

### Log Metadata

Store references in PostgreSQL.

---

### Log Viewer

Display:

* searchable logs
* collapsible sections

---

## Exit Criteria

Logs can be viewed from the UI.

---

# Phase 9 — Realtime Updates

## Goal

Make ActionScope feel live.

---

## Tasks

### WebSockets

Create websocket gateway.

---

### Event Broadcasting

Push:

* workflow updates
* job updates
* logs

---

### Frontend Updates

Update UI without refresh.

---

## Exit Criteria

Workflow status changes appear instantly.

---

# Phase 10 — Analytics

## Goal

Transform data into insights.

---

## Metrics

Calculate:

* success rate
* average duration
* failure rate
* run frequency

---

## Workers

Create scheduled analytics jobs.

---

## Dashboard

Create analytics page.

---

## Exit Criteria

Repository health metrics are available.

---

# Phase 11 — Production Deployment

## Goal

Deploy ActionScope publicly.

---

## Tasks

### CI/CD

Deploy through GitHub Actions.

---

### Reverse Proxy

Use:

* Caddy

or

* Nginx

---

### Monitoring

Install:

* Prometheus
* Grafana

Monitor:

* API latency
* worker failures
* queue depth

---

### Backups

Backup:

* PostgreSQL
* MinIO metadata

---

## Exit Criteria

Public deployment is stable.

---

# Phase 12 — Intelligence Layer

## Goal

Provide debugging assistance.

---

## Features

### Failure Summaries

Analyze logs.

Generate:

* probable causes
* suggested fixes

---

### Optimization Suggestions

Examples:

* caching opportunities
* parallel execution opportunities

---

### Flaky Workflow Detection

Identify unstable workflows.

---

## Exit Criteria

AI-generated insights appear in workflow pages.

---

# MVP Definition

ActionScope MVP is complete when:

✅ GitHub Login

✅ Repository Sync

✅ Workflow History

✅ Workflow Details

✅ DAG Visualization

✅ Logs Viewer

✅ Basic Analytics

Everything else is post-MVP.

---

# Anti-Goals

Do NOT build these before MVP:

❌ Teams

❌ Billing

❌ Organizations

❌ Multi-provider CI

❌ Mobile App

❌ AI Features

❌ Kubernetes Deployment

These are distractions.

---

# Success Criteria

By the end of MVP:

A developer can:

1. Connect GitHub.
2. Select a repository.
3. View workflow history.
4. Visualize workflow execution.
5. Inspect logs.
6. Analyze failures.
7. Track repository health.

At that point, ActionScope becomes a real product rather than a portfolio project.
