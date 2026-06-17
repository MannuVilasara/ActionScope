package main

import (
	"api/internal/config"
	"api/internal/db"
	"api/internal/handlers"
	"api/internal/logger"
	"api/internal/middleware"
	"api/internal/storage"
	"api/internal/workers"
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {

	cfg := config.Load()

	// db related operations
	db.Connect(cfg.DatabaseURL)
	db.RunMigrations(cfg.DatabaseURL)

	// redis stuff
	db.InitRedis(cfg.RedisURL)

	// minio init
	storage.InitMinio(cfg)

	router := gin.Default()
	router.Use(middleware.CORS(cfg.FrontendURL))

	v1 := router.Group("/api/v1")
	{
		v1.GET("/health", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"status": "ok",
			})
		})
	}

	auth := v1.Group("/auth")
	{
		auth.Use(middleware.RateLimiter(cfg.RateLimitAuthRPM, cfg.RateLimitAuthBurst))
		auth.GET("/test", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"message": "Auth route",
			})
		})
		auth.GET("/github/login", handlers.GithubLogin(cfg))
		auth.GET("/github/callback", handlers.GithubCallback(cfg))
		auth.GET("/logout", middleware.Authenticate(cfg), handlers.LogOut(cfg))
	}

	protected := v1.Group("/")
	{
		protected.Use(middleware.Authenticate(cfg))

		protected.GET("/me", func(c *gin.Context) {
			user, _ := c.Get("user")
			c.JSON(http.StatusOK, user)
		})

		protected.GET("/repositories", handlers.ListRepositories())

		protected.GET("/runs", handlers.ListWorkflowRuns())
		protected.GET("/runs/stream", handlers.StreamAllWorkflowRuns())
		protected.GET("/runs/:id", handlers.GetWorkflowRunDetail())

		protected.GET("/runs/:id/stream", handlers.StreamRunTelemetry())

		protected.GET("/test", middleware.RateLimiter(cfg.RateLimitGeneralRPM, cfg.RateLimitGeneralBurst), func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"message": "Protected route",
			})
		})

		protected.GET("/jobs/:job_id/logs", handlers.GeneratePresignedURL())
	}

	github := v1.Group("/github")
	{
		github.POST("/repositories/sync",
			middleware.Authenticate(cfg),
			middleware.RateLimiter(cfg.RateLimitSyncRPM,
				cfg.RateLimitSyncBurst),
			handlers.SyncRepositories(cfg),
		)
		github.POST("/webhook", middleware.CheckIfSyncRepoRequestValid(cfg), handlers.HandleGithubWebhook(cfg))
	}

	go workers.StartWorkerService(cfg.RedisURL, cfg)

	if err := router.Run(":" + cfg.Port); err != nil {
		logger.Fatal("Failed to start server: %v", err)
	}
}
