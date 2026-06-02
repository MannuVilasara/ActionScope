package handlers

import (
	"fmt"
	"net/http"
	"strconv"

	"api/internal/config"
	"api/internal/helper"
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

		installationIDStr := c.Query("installation_id")
		var installationID *int64
		if installationIDStr != "" {
			id, _ := strconv.ParseInt(installationIDStr, 10, 64)
			installationID = &id
		}

		code := c.Query("code")

		if code == "" {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "code is required",
			})
			return
		}

		accessToken, err := getGithubAccessToken(cfg.GitHubClientID, cfg.GitHubClientSecret, code)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to get github access token",
			})
			return
		}

		ghUser, err := getGithubUser(accessToken)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to fetch user profile",
			})
			return
		}

		dbUser, err := repository.UpsertUserByGithubID(c.Request.Context(), ghUser.ID, ghUser.Login, ghUser.AvatarURL, installationID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to upsert user",
			})
			return
		}

		token, err := helper.GenerateToken(dbUser.ID, cfg.JWTSecret)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "failed to create token",
			})
			return
		}

		// TODO : Change in production
		c.SetCookie(
			"token",     // 1. name: The name of the cookie
			token,       // 2. value: generated JWT string
			3600*24*7,   // 3. maxAge: Expiration in seconds (7 days)
			"/",         // 4. path: Available across the whole site
			"localhost", // 5. domain
			false,       // 6. secure: Set to false for local development (true requires HTTPS)
			true,        // 7. httpOnly: CRITICAL! Prevents JavaScript from stealing the token
		)
		if installationID == nil {
			redirectURL := fmt.Sprintf("%s/dashboard?token=%s", cfg.FrontendURL, token)
			c.Redirect(http.StatusTemporaryRedirect, redirectURL)
		} else {
			c.JSON(http.StatusOK, gin.H{
				"message": "User Logged In Successfully",
				"user":    dbUser,
				"token":   token,
			})
		}
	}
}

func LogOut() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.SetCookie(
			"token",
			"",
			-1,
			"/",
			"localhost",
			false,
			true,
		)

		c.JSON(http.StatusOK, gin.H{
			"message": "User Logged Out Successfully",
		})
	}
}
