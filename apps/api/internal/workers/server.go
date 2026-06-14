package workers

import (
	"api/internal/db"
	"api/internal/logger"
	"api/internal/models"
	"api/internal/repository"
	"context"
	"encoding/json"
	"fmt"

	"github.com/hibiken/asynq"
)

func StartWorkerService(redisUrl string) {

	opt, err := asynq.ParseRedisURI(redisUrl)
	if err != nil {
		logger.Fatal("Failed to parse Redis URL: %v", err)
	}

	srv := asynq.NewServer(
		opt,
		asynq.Config{},
	)

	mux := asynq.NewServeMux()

	mux.HandleFunc(TypeWorkflowRun, HandleWorkflowRunTask)
	mux.HandleFunc(TypeWorkflowJob, HandleWorkflowJobTask)
	mux.HandleFunc(TypePollJobSteps, HandlePollJobStepsTask)


	if err := srv.Run(mux); err != nil {
		logger.Fatal("Failed to start worker server %v", err)
	}
}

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

	run := &models.WorkflowRun{
		RepositoryID: repo.ID,
		UserId:       repo.UserID,
		GithubRunID:  payload.WorkflowRun.ID,
		Name:         payload.WorkflowRun.Name,
		Status:       payload.WorkflowRun.Status,
		Conclusion:   payload.WorkflowRun.Conclusion,
		Event:        payload.WorkflowRun.Event,
		Actor:        payload.WorkflowRun.Actor.Login,
		Branch:       payload.WorkflowRun.HeadBranch,
		DurationMs:   durationMs,
		StartedAt:    &payload.WorkflowRun.CreatedAt,
		CompletedAt:  &payload.WorkflowRun.UpdatedAt,
		RepoName:     repo.Name,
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

func HandleWorkflowJobTask(ctx context.Context, t *asynq.Task) error {
	var payload GithubWorkflowJobPayload
	if err := json.Unmarshal(t.Payload(), &payload); err != nil {
		logger.Error("Failed to unmarshal workflow job: %v", err)
		return err
	}

	parentRun, err := repository.GetWorkflowRunByGithubID(ctx, payload.WorkflowJob.RunID)
	if err != nil {
		logger.Error("Failed to get parent workflow run: %v", err)
		return err
	}
	if parentRun == nil {
		logger.Info("Parent WorkflowRun %d not found in DB, ignoring job", payload.WorkflowJob.RunID)
		return nil
	}

	var durationMs *int
	if payload.WorkflowJob.CompletedAt != nil && payload.WorkflowJob.StartedAt != nil {
		dur := int(payload.WorkflowJob.CompletedAt.Sub(*payload.WorkflowJob.StartedAt).Milliseconds())
		durationMs = &dur
	}

	job := &models.WorkflowJob{
		RunID:       parentRun.ID,
		GithubJobID: payload.WorkflowJob.ID,
		Name:        payload.WorkflowJob.Name,
		Status:      payload.WorkflowJob.Status,
		Conclusion:  payload.WorkflowJob.Conclusion,
		RunnerName:  payload.WorkflowJob.RunnerName,
		DurationMs:  durationMs,
		StartedAt:   payload.WorkflowJob.StartedAt,
		CompletedAt: payload.WorkflowJob.CompletedAt,
		Steps:       payload.WorkflowJob.Steps,
	}

	if err := repository.UpsertWorkflowJob(ctx, job); err != nil {
		logger.Error("Failed to upsert workflow job: %v", err)
		return err
	}
	if payload.Action == "in_progress" {
		pollPayload := PollJobStepsPayload{
        Owner:          payload.Repository.Owner.Login, 
        Repo:           payload.Repository.Name,
        JobId:          payload.WorkflowJob.ID,
        RunID:          parentRun.ID,
        InstallationID: payload.Installation.ID,
    }
    b, _ := json.Marshal(pollPayload)
    pollTask, _ := NewPollJobStepsTask(b)
    db.AsynqClient.Enqueue(pollTask)
	}

	eventPayload, err := json.Marshal(map[string]interface{}{
		"type": "job",
		"data": job,
	})
	if err == nil {
		db.RedisPubSubClient.Publish(ctx, parentRun.ID, eventPayload)
	}

	logger.Info("Successfully saved workflow_job %d for run %s", job.GithubJobID, parentRun.Name)
	return nil
}


func HandlePollJobStepsTask(ctx context.Context, t *asynq.Task) error {
    var payload PollJobStepsPayload
    if err := json.Unmarshal(t.Payload(), &payload); err != nil {
        return fmt.Errorf("failed to parse poll payload: %v", err)
    }

    activeKey := fmt.Sprintf("active_run:%s", payload.RunID) 
    
    active := db.RedisPubSubClient.Exists(ctx, activeKey).Val()
    if active == 0 {
        logger.Info("Run %s is not active, stopping polling", payload.RunID)
        return nil
    }
    
    logger.Info("Polling GitHub API for Job %d...", payload.JobId)
    
    // TODO: Call GitHub API
    
    return nil
}
