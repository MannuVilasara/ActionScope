CREATE TABLE IF NOT EXISTS user_usages (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    billing_month VARCHAR(7) NOT NULL, -- Format: 'YYYY-MM'
    workflows_run INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, billing_month)
);