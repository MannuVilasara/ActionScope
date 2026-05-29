package middleware

import (
	"api/internal/config"
	"api/internal/helper"
	"net/http"

	"github.com/gin-gonic/gin"
)

func Authenticate(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		token, err := c.Cookie("token")
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"error": "Unauthorized",
			})
			return 
		}
		if token == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"error": "Unauthorized",
			})
			return 
		}
		userId, err := helper.ValidateAndDecode(token, cfg.JWTSecret)
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"error": "Unauthorized",
			})
			return 
		}

		c.Set("user_id", userId)
		c.Next()
	}
}
