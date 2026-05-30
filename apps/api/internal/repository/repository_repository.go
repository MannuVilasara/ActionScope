package repository

import (
	"api/internal/db"
	"api/internal/models"
	"context"
	"fmt"
	"time"

	"github.com/google/uuid"
)

func UpsertRepository(ctx context.Context, repo *models.Repository) error {
	newID := uuid.New().String()
	now := time.Now()

	query := `
		INSERT INTO repositories (id, github_repo_id, user_id, name, full_name, description, private, url, synced_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		ON CONFLICT (github_repo_id) DO UPDATE SET
			name = EXCLUDED.name,
			full_name = EXCLUDED.full_name,
			description = EXCLUDED.description,
			private = EXCLUDED.private,
			url = EXCLUDED.url,
			synced_at = EXCLUDED.synced_at
	`

	_, err := db.Pool.Exec(ctx, query,
		newID,
		repo.GithubRepoId,
		repo.UserID,
		repo.Name,
		repo.FullName,
		repo.Description,
		repo.IsPrivate,
		repo.Url,
		now,
	)
	if err != nil {
		return fmt.Errorf("failed to upsert repository: %w", err)
	}

	return nil
}
