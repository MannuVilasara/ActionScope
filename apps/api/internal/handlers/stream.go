package handlers

import (
	"api/internal/db"
	"api/internal/repository"
	"context"
	"io"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func StreamRunTelemetry() gin.HandlerFunc {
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
		if !ok || run.UserID != userID {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		c.Header("Content-Type", "text/event-stream")
		c.Header("Cache-Control", "no-cache")
		c.Header("Connection", "keep-alive")
		c.Header("Transfer-Encoding", "chunked")

		pubsub := db.RedisPubSubClient.Subscribe(c.Request.Context(), runID)
		defer pubsub.Close()

		ch := pubsub.Channel()

		go func() {
			ctx := context.Background()
			db.RedisPubSubClient.Set(ctx, "active_run:"+runID, "1", 10*time.Second)

			ticker := time.NewTicker(5 * time.Second)
			defer ticker.Stop()

			for {
				select {
				case <-c.Request.Context().Done():
					return

				case <-ticker.C:
					ctx := context.Background()
					db.RedisPubSubClient.Set(ctx, "active_run:"+runID, "1", 10*time.Second)
				}
			}
		}()

		c.Stream(func(_ io.Writer) bool {
			select {
			case msg, ok := <-ch:
				if !ok {
					return false
				}
				c.SSEvent("message", string(msg.Payload))
				return true

			case <-c.Request.Context().Done():
				return false
			}
		})
	}
}

func StreamAllWorkflowRuns() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Header("Content-Type", "text/event-stream")
		c.Header("Cache-Control", "no-cache")
		c.Header("Connection", "keep-alive")
		c.Header("Transfer-Encoding", "chunked")

		pubsub := db.RedisPubSubClient.Subscribe(c.Request.Context(), "runs")
		defer pubsub.Close()
		ch := pubsub.Channel()

		c.Stream(func(_ io.Writer) bool {
			select {
			case msg, ok := <-ch:
				if !ok {
					return false
				}
				c.SSEvent("message", string(msg.Payload))
				return true

			case <-c.Request.Context().Done():
				return false
			}
		})
	}
}
