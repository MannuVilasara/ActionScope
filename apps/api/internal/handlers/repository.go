package handlers

import (
	"api/internal/config"
	"api/internal/helper"
	"api/internal/models"
	"api/internal/repository"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type installationTokenResponse struct {
	Token string `json:"token"`
}

type githubRepo struct {
	ID          int64   `json:"id"`
	Name        string  `json:"name"`
	FullName    string  `json:"full_name"`
	Private     bool    `json:"private"`
	HTMLURL     string  `json:"html_url"`
	Description *string `json:"description"`
}

type githubRepoListResponses struct {
	Repositories []githubRepo `json:"repositories"`
}

func SyncRepositories(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		userVal, exists := c.Get("user")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}

		dbUser := userVal.(*models.User)
		if dbUser.GithubInstallationID == nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Please install the app in github"})
			return
		}

		appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppId, cfg.GithubAppKey)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate github app jwt"})
			return
		}

		instToken, err := getInstallationAccessToken(appJWT, *dbUser.GithubInstallationID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to get installation token"})
			return
		}

		repos, err := fetchInstallationRepositories(instToken)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch repositories"})
			return
		}

		for _, r := range repos {
			repository.UpsertRepository(c.Request.Context(), &models.Repository{
				GithubRepoId: r.ID,
				UserID:       dbUser.ID,
				Name:         r.Name,
				FullName:     r.FullName,
				Description:  r.Description,
				IsPrivate:    r.Private,
				Url:          r.HTMLURL,
			})
		}

		c.JSON(http.StatusOK, gin.H{"message": "Repositories synced successfully",
			"count": len(repos)})
	}
}

func getInstallationAccessToken(appJWT string, installationID int64) (string, error) {
	url := fmt.Sprintf("https://api.github.com/app/installations/%d/access_tokens", installationID)
	req, err := http.NewRequest("POST", url, nil)
	if err != nil {
		return "", err
	}
	req.Header.Set("Authorization", "Bearer "+appJWT)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("X-GitHub-Api-Version", "2022-11-28")
	req.Header.Set("User-Agent", "ActionScope")
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusCreated {
		return "", fmt.Errorf("GitHub replied with status %s", resp.Status)
	}
	var tokenResp installationTokenResponse
	if err :=
		json.NewDecoder(resp.Body).Decode(&tokenResp); err != nil {
		return "", err
	}
	return tokenResp.Token, nil
}

func fetchInstallationRepositories(token string) ([]githubRepo, error) {
	url := "https://api.github.com/installation/repositories"
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("X-GitHub-Api-Version", "2022-11-28")
	req.Header.Set("User-Agent", "ActionScope")
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("GitHub replied with status %s", resp.Status)
	}
	var repoResp githubRepoListResponses
	if err := json.NewDecoder(resp.Body).Decode(&repoResp); err != nil {
		return nil, err
	}
	return repoResp.Repositories, nil
}
