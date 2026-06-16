package models

import (
	"encoding/json"
	"time"
)

type WorkflowRun struct {
	ID            string          `json:"id" db:"id"`
	UserID        string          `json:"user_id" db:"user_id"`
	RepositoryID  string          `json:"repository_id" db:"repository_id"`
	GithubRunID   int64           `json:"github_run_id" db:"github_run_id"`
	Name          string          `json:"name" db:"name"`
	Status        string          `json:"status" db:"status"`
	Conclusion    *string         `json:"conclusion" db:"conclusion"`
	Event         string          `json:"event" db:"event"`
	Actor         string          `json:"actor" db:"actor"`
	Branch        string          `json:"branch" db:"branch"`
	DurationMs    *int            `json:"duration_ms" db:"duration_ms"`
	StartedAt     *time.Time      `json:"started_at" db:"started_at"`
	CompletedAt   *time.Time      `json:"completed_at" db:"completed_at"`
	CreatedAt     time.Time       `json:"created_at" db:"created_at"`
	UpdatedAt     time.Time       `json:"updated_at" db:"updated_at"`
	RepoName      string          `json:"repo_name" db:"repo_name"`
	WorkflowGraph json.RawMessage `json:"workflow_graph" db:"workflow_graph"`
}

type WorkflowJob struct {
	ID          string          `json:"id" db:"id"`
	RunID       string          `json:"run_id" db:"run_id"`
	GithubJobID int64           `json:"github_job_id" db:"github_job_id"`
	Name        string          `json:"name" db:"name"`
	Status      string          `json:"status" db:"status"`
	Conclusion  *string         `json:"conclusion" db:"conclusion"`
	RunnerName  *string         `json:"runner_name" db:"runner_name"`
	DurationMs  *int            `json:"duration_ms" db:"duration_ms"`
	StartedAt   *time.Time      `json:"started_at" db:"started_at"`
	CompletedAt *time.Time      `json:"completed_at" db:"completed_at"`
	CreatedAt   time.Time       `json:"created_at" db:"created_at"`
	UpdatedAt   time.Time       `json:"updated_at" db:"updated_at"`
	Steps       json.RawMessage `json:"steps" db:"steps"`
	DependsOn   json.RawMessage `json:"depends_on" db:"depends_on"`
	LogKey      *string         `json:"log_key" db:"log_key"`
}
