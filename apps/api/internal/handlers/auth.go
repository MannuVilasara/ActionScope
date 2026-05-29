package handlers

import (
	"fmt"
	"net/http"

	"api/internal/config"
	"api/internal/repository"

	"github.com/gin-gonic/gin"
)

func GithubLogin(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		redirectURL := fmt.Sprintf(
			"https://github.com/login/oauth/authorize?client_id=%s&redirect_uri=%s&scope=read:user,user:email", 
			 cfg.GitHubClientID, 
			 cfg.GithubRedirectURI,
		)

		c.Redirect(http.StatusTemporaryRedirect, redirectURL)
	}
}

func GithubCallback(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		code := c.Query("code")

		if code == ""{
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "code is required",
			})
			return 
		}

		accessToken, err := getGithubAccessToken(cfg.GitHubClientID, cfg.GitHubClientSecret, code)
		if err != nil{
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to get github access token",
			})
			return
		}

		ghUser, err := getGithubUser(accessToken)
		if err!= nil{
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to fetch user profile",
			})
			return 
		}

		dbUser, err := repository.UpsertUserByGithubID(c.Request.Context(), ghUser.ID, ghUser.Login, ghUser.AvatarURL)
		if err!= nil{
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to upsert user",
			})
			return 
		}

		c.JSON(http.StatusOK, gin.H{
			"message" : "User Registered Successfully",
			"user": dbUser,
		})
	}
}