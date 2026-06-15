package workers

import "github.com/hibiken/asynq"

const TypeWorkflowRun = "github:workflow_run"
const TypeWorkflowJob = "github:workflow_job"
const TypePollJobSteps = "github:poll_job_steps"

func NewWorkflowRunTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypeWorkflowRun, payload), nil
}

func NewWorkflowJobTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypeWorkflowJob, payload), nil
}

func NewPollJobStepsTask(payload []byte) (*asynq.Task, error) {
	return asynq.NewTask(TypePollJobSteps, payload), nil
}
