package repository

import (
	"api/internal/db"
	"api/internal/models"
	"context"
	"fmt"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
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

func BulkUpsertRepositories(ctx context.Context, repos []*models.Repository) error {
	if len(repos) == 0 {
		return nil
	}
	
	now := time.Now()
	batch := &pgx.Batch{}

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

	for _, repo := range repos {
		newID := uuid.New().String()
		batch.Queue(query,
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
	}

	br := db.Pool.SendBatch(ctx, batch)
	defer br.Close()

	for i := 0; i < len(repos); i++ {
		_, err := br.Exec()
		if err != nil {
			return fmt.Errorf("failed to bulk upsert repository at index %d: %w", i, err)
		}
	}

	return nil
}

func GetRepositoriesByUserID(ctx context.Context, userID string) ([]*models.Repository, error) {
	query := `
		SELECT id, github_repo_id, user_id, name, full_name, description, private, url, synced_at
		FROM repositories
		WHERE user_id = $1
		ORDER BY name ASC
	`
	rows, err := db.Pool.Query(ctx, query, userID)
	if err != nil {
		return nil, fmt.Errorf("failed to query repositories: %w", err)
	}
	defer rows.Close()

	var repos []*models.Repository
	for rows.Next() {
		var repo models.Repository
		err := rows.Scan(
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
			return nil, fmt.Errorf("failed to scan repository row: %w", err)
		}
		repos = append(repos, &repo)
	}

	return repos, nil
}
