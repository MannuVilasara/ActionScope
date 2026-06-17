package workers

import (
	"api/internal/config"
	"api/internal/logger"

	"github.com/hibiken/asynq"
)

// appConfig holds the config loaded once at startup and shared by all worker handlers.
var appConfig *config.Config

func StartWorkerService(redisURL string, cfg *config.Config) {
	appConfig = cfg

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
