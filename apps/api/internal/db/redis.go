package db

import (
	"api/internal/logger"

	"github.com/hibiken/asynq"
)

var AsynqClient *asynq.Client

func InitRedis(redisURL string) {
	opt, err := asynq.ParseRedisURI(redisURL)
	if err != nil {
		logger.Fatal("Failed to parse Redis URI: %v", err)
	}
	
	AsynqClient = asynq.NewClient(opt)
}
