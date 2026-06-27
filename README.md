# ActionScope
Github Actions CI/CD observability platform
# ActionScope

CI/CD observability for GitHub Actions — collect workflow execution data, process it, and present dashboards, workflow graphs, logs and analytics so teams can monitor and troubleshoot their pipelines.

## Key features
- Real-time workflow & job monitoring (websocket updates)
- Structured storage of workflow runs, jobs and derived analytics
- Log ingestion, compression and object storage (S3/MinIO)
- Task queue + worker architecture for reliable, asynchronous processing (Redis + Asynq)
- Frontend dashboard and logs viewer (Next.js)

## Stack
- Languages: Go (backend), TypeScript / Next.js (frontend)
- Runtime / Frameworks: Go module-based backend, Next.js app-router frontend
- Data & infra: PostgreSQL, Redis, S3-compatible object storage (MinIO for dev)
- Notable libraries/tools: Asynq (queue), OpenTelemetry for tracing, Next.js + Tailwind/shadcn/ui for frontend
