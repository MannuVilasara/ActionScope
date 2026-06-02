package repository

import (
	"context"
	"fmt"
	"time"

	"api/internal/db"
	"api/internal/models"

	"github.com/google/uuid"
)

func UpsertUserByGithubID(ctx context.Context, githubID int64, username, avatarURL string, installationID *int64) (*models.User, error) {
	newID := uuid.New().String()
	now := time.Now()

	query := `
		INSERT INTO users (id, github_id, username, avatar_url, created_at, updated_at, github_installation_id)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		ON CONFLICT (github_id) 
		DO UPDATE SET 
			username = EXCLUDED.username,
			avatar_url = EXCLUDED.avatar_url,
			updated_at = EXCLUDED.updated_at,
			github_installation_id = COALESCE(EXCLUDED.github_installation_id, users.github_installation_id)
		RETURNING id, github_id, username, avatar_url, created_at, updated_at, github_installation_id, plan
	`

	var u models.User
	err := db.Pool.QueryRow(ctx, query, newID, githubID, username, avatarURL, now, now, installationID).Scan(
		&u.ID, &u.GithubID, &u.Username, &u.AvatarURL, &u.CreatedAt, &u.UpdatedAt, &u.GithubInstallationID, &u.Plan,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to upsert user: %w", err)
	}

	return &u, nil
}

func GetUserByID(ctx context.Context, id string) (*models.User, error) {
	query := `
	SELECT id,github_id,username,avatar_url,github_installation_id,plan,created_at,updated_at
	FROM users
	WHERE id=$1
	`
	var u models.User
	err := db.Pool.QueryRow(ctx, query, id).Scan(
		&u.ID,
		&u.GithubID,
		&u.Username,
		&u.AvatarURL,
		&u.GithubInstallationID,
		&u.Plan,
		&u.CreatedAt,
		&u.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("Failed to get user by id %w", err)
	}

	return &u, nil
}

func GetUserByInstallationID(ctx context.Context, installationID *int64) (*models.User, error) {
	if installationID == nil {
		return nil, fmt.Errorf("installation ID is nil")
	}
	query := `
	SELECT id,github_id,username,avatar_url,github_installation_id,plan,created_at,updated_at
	FROM users
	WHERE github_installation_id=$1
	`
	var u models.User
	err := db.Pool.QueryRow(ctx, query, installationID).Scan(
		&u.ID,
		&u.GithubID,
		&u.Username,
		&u.AvatarURL,
		&u.GithubInstallationID,
		&u.Plan,
		&u.CreatedAt,
		&u.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("Failed to get user by installation id %w", err)
	}

	return &u, nil
}
