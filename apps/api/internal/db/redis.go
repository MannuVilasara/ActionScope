package db

import (
	"api/internal/logger"

	"github.com/hibiken/asynq"
	"github.com/redis/go-redis/v9"
)

var AsynqClient *asynq.Client
var RedisPubSubClient *redis.Client

func InitRedis(redisURL string) {
	opt, err := asynq.ParseRedisURI(redisURL)
	if err != nil {
		logger.Fatal("Failed to parse Redis URI: %v", err)
	}

	AsynqClient = asynq.NewClient(opt)

	parsedURI, err := redis.ParseURL(redisURL)
	if err != nil {
		logger.Fatal("Failed to parse Redis URL: %v", err)
	}

	RedisPubSubClient = redis.NewClient(parsedURI)
}
