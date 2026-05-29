package config

import (
	"log"
	"os"
	"strconv"

	_ "github.com/joho/godotenv/autoload"
)

type Config struct {
	DatabaseURL        string
	Port               string
	GitHubClientID     string
	GitHubClientSecret string
	GithubRedirectURI  string
	JWTSecret          string
	GithubAppId        int64
	GithubAppKey       string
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
		log.Fatal("GITHUB_CLIENT_ID is not set")
	}

	githubClientSecret := os.Getenv("GITHUB_CLIENT_SECRET")
	if githubClientSecret == "" {
		log.Fatal("GITHUB_CLIENT_SECRET is not set")
	}

	githubRedirectURI := os.Getenv("GITHUB_REDIRECT_URI")
	if githubRedirectURI == "" {
		log.Fatal("GITHUB_REDIRECT_URI is not set")
	}

	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		log.Fatal("JWT_SECRET is not set")
	}

	githubAppIdStr := os.Getenv("GITHUB_APP_ID")
	if githubAppIdStr == "" {
		log.Fatal("GITHUB_APP_ID is not set")
	}
	githubAppId, err := strconv.ParseInt(githubAppIdStr, 10, 64)
	if err != nil {
		log.Fatal("GITHUB_APP_ID is not a valid integer")
	}

	githubAppKey := os.Getenv("GITHUB_APP_KEY")
	if githubAppKey == "" {
		log.Fatal("GITHUB_APP_KEY is not set")
	}

	return &Config{
		DatabaseURL:        dbURL,
		Port:               port,
		GitHubClientID:     githubClientID,
		GitHubClientSecret: githubClientSecret,
		GithubRedirectURI:  githubRedirectURI,
		JWTSecret:          jwtSecret,
		GithubAppId:        githubAppId,
		GithubAppKey:       githubAppKey,
	}
}
