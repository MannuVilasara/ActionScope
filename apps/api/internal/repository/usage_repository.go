package repository

import (
	"api/internal/db"
	"context"
	"fmt"
	"time"

	"github.com/google/uuid"
)

func IncrementWorkflowUsage(ctx context.Context, userID string, billingMonth string) (int, error) {
	newID := uuid.New().String()
	now := time.Now()

	query := `
		INSERT INTO user_usages (id, user_id, billing_month, workflows_run, created_at, updated_at)
		VALUES ($1, $2, $3, 1, $4, $5)
		ON CONFLICT (user_id, billing_month) DO UPDATE SET
			workflows_run = user_usages.workflows_run + 1,
			updated_at = EXCLUDED.updated_at
		RETURNING workflows_run
	`
	var currentUsage int
	err := db.Pool.QueryRow(ctx, query, newID, userID, billingMonth, now, now).Scan(&currentUsage)
	if err != nil {
		return 0, fmt.Errorf("failed to increment workflow usage: %w", err)
	}
	return currentUsage, nil
}
