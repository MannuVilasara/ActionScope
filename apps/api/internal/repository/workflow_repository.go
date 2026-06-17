package repository

import (
	"api/internal/db"
	"api/internal/models"
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
)

func UpsertWorkflowRun(ctx context.Context, run *models.WorkflowRun) error {
	if run.ID == "" {
		run.ID = uuid.New().String()
	}
	now := time.Now()

	query := `
		INSERT INTO workflow_runs (
			id, user_id, repository_id, github_run_id, name, status, conclusion, event, actor, branch, duration_ms, started_at, completed_at, created_at, updated_at, workflow_graph
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16
		)
		ON CONFLICT (github_run_id) DO UPDATE SET
			status = EXCLUDED.status,
			conclusion = EXCLUDED.conclusion,
			duration_ms = EXCLUDED.duration_ms,
			completed_at = EXCLUDED.completed_at,
			updated_at = EXCLUDED.updated_at,
			workflow_graph = COALESCE(EXCLUDED.workflow_graph, workflow_runs.workflow_graph)
		RETURNING id
	`

	err := db.Pool.QueryRow(ctx, query,
		run.ID, run.UserID, run.RepositoryID, run.GithubRunID, run.Name, run.Status, run.Conclusion,
		run.Event, run.Actor, run.Branch, run.DurationMs, run.StartedAt, run.CompletedAt,
		now, now, run.WorkflowGraph,
	).Scan(&run.ID)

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
			id, run_id, github_job_id, name, status, conclusion, runner_name, duration_ms, started_at, completed_at, created_at, updated_at, steps, depends_on, log_key
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15
		)
		ON CONFLICT (github_job_id) DO UPDATE SET
			status = EXCLUDED.status,
			conclusion = EXCLUDED.conclusion,
			runner_name = EXCLUDED.runner_name,
			duration_ms = EXCLUDED.duration_ms,
			completed_at = EXCLUDED.completed_at,
			updated_at = EXCLUDED.updated_at,
			steps = EXCLUDED.steps,
			depends_on = COALESCE(EXCLUDED.depends_on, workflow_jobs.depends_on),
			log_key = COALESCE(EXCLUDED.log_key, workflow_jobs.log_key)
		RETURNING id
	`

	err := db.Pool.QueryRow(ctx, query,
		job.ID, job.RunID, job.GithubJobID, job.Name, job.Status, job.Conclusion,
		job.RunnerName, job.DurationMs, job.StartedAt, job.CompletedAt,
		now, now, job.Steps, job.DependsOn, job.LogKey,
	).Scan(&job.ID)

	if err != nil {
		return fmt.Errorf("failed to upsert workflow job: %w", err)
	}
	return nil
}

func GetWorkflowRunByGithubID(ctx context.Context, githubRunID int64) (*models.WorkflowRun, error) {
	query := `
		SELECT r.id, r.user_id, r.repository_id, r.github_run_id, r.name, r.status, r.conclusion, r.event, r.actor, r.branch, r.duration_ms, r.started_at, r.completed_at, r.created_at, r.updated_at, repo.name AS repo_name, r.workflow_graph
		FROM workflow_runs r
		JOIN repositories repo ON r.repository_id = repo.id
		WHERE r.github_run_id = $1
	`
	var run models.WorkflowRun
	err := db.Pool.QueryRow(ctx, query, githubRunID).Scan(
		&run.ID, &run.UserID, &run.RepositoryID, &run.GithubRunID, &run.Name, &run.Status, &run.Conclusion,
		&run.Event, &run.Actor, &run.Branch, &run.DurationMs, &run.StartedAt, &run.CompletedAt,
		&run.CreatedAt, &run.UpdatedAt, &run.RepoName, &run.WorkflowGraph,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to get workflow run by github id: %w", err)
	}
	return &run, nil
}

func GetWorkflowRunsByUserID(ctx context.Context, userID string) ([]models.WorkflowRun, error) {
	query := `
		SELECT r.id, r.user_id, r.repository_id, r.github_run_id, r.name, r.status, r.conclusion, r.event, r.actor, r.branch, r.duration_ms, r.started_at, r.completed_at, r.created_at, r.updated_at, repo.name AS repo_name, r.workflow_graph
		FROM workflow_runs r
		JOIN repositories repo ON r.repository_id = repo.id
		WHERE r.user_id = $1
		ORDER BY r.created_at DESC
	`
	rows, err := db.Pool.Query(ctx, query, userID)
	if err != nil {
		return nil, err
	}

	var runs []models.WorkflowRun
	defer rows.Close()
	for rows.Next() {
		var run models.WorkflowRun
		err := rows.Scan(
			&run.ID, &run.UserID, &run.RepositoryID, &run.GithubRunID, &run.Name, &run.Status, &run.Conclusion, &run.Event, &run.Actor, &run.Branch, &run.DurationMs, &run.StartedAt, &run.CompletedAt, &run.CreatedAt, &run.UpdatedAt, &run.RepoName, &run.WorkflowGraph,
		)
		if err != nil {
			return nil, err
		}
		runs = append(runs, run)
	}
	return runs, nil
}

func GetWorkflowRunByID(ctx context.Context, runID string) (*models.WorkflowRun, error) {
	query := `
		SELECT r.id, r.user_id, r.repository_id, r.github_run_id, r.name, r.status, r.conclusion, r.event, r.actor, r.branch, r.duration_ms, r.started_at, r.completed_at, r.created_at, r.updated_at, repo.name AS repo_name, r.workflow_graph
		FROM workflow_runs r
		JOIN repositories repo ON r.repository_id = repo.id
		WHERE r.id = $1
	`
	var run models.WorkflowRun
	err := db.Pool.QueryRow(ctx, query, runID).Scan(
		&run.ID, &run.UserID, &run.RepositoryID, &run.GithubRunID, &run.Name, &run.Status, &run.Conclusion,
		&run.Event, &run.Actor, &run.Branch, &run.DurationMs, &run.StartedAt, &run.CompletedAt,
		&run.CreatedAt, &run.UpdatedAt, &run.RepoName, &run.WorkflowGraph,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to get workflow run by id: %w", err)
	}
	return &run, nil
}

func GetWorkflowJobsByRunID(ctx context.Context, runID string) ([]models.WorkflowJob, error) {
	query := `
		SELECT id, run_id, github_job_id, name, status, conclusion, runner_name, duration_ms, started_at, completed_at, created_at, updated_at, steps, depends_on, log_key
		FROM workflow_jobs
		WHERE run_id = $1
		ORDER BY created_at ASC
	`
	rows, err := db.Pool.Query(ctx, query, runID)
	if err != nil {
		return nil, fmt.Errorf("failed to query workflow jobs: %w", err)
	}
	defer rows.Close()
	var jobs []models.WorkflowJob
	for rows.Next() {
		var job models.WorkflowJob
		err := rows.Scan(
			&job.ID, &job.RunID, &job.GithubJobID, &job.Name, &job.Status, &job.Conclusion,
			&job.RunnerName, &job.DurationMs, &job.StartedAt, &job.CompletedAt,
			&job.CreatedAt, &job.UpdatedAt, &job.Steps, &job.DependsOn, &job.LogKey,
		)
		if err != nil {
			return nil, fmt.Errorf("failed to scan workflow job: %w", err)
		}
		jobs = append(jobs, job)
	}
	return jobs, nil
}

func GetWorkflowJobByGithubID(ctx context.Context, githubJobID int64) (*models.WorkflowJob, error) {
	query := `
		SELECT id, run_id, github_job_id, name, status, conclusion, runner_name, duration_ms, started_at, completed_at, created_at, updated_at, steps, depends_on, log_key
		FROM workflow_jobs
		WHERE github_job_id = $1
	`
	var job models.WorkflowJob
	err := db.Pool.QueryRow(ctx, query, githubJobID).Scan(
		&job.ID, &job.RunID, &job.GithubJobID, &job.Name, &job.Status, &job.Conclusion,
		&job.RunnerName, &job.DurationMs, &job.StartedAt, &job.CompletedAt,
		&job.CreatedAt, &job.UpdatedAt, &job.Steps, &job.DependsOn, &job.LogKey,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("failed to get workflow job: %w", err)
	}
	return &job, nil
}
