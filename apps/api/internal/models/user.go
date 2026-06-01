package models

import (
	"time"
)

type User struct {
	ID                   string    `json:"id" db:"id"`
	GithubID             int64     `json:"github_id" db:"github_id"`
	GithubInstallationID *int64    `json:"github_installation_id" db:"github_installation_id"`
	Username             string    `json:"username" db:"username"`
	AvatarURL            string    `json:"avatar_url" db:"avatar_url"`
	Plan                 string    `json:"plan" db:"plan"`
	CreatedAt            time.Time `json:"created_at" db:"created_at"`
	UpdatedAt            time.Time `json:"updated_at" db:"updated_at"`
}
