package main

import (
	"api/internal/config"
	"api/internal/db"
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

	router.Run(":" + cfg.Port)
}
