package workers

import (
	"api/internal/logger"

	"github.com/hibiken/asynq"
)

func StartWorkerService(redisURL string) {

	opt, err := asynq.ParseRedisURI(redisURL)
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
	mux.HandleFunc(TypePollJobSteps, HandlePollJobStepsTask)
	mux.HandleFunc(TypeDownloadJobLogs, HandleDownloadJobLogsTask)

	if err := srv.Run(mux); err != nil {
		logger.Fatal("Failed to start worker server %v", err)
	}
}
