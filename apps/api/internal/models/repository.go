package models

import "time"

type Repository struct {
	ID           string    `json:"id" db:"id"`
	GithubRepoID int64     `json:"github_repo_id" db:"github_repo_id"`
	UserID       string    `json:"user_id" db:"user_id"`
	Name         string    `json:"name" db:"name"`
	FullName     string    `json:"full_name" db:"full_name"`
	Description  *string   `json:"description" db:"description"`
	IsPrivate    bool      `json:"is_private" db:"private"`
	URL          string    `json:"url" db:"url"`
	SyncedAt     time.Time `json:"synced_at" db:"synced_at"`
}
