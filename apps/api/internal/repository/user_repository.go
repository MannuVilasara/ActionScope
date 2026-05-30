package repository

import (
	"context"
	"fmt"
	"time"

	"api/internal/db"
	"api/internal/models"

	"github.com/google/uuid"
)

func CreateUser(ctx context.Context, user models.User) error {
	query := `
	INSERT INTO users(id, github_id, username, avatar_url, created_at, updated_at) VALUES($1, $2, $3, $4, $5, $6)
	`

	_, err := db.Pool.Exec(ctx, query,
		user.ID,
		user.GithubID,
		user.Username,
		user.AvatarURL,
		user.CreatedAt,
		user.UpdatedAt,
	)

	if err != nil {
		return fmt.Errorf("failed to create user: %w", err)
	}

	return nil
}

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
		RETURNING id, github_id, username, avatar_url, created_at, updated_at, github_installation_id
	`

	var u models.User
	err := db.Pool.QueryRow(ctx, query, newID, githubID, username, avatarURL, now, now, installationID).Scan(
		&u.ID, &u.GithubID, &u.Username, &u.AvatarURL, &u.CreatedAt, &u.UpdatedAt, &u.GithubInstallationID,
	)

	if err != nil {
		return nil, fmt.Errorf("failed to upsert user: %w", err)
	}

	return &u, nil
}

func GetUserByID(ctx context.Context, id string) (*models.User, error) {
	query := `
	SELECT id,github_id,username,avatar_url,github_installation_id,created_at,updated_at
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
		&u.CreatedAt,
		&u.UpdatedAt,
	)

	if err != nil {
		return nil, fmt.Errorf("Failed to get user by id %w", err)
	}

	return &u, nil
}
