package handlers

import (
	"api/internal/db"
	"io"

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
