package repository

import (
	"api/internal/db"
	"api/internal/models"
	"context"
	"fmt"

	"github.com/jackc/pgx/v5"
)

// GetRepositoryByGithubID fetches an internal repository by its GitHub ID
func GetRepositoryByGithubID(ctx context.Context, githubRepoID int64) (*models.Repository, error) {
	query := `
		SELECT id, github_repo_id, user_id, name, full_name, description, private, url, synced_at
		FROM repositories
		WHERE github_repo_id = $1
	`
	var repo models.Repository
	err := db.Pool.QueryRow(ctx, query, githubRepoID).Scan(
		&repo.ID,
		&repo.GithubRepoId,
		&repo.UserID,
		&repo.Name,
		&repo.FullName,
		&repo.Description,
		&repo.IsPrivate,
		&repo.Url,
		&repo.SyncedAt,
	)
	if err != nil {
		if err == pgx.ErrNoRows {
			return nil, nil // Return nil if not found
		}
		return nil, fmt.Errorf("failed to get repository by github id: %w", err)
	}
	return &repo, nil
}
