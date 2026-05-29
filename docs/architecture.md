
# ActionScope Architecture

## Overview

ActionScope is a CI/CD observability platform focused on GitHub Actions.

Its purpose is to collect workflow execution data from GitHub, process it into a structured format, and present it through dashboards, workflow graphs, logs, and analytics.

The system is event-driven.

GitHub emits events → ActionScope processes them → data is stored → users visualize and analyze it.

---

# High-Level Architecture

```text
GitHub
   │
   │ Webhooks
   ▼
Webhook Receiver
   │
   ▼
Task Queue (Redis + Asynq)
   │
   ▼
Workers
   │
   ├── Workflow Processor
   ├── Job Processor
   ├── Log Processor
   └── Analytics Processor
   │
   ▼
PostgreSQL + Object Storage
   │
   ▼
API Layer
   │
   ▼
Frontend
```

---

# Design Principles

## 1. Modular Monolith

ActionScope begins as a single backend service.

Not microservices.

Reason:

* simpler deployment
* easier debugging
* faster development
* fewer infrastructure concerns

The codebase should be modular internally while remaining deployable as one application.

---

## 2. Event-Driven Processing

GitHub generates events.

Examples:

* workflow_run
* workflow_job
* check_suite

Events should never be processed directly in the HTTP request lifecycle.

Instead:

1. Receive webhook
2. Validate signature
3. Store minimal information
4. Push task to queue
5. Return 200 immediately

This prevents GitHub retries and improves reliability.

---

## 3. Asynchronous Workloads

Many operations are expensive:

* downloading logs
* analytics generation
* graph generation

These should happen in workers.

Never block user requests.

---

## 4. API First

The frontend consumes the same APIs that external clients could use.

Benefits:

* future CLI support
* easier testing
* possible public API

---

# Core Components

## Frontend

Responsibilities:

* authentication
* dashboards
* workflow visualization
* logs viewer
* analytics pages

Technology:

* Next.js
* Tailwind
* shadcn/ui

The frontend should contain minimal business logic.

Business logic belongs in backend services.

---

## API Layer

Responsibilities:

* authentication
* authorization
* repository management
* workflow queries
* analytics queries

The API layer should not perform heavy computation.

It retrieves data and coordinates services.

---

## Queue Layer

Responsibilities:

* decouple ingestion from processing
* retries
* scheduling

Technology:

* Redis
* Asynq

Queueing is critical because GitHub may emit bursts of events.

---

## Worker Layer

The worker layer performs actual processing.

### Workflow Worker

Processes workflow run events.

Responsibilities:

* fetch workflow details
* calculate durations
* update status

---

### Job Worker

Processes workflow job events.

Responsibilities:

* create/update jobs
* calculate timings
* detect failures

---

### Log Worker

Processes logs.

Responsibilities:

* download logs
* compress logs
* upload to storage
* extract metadata

---

### Analytics Worker

Computes derived metrics.

Examples:

* average duration
* success rate
* flaky workflow detection

---

## Database Layer

Technology:

* PostgreSQL

Stores structured information.

Examples:

* users
* repositories
* workflow runs
* workflow jobs
* analytics summaries

The database should not store raw logs.

---

## Object Storage Layer

Technology:

* MinIO (development)
* S3 compatible storage (production)

Stores:

* logs
* artifacts
* large blobs

Reason:

Logs can become very large and are not suitable for PostgreSQL.

---

# Request Lifecycle

## Viewing Repository Dashboard

```text
User
  │
  ▼
Frontend
  │
  ▼
API
  │
  ▼
PostgreSQL
  │
  ▼
Response
```

No workers involved.

Dashboard data is already computed.

---

## Workflow Run Event

```text
GitHub
  │
  ▼
Webhook
  │
  ▼
Queue
  │
  ▼
Worker
  │
  ▼
Database
```

The webhook request should remain lightweight.

---

# Real-Time Updates

ActionScope should support live workflow monitoring.

Mechanism:

```text
Worker
  │
  ▼
WebSocket Hub
  │
  ▼
Connected Clients
```

Examples:

* job started
* job completed
* workflow failed
* log line received

Users should not need to refresh the page.

---

# Security Model

## Authentication

GitHub OAuth.

Users authenticate through GitHub.

---

## Authorization

Users can only access:

* repositories they installed
* repositories they own
* repositories explicitly shared with them

---

## Webhook Validation

Every webhook must verify:

* payload integrity
* GitHub signature

Invalid requests are rejected immediately.

---

# Observability

ActionScope should observe itself.

Metrics:

* webhook throughput
* queue size
* worker latency
* API latency
* websocket connections

Logging:

* structured JSON logs
* request IDs
* trace IDs

Tracing:

* OpenTelemetry

---

# Scaling Strategy

Initial deployment:

```text
1 API Instance
1 Worker Instance
1 PostgreSQL
1 Redis
```

Later:

```text
Multiple API Instances
Multiple Workers
Shared Redis
Shared PostgreSQL
Shared Object Storage
```

The architecture should scale horizontally without major redesign.

---

# Future Expansion

The architecture should support additional CI providers:

* GitHub Actions
* GitLab CI
* Jenkins
* CircleCI

Provider-specific logic should be isolated behind interfaces.

Example:

WorkflowProvider

* FetchRun()
* FetchJobs()
* FetchLogs()

GitHub becomes one implementation of that interface.

This prevents vendor lock-in inside the codebase.

---

# Architecture Goals

ActionScope should be:

* reliable
* observable
* event-driven
* horizontally scalable
* API-first
* provider-agnostic in the future

The first version does not need to be perfect.

It needs to establish a foundation that allows future features without major rewrites.
