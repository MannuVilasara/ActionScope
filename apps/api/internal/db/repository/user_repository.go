package repository

import (
	"context"
	"fmt"

	"api/internal/db"
	"api/internal/db/models"
)

func CreateUser(ctx context.Context, user models.User) error {
	query := `
	INSERT INTO users(id, github_id, username, avatar_url, created_at, updated_at) VALUES($1, $2, $3, $4, $5, $6)
	`

	_, err := db.Pool.Exec(ctx, query,
		user.ID,
		user.GithubID,
		user.UserName,
		user.AvatarURL,
		user.CreatedAt,
		user.UpdatedAt,
	)

	if err != nil {
		return fmt.Errorf("failed to create user: %w", err)
	}

	return nil
}
