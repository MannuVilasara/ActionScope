package handlers

import (
	"api/internal/config"
	"net/http"

	"github.com/bytedance/gopkg/util/logger"
	"github.com/gin-gonic/gin"
)



func HandleGithubWebhook(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		githubEvent := c.Request.Header.Get("X-GitHub-Event")
		
		switch githubEvent{
		case "installation":
			logger.Info("Installation webhook request")
		case "installation_repositories":
			logger.Info("Installation repositories webhook request")
		case "pull_request":
			logger.Info("Pull request webhook request")
		case "push":
			logger.Info("Push webhook request")
		case "release":
			logger.Info("Release webhook request")
		default:
			logger.Info("Unknown webhook request")
		}
		c.JSON(http.StatusOK, gin.H{
			"message": "Webhook received successfully",
		})
	}
}
