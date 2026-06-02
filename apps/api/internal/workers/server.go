package workers

import (
	"api/internal/logger"
	"context"

	"github.com/hibiken/asynq"
)


func StartWorkerService(redisUrl string) {

	opt, err := asynq.ParseRedisURI(redisUrl)
	if err != nil {
		logger.Fatal("Failed to parse Redis URL: %v", err)
	}

	srv := asynq.NewServer(
		opt,
		asynq.Config{},
		)

	mux := asynq.NewServeMux()

	mux.HandleFunc(TypeWorkflowRun, HandleWorkflowRunTask)
	mux.HandleFunc(TypeWorkflowJob, HandleWorkflowJobTask)
	
	if err := srv.Run(mux); err != nil {
		logger.Fatal("Failed to start worker server %v", err)
	}
}

func HandleWorkflowRunTask(ctx context.Context, t *asynq.Task) error {
	logger.Info("Workflow Run Task: %v", t)
	return nil
}

func HandleWorkflowJobTask(ctx context.Context, t *asynq.Task) error {
	logger.Info("Workflow Job Task: %v", t)
	return nil
}
