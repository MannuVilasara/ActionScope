package config

import (
	"api/internal/logger"
	"os"
	"strconv"

	_ "github.com/joho/godotenv/autoload"
)

type Config struct {
	DatabaseURL           string
	Port                  string
	GitHubClientID        string
	GitHubClientSecret    string
	GithubRedirectURI     string
	JWTSecret             string
	GithubAppId           int64
	GithubAppKey          string
	RateLimitGeneralRPM   int
	RateLimitGeneralBurst int
	RateLimitSyncRPM      int
	RateLimitSyncBurst    int
	RateLimitAuthRPM      int
	RateLimitAuthBurst    int
	GithubWebhookSecret   string
	RedisURL              string
	FrontendURL           string
}

func Load() *Config {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		dbURL = "postgres://actionscope_admin:supersecretpassword@localhost:5433/actionscope_db?sslmode=disable"
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	githubClientID := os.Getenv("GITHUB_CLIENT_ID")
	if githubClientID == "" {
		logger.Fatal("GITHUB_CLIENT_ID is not set")
	}

	githubClientSecret := os.Getenv("GITHUB_CLIENT_SECRET")
	if githubClientSecret == "" {
		logger.Fatal("GITHUB_CLIENT_SECRET is not set")
	}

	githubRedirectURI := os.Getenv("GITHUB_REDIRECT_URI")
	if githubRedirectURI == "" {
		logger.Fatal("GITHUB_REDIRECT_URI is not set")
	}

	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		logger.Fatal("JWT_SECRET is not set")
	}

	githubAppIdStr := os.Getenv("GITHUB_APP_ID")
	if githubAppIdStr == "" {
		logger.Fatal("GITHUB_APP_ID is not set")
	}
	githubAppId, err := strconv.ParseInt(githubAppIdStr, 10, 64)
	if err != nil {
		logger.Fatal("GITHUB_APP_ID is not a valid integer")
	}

	githubAppKey := os.Getenv("GITHUB_APP_KEY")
	if githubAppKey == "" {
		logger.Fatal("GITHUB_APP_KEY is not set")
	}

	rateLimitGeneralRPMStr := os.Getenv("RateLimitGeneralRPM")
	rateLimitGeneralRPM, err := strconv.Atoi(rateLimitGeneralRPMStr)
	if err != nil {
		logger.Fatal("RateLimitGeneralRPM is not set")
	}

	rateLimitGeneralBurstStr := os.Getenv("RateLimitGeneralBurst")
	rateLimitGeneralBurst, err := strconv.Atoi(rateLimitGeneralBurstStr)
	if err != nil {
		logger.Fatal("RateLimitGeneralBurst is not set")
	}

	rateLimitSyncRPMStr := os.Getenv("RateLimitSyncRPM")
	rateLimitSyncRPM, err := strconv.Atoi(rateLimitSyncRPMStr)
	if err != nil {
		logger.Fatal("RateLimitSyncRPM is not set")
	}

	rateLimitSyncBurstStr := os.Getenv("RateLimitSyncBurst")
	rateLimitSyncBurst, err := strconv.Atoi(rateLimitSyncBurstStr)
	if err != nil {
		logger.Fatal("RateLimitSyncBurst is not set")
	}

	rateLimitAuthRPMStr := os.Getenv("RateLimitAuthRPM")
	rateLimitAuthRPM, err := strconv.Atoi(rateLimitAuthRPMStr)
	if err != nil {
		logger.Fatal("RateLimitAuthRPM is not set")
	}

	rateLimitAuthBurstStr := os.Getenv("RateLimitAuthBurst")
	rateLimitAuthBurst, err := strconv.Atoi(rateLimitAuthBurstStr)
	if err != nil {
		logger.Fatal("RateLimitAuthBurst is not set")
	}

	githubWebhookSecret := os.Getenv("GITHUB_WEBHOOK_SECRET")
	if githubWebhookSecret == "" {
		logger.Fatal("GITHUB_WEBHOOK_SECRET is not set")
	}

	redisUrl := os.Getenv("REDIS_URL")
	if redisUrl == "" {
		logger.Warn("RedisUrl wasn't set. using default")
		redisUrl = "redis://localhost:6379"
	}

	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	return &Config{
		DatabaseURL:           dbURL,
		Port:                  port,
		GitHubClientID:        githubClientID,
		GitHubClientSecret:    githubClientSecret,
		GithubRedirectURI:     githubRedirectURI,
		JWTSecret:             jwtSecret,
		GithubAppId:           githubAppId,
		GithubAppKey:          githubAppKey,
		RateLimitGeneralRPM:   rateLimitGeneralRPM,
		RateLimitGeneralBurst: rateLimitGeneralBurst,
		RateLimitSyncRPM:      rateLimitSyncRPM,
		RateLimitSyncBurst:    rateLimitSyncBurst,
		RateLimitAuthRPM:      rateLimitAuthRPM,
		RateLimitAuthBurst:    rateLimitAuthBurst,
		GithubWebhookSecret:   githubWebhookSecret,
		RedisURL:              redisUrl,
		FrontendURL:           frontendURL,
	}
}
