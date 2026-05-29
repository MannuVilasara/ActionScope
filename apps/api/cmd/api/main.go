package main

import (
	"api/internal/config"
	"api/internal/db"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
)

func main() {

	cfg := config.Load()

	db.Connect(cfg.DatabaseURL)

	db.RunMigrations(cfg.DatabaseURL)

	router := gin.Default()

	v1 := router.Group("/api/v1")
	{
		v1.GET("/health", func(c *gin.Context) {
			c.JSON(http.StatusOK, gin.H{
				"status": "ok",
			})
		})
	}

	if err := router.Run(":" + cfg.Port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
