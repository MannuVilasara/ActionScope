package middleware

import (
	"api/internal/config"
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
)

func CheckIfSyncRepoRequestValid(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		if c.Request.Method != http.MethodPost {
			c.AbortWithStatusJSON(http.StatusMethodNotAllowed, gin.H{"error": "Method not allowed"})
			return
		}
		if c.Request.Header.Get("Content-Type") != "application/json" {
			c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "Content-Type must be application/json"})
			return
		}

		if c.Request.Header.Get("X-GitHub-Event") == "" {
			c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "X-GitHub-Event must be present"})
			return
		}

		if c.Request.Header.Get("X-Hub-Signature-256") == "" {
			c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "X-Hub-Signature-256 must be present"})
			return
		}
		
		body, err := c.GetRawData()
		if err != nil {
			c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "Failed to read request body"})
			return
		}

		signature := c.Request.Header.Get("X-Hub-Signature-256")

		mac := hmac.New(sha256.New,[]byte(cfg.GithubWebhookSecret))
		mac.Write(body)
		calculatedSignature := "sha256=" + hex.EncodeToString(mac.Sum(nil))

		if !hmac.Equal([]byte(signature), []byte(calculatedSignature)) {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Invalid signature"})
			return
		}

		c.Request.Body = io.NopCloser(bytes.NewBuffer(body))

		c.Next()
	}

}