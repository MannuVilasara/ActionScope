# ActionScope API Design

## Overview

ActionScope follows an API-first architecture.

The frontend, future CLI, and potential third-party integrations should all consume the same API.

The API is responsible for:

* authentication
* repository management
* workflow data retrieval
* log access
* analytics access
* real-time updates

The API is NOT responsible for:

* heavy workflow processing
* analytics computation
* log parsing

Those responsibilities belong to background workers.

---

# API Principles

## Consistency

All endpoints should follow predictable naming conventions.

Good:

```text
/api/v1/repositories
/api/v1/workflow-runs
/api/v1/analytics
```

Bad:

```text
/api/repos
/api/getRuns
/api/workflowData
```

---

## Versioning

Every endpoint must be versioned.

Current version:

```text
/api/v1
```

Examples:

```text
/api/v1/repositories
/api/v1/workflow-runs
```

Future breaking changes should create:

```text
/api/v2
```

without affecting existing clients.

---

## Resource-Oriented Design

The API should be organized around resources.

Core resources:

* Users
* Repositories
* Workflow Runs
* Workflow Jobs
* Logs
* Analytics

---

## Stateless Requests

Each request should contain all required context.

The API should not depend on server-side session state.

Authentication should be token-based.

---

# Authentication

## Purpose

Identify users and authorize access to repositories.

---

## Login Flow

User clicks:

```text
Login with GitHub
```

Flow:

```text
Frontend
    ↓
GitHub OAuth
    ↓
Backend Callback
    ↓
JWT Issued
    ↓
Authenticated Requests
```

---

## Endpoints

### Current User

```http
GET /api/v1/auth/me
```

Returns:

```json
{
  "data": {
    "id": "...",
    "username": "..."
  }
}
```

---

### GitHub Login

```http
GET /api/v1/auth/github/login
```

Redirects user to GitHub.

---

### GitHub Callback

```http
GET /api/v1/auth/github/callback
```

Completes OAuth flow.

---

### Logout

```http
POST /api/v1/auth/logout
```

Invalidates session/token.

---

# Repositories

## Purpose

Manage repositories connected to ActionScope.

---

## List Repositories

```http
GET /api/v1/repositories
```

Returns repositories visible to the user.

---

## Repository Details

```http
GET /api/v1/repositories/:id
```

Returns:

* repository metadata
* installation information
* workflow statistics

---

## Sync Repository

```http
POST /api/v1/repositories/:id/sync
```

Triggers repository refresh.

Use cases:

* newly added workflows
* metadata updates

---

# Workflow Runs

## Purpose

Access workflow execution history.

---

## List Workflow Runs

```http
GET /api/v1/repositories/:id/workflow-runs
```

Optional filters:

```text
status
branch
event
workflow_name
```

---

Example:

```http
GET /api/v1/repositories/:id/workflow-runs?status=failed
```

---

## Workflow Run Details

```http
GET /api/v1/workflow-runs/:id
```

Returns:

* workflow metadata
* status
* timings
* actor
* commit information

---

## Workflow Graph

```http
GET /api/v1/workflow-runs/:id/graph
```

Returns DAG information.

Example:

```json
{
  "nodes": [],
  "edges": []
}
```

---

# Workflow Jobs

## Purpose

Expose job-level information.

---

## List Jobs

```http
GET /api/v1/workflow-runs/:id/jobs
```

Returns all jobs for a workflow run.

---

## Job Details

```http
GET /api/v1/jobs/:id
```

Returns:

* job metadata
* runner information
* duration
* status
* conclusion

---

# Logs

## Purpose

Provide secure access to workflow logs.

---

## Log Metadata

```http
GET /api/v1/workflow-runs/:id/logs
```

Returns:

* availability
* size
* processing state

---

## Download Logs

```http
GET /api/v1/workflow-runs/:id/logs/download
```

Returns log file.

---

## Stream Logs

```http
GET /api/v1/workflow-runs/:id/logs/stream
```

Used for real-time updates.

Implemented using:

* WebSockets
* Server-Sent Events

Final implementation decision can be made later.

---

# Analytics

## Purpose

Provide repository-level insights.

Analytics data should be precomputed by workers.

The API only serves existing results.

---

## Repository Analytics

```http
GET /api/v1/repositories/:id/analytics
```

Example response:

```json
{
  "data": {
    "successRate": 96.2,
    "averageDuration": 182,
    "totalRuns": 543
  }
}
```

---

## Workflow Metrics

```http
GET /api/v1/repositories/:id/metrics
```

Returns:

* run frequency
* failure rate
* duration trends

---

# Realtime

## Purpose

Provide live updates without page refreshes.

---

## WebSocket Connection

```http
GET /api/v1/ws
```

Clients subscribe to events.

---

## Event Types

Workflow Events:

```text
workflow.started
workflow.completed
workflow.failed
```

Job Events:

```text
job.started
job.completed
job.failed
```

Log Events:

```text
log.received
```

---

## Event Structure

```json
{
  "type": "workflow.completed",
  "timestamp": "...",
  "payload": {}
}
```

---

# Pagination

Large collections must support pagination.

---

## Query Parameters

```text
page
page_size
```

Example:

```http
GET /api/v1/repositories?page=1&page_size=20
```

---

## Response Format

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 100,
    "totalPages": 5
  }
}
```

---

# Filtering

Supported filters should be query parameters.

Examples:

```http
GET /api/v1/workflow-runs?status=failed
```

```http
GET /api/v1/workflow-runs?branch=main
```

```http
GET /api/v1/workflow-runs?event=push
```

Multiple filters should be composable.

---

# Error Handling

Every error response must follow the same structure.

---

## Error Response

```json
{
  "error": {
    "code": "repository_not_found",
    "message": "Repository not found"
  }
}
```

---

## Common Error Codes

```text
unauthorized
forbidden
repository_not_found
workflow_not_found
job_not_found
invalid_request
internal_error
```

---

# Success Responses

All successful responses should use a consistent wrapper.

---

## Object Response

```json
{
  "data": {}
}
```

---

## Collection Response

```json
{
  "data": [],
  "pagination": {}
}
```

---

# Authorization Rules

Users may only access:

* repositories installed through their GitHub App installation
* repositories explicitly granted to them

Unauthorized access must return:

```http
403 Forbidden
```

---

# Future API Modules

Not part of MVP.

Potential additions:

* organizations
* teams
* notifications
* AI insights
* billing
* audit logs

These should be added without breaking existing endpoints.

---

# Goals

The ActionScope API should be:

* versioned
* consistent
* predictable
* resource-oriented
* secure
* scalable

The API should remain simple enough that both the frontend and future CLI clients can consume it without special handling.

