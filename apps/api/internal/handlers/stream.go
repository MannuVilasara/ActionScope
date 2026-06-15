package handlers

import (
	"api/internal/db"
	"context"
	"io"
	"time"

	"github.com/gin-gonic/gin"
)

func StreamRunTelemetry() gin.HandlerFunc {
	return func(c *gin.Context) {
		runID := c.Param("id")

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

		c.Stream(func(w io.Writer) bool {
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

		c.Stream(func(w io.Writer) bool {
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
