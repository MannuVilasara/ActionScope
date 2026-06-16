package workers

import "github.com/hibiken/asynq"

const (
	TypeWorkflowRun     = "github:workflow_run"
	TypeWorkflowJob     = "github:workflow_job"
	TypePollJobSteps    = "github:poll_job_steps"
	TypeDownloadJobLogs = "github:download_job_logs"
)

func NewWorkflowRunTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypeWorkflowRun, payload), nil
}

func NewWorkflowJobTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypeWorkflowJob, payload), nil
}

func NewPollJobStepsTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypePollJobSteps, payload), nil
}

func NewDownloadJobLogsTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypeDownloadJobLogs, payload), nil
}
