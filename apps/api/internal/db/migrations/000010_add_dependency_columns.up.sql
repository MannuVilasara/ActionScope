ALTER TABLE workflow_runs ADD COLUMN workflow_graph JSONB;
ALTER TABLE workflow_jobs ADD COLUMN depends_on JSONB DEFAULT '[]'::jsonb;
