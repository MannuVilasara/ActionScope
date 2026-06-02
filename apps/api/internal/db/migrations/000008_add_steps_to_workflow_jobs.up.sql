ALTER TABLE workflow_jobs ADD COLUMN steps JSONB DEFAULT '[]'::jsonb;
