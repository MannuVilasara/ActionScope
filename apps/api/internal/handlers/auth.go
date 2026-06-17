package handlers

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"strconv"

	"api/internal/config"
	"api/internal/helper"
	"api/internal/logger"
	"api/internal/repository"

	"github.com/gin-gonic/gin"
)

func GithubLogin(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		// Generate a cryptographically random state parameter to prevent CSRF
		stateBytes := make([]byte, 16)
		if _, err := rand.Read(stateBytes); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to generate state"})
			return
		}
		state := hex.EncodeToString(stateBytes)

		// Store state in a short-lived cookie for verification in the callback
		c.SetCookie("oauth_state", state, 600, "/", cfg.CookieDomain, cfg.CookieSecure, true)

		redirectURL := fmt.Sprintf(
			"https://github.com/login/oauth/authorize?client_id=%s&redirect_uri=%s&scope=read:user,user:email&state=%s",
			cfg.GitHubClientID,
			cfg.GithubRedirectURI,
			state,
		)

		c.Redirect(http.StatusTemporaryRedirect, redirectURL)
	}
}

func GithubCallback(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {

		// Verify OAuth state parameter to prevent CSRF
		expectedState, err := c.Cookie("oauth_state")
		if err != nil || expectedState == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "missing OAuth state"})
			return
		}
		// Clear the state cookie immediately
		c.SetCookie("oauth_state", "", -1, "/", cfg.CookieDomain, cfg.CookieSecure, true)

		actualState := c.Query("state")
		if actualState == "" || actualState != expectedState {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid OAuth state"})
			return
		}

		installationIDStr := c.Query("installation_id")
		var installationID *int64
		if installationIDStr != "" {
			id, err := strconv.ParseInt(installationIDStr, 10, 64)
			if err != nil {
				logger.Warn("Invalid installation_id query param: %s", installationIDStr)
				// Leave installationID as nil rather than storing 0
			} else {
				installationID = &id
			}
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

		c.SetCookie(
			"token",            // name
			token,              // value
			3600*24*7,          // maxAge: 7 days
			"/",                // path
			cfg.CookieDomain,   // domain: from config
			cfg.CookieSecure,   // secure: from config
			true,               // httpOnly
		)

		// Redirect without token in URL — the browser sends the HttpOnly cookie automatically
		redirectURL := fmt.Sprintf("%s/dashboard", cfg.FrontendURL)
		c.Redirect(http.StatusTemporaryRedirect, redirectURL)
	}
}

func LogOut(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.SetCookie(
			"token",
			"",
			-1,
			"/",
			cfg.CookieDomain,
			cfg.CookieSecure,
			true,
		)

		c.JSON(http.StatusOK, gin.H{
			"message": "User Logged Out Successfully",
		})
	}
}
