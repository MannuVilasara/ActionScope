package workers

import (
	"api/internal/config"
	"api/internal/db"
	"api/internal/helper"
	"api/internal/logger"
	"api/internal/models"
	"api/internal/repository"
	"context"
	"encoding/json"

	"github.com/hibiken/asynq"
)

func HandleWorkflowRunTask(ctx context.Context, t *asynq.Task) error {
	var payload GithubWorkflowRunPayload
	if err := json.Unmarshal(t.Payload(), &payload); err != nil {
		logger.Error("Failed to unmarshal workflow run: %v", err)
		return err
	}

	repo, err := repository.GetRepositoryByGithubID(ctx, payload.Repository.ID)
	if err != nil {
		logger.Error("Failed to get repository: %v", err)
		return err
	}
	if repo == nil {
		logger.Info("Repository %d not found in DB, ignoring run", payload.Repository.ID)
		return nil
	}

	var durationMs *int
	if !payload.WorkflowRun.UpdatedAt.IsZero() && !payload.WorkflowRun.CreatedAt.IsZero() {
		dur := int(payload.WorkflowRun.UpdatedAt.Sub(payload.WorkflowRun.CreatedAt).Milliseconds())
		durationMs = &dur
	}

	existingRun, _ := repository.GetWorkflowRunByGithubID(ctx, payload.WorkflowRun.ID)

	var workflowGraphJSON []byte
	if existingRun != nil && len(existingRun.WorkflowGraph) > 0 {
		workflowGraphJSON = existingRun.WorkflowGraph
	} else if payload.Action == "requested" || payload.Action == "in_progress" || payload.Action == "completed" {
		cfg := config.Load()
		appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppID, cfg.GithubAppKey)
		if err == nil {
			token, err := helper.GetInstallationAccessToken(appJWT, payload.Installation.ID)
			if err == nil {
				graph, err := helper.FetchAndParseWorkflowYAML(
					payload.Repository.Owner.Login,
					payload.Repository.Name,
					payload.WorkflowRun.Path,
					payload.WorkflowRun.HeadSha,
					token,
				)
				if err == nil && len(graph) > 0 {
					workflowGraphJSON, _ = json.Marshal(graph)
				} else {
					logger.Warn("Could not parse workflow graph for run %d: %v", payload.WorkflowRun.ID, err)
				}
			}
		}
	}

	run := &models.WorkflowRun{
		RepositoryID:  repo.ID,
		UserID:        repo.UserID,
		GithubRunID:   payload.WorkflowRun.ID,
		Name:          payload.WorkflowRun.Name,
		Status:        payload.WorkflowRun.Status,
		Conclusion:    payload.WorkflowRun.Conclusion,
		Event:         payload.WorkflowRun.Event,
		Actor:         payload.WorkflowRun.Actor.Login,
		Branch:        payload.WorkflowRun.HeadBranch,
		DurationMs:    durationMs,
		StartedAt:     &payload.WorkflowRun.CreatedAt,
		CompletedAt:   &payload.WorkflowRun.UpdatedAt,
		RepoName:      repo.Name,
		WorkflowGraph: workflowGraphJSON,
	}

	if err := repository.UpsertWorkflowRun(ctx, run); err != nil {
		logger.Error("Failed to upsert workflow run: %v", err)
		return err
	}

	eventPayload, err := json.Marshal(map[string]interface{}{
		"type": "run",
		"data": run,
	})
	if err == nil {
		db.RedisPubSubClient.Publish(ctx, run.ID, string(eventPayload))
		db.RedisPubSubClient.Publish(ctx, "runs", string(eventPayload))
	}

	logger.Info("Successfully saved workflow_run %d for repo %s", run.GithubRunID, repo.Name)
	return nil
}
