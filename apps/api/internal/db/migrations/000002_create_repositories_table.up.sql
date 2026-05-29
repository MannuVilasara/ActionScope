CREATE TABLE IF NOT EXISTS repositories (
    id UUID PRIMARY KEY,
    github_repo_id BIGINT UNIQUE NOT NULL,
    user_id UUID NOT NULL,
    name TEXT NOT NULL,
    full_name TEXT NOT NULL,
    description TEXT,
    private BOOLEAN NOT NULL DEFAULT false,
    url TEXT NOT NULL,
    synced_at TIMESTAMP NOT NULL DEFAULT NOW(),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
