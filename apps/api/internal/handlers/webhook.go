package handlers

import (
	"api/internal/config"
	"api/internal/db"
	"api/internal/models"
	"api/internal/repository"
	"api/internal/workers"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"

	"api/internal/logger"

	"github.com/gin-gonic/gin"
)

type githubWebhookPayload struct {
	Installation struct {
		ID int64 `json:"id"`
	} `json:"installation"`
}

func hasLimitReached(ctx context.Context, user *models.User) (bool, error) {
	limits := models.GetPlanLimits(user.Plan)
	if limits.MaxWorkflowsPerMonth == models.UNLIMITED {
		return false, nil
	}

	currentMonth := time.Now().Format("2006-01")
	usage, err := repository.IncrementWorkflowUsage(ctx, user.ID, currentMonth)
	if err != nil {
		return false, fmt.Errorf("failed to increment user usage: %w", err)
	}

	if usage > limits.MaxWorkflowsPerMonth {
		return true, nil
	}
	return false, nil
}

func HandleGithubWebhook(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		githubEvent := c.Request.Header.Get("X-GitHub-Event")

		var payload githubWebhookPayload
		rawBody, err := c.GetRawData()
		if err != nil {
			logger.Error("Failed to get rawdata")
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to parse the body",
			})
		}
		json.Unmarshal(rawBody, &payload)

		user, err := repository.GetUserByInstallationID(c.Request.Context(), &payload.Installation.ID)
		if err != nil {
			logger.Error("Failed to get user for installation ID %d: %v", payload.Installation.ID, err)
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		switch githubEvent {

		case "installation":
			logger.Info("Installation webhook request")

		case "installation_repositories":
			logger.Info("Installation repositories webhook request")

		case "repository":
			logger.Info("Repository webhook request")

		case "workflow_run", "workflow_job", "workflow_dispatch":
			limitReached, err := hasLimitReached(c.Request.Context(), user)
			if err != nil {
				logger.Error("Failed to check limit: %v", err)
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to check limit"})
				return
			} else if limitReached {
				logger.Info("User %s exceeded workflow limit", user.ID)
				c.JSON(http.StatusPaymentRequired, gin.H{"error": "Workflow limit exceeded"})
				return
			}

			switch githubEvent {
			case "workflow_run":
				task, _ := workers.NewWorkflowRunTask(rawBody)
				if _, err := db.AsynqClient.Enqueue(task); err != nil {
					logger.Error("Failed to enqueue workflow_run: %v", err)
				}

			case "workflow_job":
				task, _ := workers.NewWorkflowJobTask(rawBody)
				if _, err := db.AsynqClient.Enqueue(task); err != nil {
					logger.Error("Failed to enqueue workflow_job: %v", err)
				}
			}

		default:
			logger.Info("Unknown webhook request: %s", githubEvent)
		}
		c.JSON(http.StatusOK, gin.H{
			"message": "Webhook received successfully",
		})
	}
}
