package handlers

import (
	"api/internal/repository/customrepo"
	"api/internal/storage"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)


func GeneratePresignedURL() gin.HandlerFunc {
	return func(c *gin.Context) {
		jobIDStr := c.Param("job_id")
		if jobIDStr == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Missing job_id parameter"})
			return
		}

		jobID,err := strconv.ParseInt(jobIDStr,10,64)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid job_id parameter"})
			return
		}

		logKey, userIDStr, err := customrepo.GetJobLogAndUser(c.Request.Context(), jobID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get job"})
			return
		}

		userId, _ := c.Get("user_id")

		if userIDStr != userId.(string) {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		if logKey == nil  || *logKey == "" {
			c.JSON(http.StatusNotFound, gin.H{"error": "Job not found"})
			return
		}

		presignendURL,err := storage.GeneratePresignedURL(c.Request.Context(), *logKey)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate presigned URL"})
			return
		}

		c.JSON(http.StatusOK, gin.H{"url": presignendURL})
	}
		
}
	
