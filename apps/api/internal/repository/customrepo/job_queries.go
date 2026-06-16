package customrepo

import (
	"api/internal/db"
	"context"
)

func GetJobLogAndUser(ctx context.Context, githubJobID int64) (*string, string, error) {
	query := `
		SELECT j.log_key, r.user_id 
		FROM workflow_jobs j
		JOIN workflow_runs r ON j.run_id = r.id
		WHERE j.github_job_id = $1
	`
	var logKey *string
	var runUserID string
	
	err := db.Pool.QueryRow(ctx, query, githubJobID).Scan(&logKey, &runUserID)
	if err != nil {
		return nil, "", err
	}
	return logKey, runUserID, nil
}