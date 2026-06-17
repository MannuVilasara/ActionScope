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

// type installationTokenResponse struct {
// 	Token string `json:"token"`
// }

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

		appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppID, cfg.GithubAppKey)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate github app jwt"})
			return
		}

		instToken, err := helper.GetInstallationAccessToken(appJWT, *dbUser.GithubInstallationID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to get installation token"})
			return
		}

		repos, err := fetchInstallationRepositories(instToken)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch repositories"})
			return
		}

		planLimits := models.GetPlanLimits(dbUser.Plan)
		if planLimits.MaxRepositories != models.UNLIMITED && len(repos) > planLimits.MaxRepositories {
			c.JSON(http.StatusPaymentRequired, gin.H{
				"error": fmt.Sprintf(
					"Repository limit exceeded. Your GitHub installation has %d repositories, but your '%s' plan only allows %d. Please upgrade or remove repositories from the GitHub app.",
					len(repos), dbUser.Plan, planLimits.MaxRepositories,
				),
			})
			return
		}

		var reposToUpsert []*models.Repository
		for _, r := range repos {
			reposToUpsert = append(reposToUpsert, &models.Repository{
				GithubRepoID: r.ID,
				UserID:       dbUser.ID,
				Name:         r.Name,
				FullName:     r.FullName,
				Description:  r.Description,
				IsPrivate:    r.Private,
				URL:          r.HTMLURL,
			})
		}

		if err := repository.BulkUpsertRepositories(c.Request.Context(), reposToUpsert); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to sync repositories to database"})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"message": "Repositories synced successfully",
			"count":   len(repos),
		})
	}
}

func fetchInstallationRepositories(token string) ([]githubRepo, error) {
	var allRepos []githubRepo
	page := 1

	for {
		url := fmt.Sprintf("https://api.github.com/installation/repositories?per_page=100&page=%d", page)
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
		allRepos = append(allRepos, repoResp.Repositories...)

		// If we got fewer than 100, we've reached the last page
		if len(repoResp.Repositories) < 100 {
			break
		}
		page++
	}

	return allRepos, nil
}

func ListRepositories() gin.HandlerFunc {
	return func(c *gin.Context) {
		userVal, exists := c.Get("user")
		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			return
		}
		dbUser := userVal.(*models.User)

		repos, err := repository.GetRepositoriesByUserID(c.Request.Context(), dbUser.ID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to retrieve repositories"})
			return
		}

		c.JSON(http.StatusOK, repos)
	}
}
