package repository

import (
	"api/internal/db"
	"api/internal/models"
	"context"
	"fmt"
	"time"

	"github.com/google/uuid"
)

func UpsertWorkflowRun(ctx context.Context, run *models.WorkflowRun) error {
	if run.ID == "" {
		run.ID = uuid.New().String()
	}
	now := time.Now()

	query := `
		INSERT INTO workflow_runs (
			id, repository_id, github_run_id, name, status, conclusion, event, actor, branch, duration_ms, started_at, completed_at, created_at, updated_at
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14
		)
		ON CONFLICT (github_run_id) DO UPDATE SET
			status = EXCLUDED.status,
			conclusion = EXCLUDED.conclusion,
			duration_ms = EXCLUDED.duration_ms,
			completed_at = EXCLUDED.completed_at,
			updated_at = EXCLUDED.updated_at
	`

	_, err := db.Pool.Exec(ctx, query,
		run.ID, run.RepositoryID, run.GithubRunID, run.Name, run.Status, run.Conclusion,
		run.Event, run.Actor, run.Branch, run.DurationMs, run.StartedAt, run.CompletedAt,
		now, now,
	)

	if err != nil {
		return fmt.Errorf("failed to upsert workflow run: %w", err)
	}
	return nil
}

func UpsertWorkflowJob(ctx context.Context, job *models.WorkflowJob) error {
	if job.ID == "" {
		job.ID = uuid.New().String()
	}
	now := time.Now()

	query := `
		INSERT INTO workflow_jobs (
			id, run_id, github_job_id, name, status, conclusion, runner_name, duration_ms, started_at, completed_at, created_at, updated_at, steps
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13
		)
		ON CONFLICT (github_job_id) DO UPDATE SET
			status = EXCLUDED.status,
			conclusion = EXCLUDED.conclusion,
			runner_name = EXCLUDED.runner_name,
			duration_ms = EXCLUDED.duration_ms,
			completed_at = EXCLUDED.completed_at,
			updated_at = EXCLUDED.updated_at,
			steps = EXCLUDED.steps
	`

	_, err := db.Pool.Exec(ctx, query,
		job.ID, job.RunID, job.GithubJobID, job.Name, job.Status, job.Conclusion,
		job.RunnerName, job.DurationMs, job.StartedAt, job.CompletedAt,
		now, now, job.Steps,
	)

	if err != nil {
		return fmt.Errorf("failed to upsert workflow job: %w", err)
	}
	return nil
}

func GetWorkflowRunByGithubID(ctx context.Context, githubRunID int64) (*models.WorkflowRun, error) {
	query := `
		SELECT id, repository_id, github_run_id, name, status, conclusion, event, actor, branch, duration_ms, started_at, completed_at, created_at, updated_at
		FROM workflow_runs
		WHERE github_run_id = $1
	`
	var run models.WorkflowRun
	err := db.Pool.QueryRow(ctx, query, githubRunID).Scan(
		&run.ID, &run.RepositoryID, &run.GithubRunID, &run.Name, &run.Status, &run.Conclusion,
		&run.Event, &run.Actor, &run.Branch, &run.DurationMs, &run.StartedAt, &run.CompletedAt,
		&run.CreatedAt, &run.UpdatedAt,
	)
	if err != nil {
		if err.Error() == "no rows in result set" {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to get workflow run by github id: %w", err)
	}
	return &run, nil
}
