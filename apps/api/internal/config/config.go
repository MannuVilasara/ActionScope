package config

import (
	"api/internal/logger"
	"os"
	"strconv"

	// NOTE: autoload loads .env file
	_ "github.com/joho/godotenv/autoload"
)

type Config struct {
	DatabaseURL           string
	Port                  string
	GitHubClientID        string
	GitHubClientSecret    string
	GithubRedirectURI     string
	JWTSecret             string
	GithubAppID           int64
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
	MinioEndpoint         string
	MinioAccessKey        string
	MinioSecretKey        string
	MinioUseSSL           bool
	CookieDomain          string
	CookieSecure          bool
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

	githubAppIDStr := os.Getenv("GITHUB_APP_ID")
	if githubAppIDStr == "" {
		logger.Fatal("GITHUB_APP_ID is not set")
	}
	githubAppID, err := strconv.ParseInt(githubAppIDStr, 10, 64)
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

	redisURL := os.Getenv("REDIS_URL")
	if redisURL == "" {
		logger.Warn("RedisUrl wasn't set. using default")
		redisURL = "redis://localhost:6379"
	}

	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	minioEndpoint := os.Getenv("MINIO_ENDPOINT")
	if minioEndpoint == "" {
		logger.Fatal("MINIO_ENDPOINT is not set")
	}

	minioAccessKey := os.Getenv("MINIO_ACCESS_KEY")
	if minioAccessKey == "" {
		logger.Fatal("MINIO_ACCESS_KEY is not set")
	}

	minioSecretKey := os.Getenv("MINIO_SECRET_KEY")
	if minioSecretKey == "" {
		logger.Fatal("MINIO_SECRET_KEY is not set")
	}

	minioUseSSLStr := os.Getenv("MINIO_USE_SSL")
	if minioUseSSLStr == "" {
		logger.Fatal("MINIO_USE_SSL is not set")
	}
	minioUseSSL, err := strconv.ParseBool(minioUseSSLStr)
	if err != nil {
		logger.Fatal("MINIO_USE_SSL is not a valid boolean")
	}

	cookieDomain := os.Getenv("COOKIE_DOMAIN")
	if cookieDomain == "" {
		cookieDomain = "localhost"
	}

	cookieSecureStr := os.Getenv("COOKIE_SECURE")
	cookieSecure := false
	if cookieSecureStr != "" {
		cookieSecure, _ = strconv.ParseBool(cookieSecureStr)
	}

	return &Config{
		DatabaseURL:           dbURL,
		Port:                  port,
		GitHubClientID:        githubClientID,
		GitHubClientSecret:    githubClientSecret,
		GithubRedirectURI:     githubRedirectURI,
		JWTSecret:             jwtSecret,
		GithubAppID:           githubAppID,
		GithubAppKey:          githubAppKey,
		RateLimitGeneralRPM:   rateLimitGeneralRPM,
		RateLimitGeneralBurst: rateLimitGeneralBurst,
		RateLimitSyncRPM:      rateLimitSyncRPM,
		RateLimitSyncBurst:    rateLimitSyncBurst,
		RateLimitAuthRPM:      rateLimitAuthRPM,
		RateLimitAuthBurst:    rateLimitAuthBurst,
		GithubWebhookSecret:   githubWebhookSecret,
		RedisURL:              redisURL,
		FrontendURL:           frontendURL,
		MinioEndpoint:         minioEndpoint,
		MinioAccessKey:        minioAccessKey,
		MinioSecretKey:        minioSecretKey,
		MinioUseSSL:           minioUseSSL,
		CookieDomain:          cookieDomain,
		CookieSecure:          cookieSecure,
	}
}
