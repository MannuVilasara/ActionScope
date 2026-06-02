ALTER TABLE workflow_runs ADD COLUMN user_id UUID REFERENCES users(id);
