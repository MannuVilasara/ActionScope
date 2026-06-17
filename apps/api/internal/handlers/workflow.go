package handlers

import (
	"api/internal/repository"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ListWorkflowRuns() gin.HandlerFunc {
	return func(c *gin.Context) {
		userIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		userID, ok := userIDVal.(string)
		if !ok {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user ID"})
			return
		}
		runs, err := repository.GetWorkflowRunsByUserID(c.Request.Context(), userID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to retrieve workflow runs"})
			return
		}

		c.JSON(http.StatusOK, runs)
	}
}

func GetWorkflowRunDetail() gin.HandlerFunc {
	return func(c *gin.Context) {
		runID := c.Param("id")

		run, err := repository.GetWorkflowRunByID(c.Request.Context(), runID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to retrieve run"})
			return
		}
		if run == nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "workflow run not found"})
			return
		}

		userIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		userID, ok := userIDVal.(string)
		if !ok {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid user ID"})
			return
		}

		if run.UserID != userID {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		jobs, err := repository.GetWorkflowJobsByRunID(c.Request.Context(), runID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to retrieve jobs"})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"run":  run,
			"jobs": jobs,
		})
	}
}
