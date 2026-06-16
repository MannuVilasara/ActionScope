package workers

import (
	"encoding/json"
	"time"
)

// GithubWorkflowRunPayload represents the raw JSON sent by GitHub for workflow_run events
type GithubWorkflowRunPayload struct {
	Action      string `json:"action"`
	WorkflowRun struct {
		ID         int64   `json:"id"`
		Name       string  `json:"name"`
		Status     string  `json:"status"`
		Conclusion *string `json:"conclusion"`
		Event      string  `json:"event"`
		HeadBranch string  `json:"head_branch"`
		Actor      struct {
			Login string `json:"login"`
		} `json:"actor"`
		CreatedAt time.Time `json:"created_at"`
		UpdatedAt time.Time `json:"updated_at"`
		Path      string    `json:"path"`
		HeadSha   string    `json:"head_sha"`
	} `json:"workflow_run"`
	Repository struct {
		ID    int64 `json:"id"`
		Owner struct {
			Login string `json:"login"`
		} `json:"owner"`
		Name string `json:"name"`
	} `json:"repository"`
	Installation struct {
		ID int64 `json:"id"`
	} `json:"installation"`
}

// GithubWorkflowJobPayload represents the raw JSON sent by GitHub for workflow_job events
type GithubWorkflowJobPayload struct {
	Action      string `json:"action"`
	WorkflowJob struct {
		ID          int64           `json:"id"`
		RunID       int64           `json:"run_id"`
		Name        string          `json:"name"`
		Status      string          `json:"status"`
		Conclusion  *string         `json:"conclusion"`
		RunnerName  *string         `json:"runner_name"`
		StartedAt   *time.Time      `json:"started_at"`
		CompletedAt *time.Time      `json:"completed_at"`
		Steps       json.RawMessage `json:"steps"`
	} `json:"workflow_job"`
	Repository struct {
		ID    int64 `json:"id"`
		Owner struct {
			Login string `json:"login"`
		} `json:"owner"`
		Name string `json:"name"`
	} `json:"repository"`
	Installation struct {
		ID int64 `json:"id"`
	} `json:"installation"`
}

type PollJobStepsPayload struct {
	Owner          string `json:"owner"`
	Repo           string `json:"repo"`
	JobID          int64  `json:"job_id"`
	RunID          string `json:"run_id"`
	InstallationID int64  `json:"installation_id"`
}

type GithubWorkflowJobResponse struct {
	ID          int64           `json:"id"`
	Name        string          `json:"name"`
	Status      string          `json:"status"`
	Conclusion  *string         `json:"conclusion"`
	RunnerName  *string         `json:"runner_name"`
	StartedAt   *time.Time      `json:"started_at"`
	CompletedAt *time.Time      `json:"completed_at"`
	Steps       json.RawMessage `json:"steps"`
}

type DownloadJobLogsPayload struct {
	Owner          string `json:"owner"`
	Repo           string `json:"repo"`
	JobID          int64  `json:"job_id"`
	RunID          string `json:"run_id"`
	InstallationID int64  `json:"installation_id"`
}
