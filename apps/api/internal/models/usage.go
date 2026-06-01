package models

import "time"

type UserUsage struct {
	ID           string    `json:"id" db:"id"`
	UserID       string    `json:"user_id" db:"user_id"`
	BillingMonth string    `json:"billing_month" db:"billing_month"`
	WorkflowsRun int       `json:"workflows_run" db:"workflows_run"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time `json:"updated_at" db:"updated_at"`
}
