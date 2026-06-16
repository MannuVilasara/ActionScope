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
	"fmt"
	"io"
	"net/http"
	"time"

	"github.com/hibiken/asynq"
)

func HandlePollJobStepsTask(ctx context.Context, t *asynq.Task) error {
	var payload PollJobStepsPayload
	if err := json.Unmarshal(t.Payload(), &payload); err != nil {
		return fmt.Errorf("failed to parse poll payload: %v", err)
	}

	activeKey := fmt.Sprintf("active_run:%s", payload.RunID)

	active := db.RedisPubSubClient.Exists(ctx, activeKey).Val()
	if active == 0 {
		job, err := repository.GetWorkflowJobByGithubID(ctx, payload.JobID)
		if err == nil && job != nil && job.Status == "completed" {
			logger.Info("Job %d is COMPLETED via webhook! Poller dying.", payload.JobID)
			return nil
		}
		logger.Info("Run %s is not active, skipping API and checking again in 4s", payload.RunID)
		_, _ = db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
		return nil
	}

	logger.Info("Polling GitHub API for Job %d...", payload.JobID)

	cfg := config.Load()

	appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppID, cfg.GithubAppKey)
	if err != nil {
		logger.Error("Failed to generate JWT: %v", err)
		return err
	}

	token, err := helper.GetInstallationAccessToken(appJWT, payload.InstallationID)
	if err != nil {
		logger.Error("Failed to get installation token: %v", err)
		return err
	}

	url := fmt.Sprintf("https://api.github.com/repos/%s/%s/actions/jobs/%d", payload.Owner, payload.Repo, payload.JobID)

	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return err
	}

	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Accept", "application/vnd.github+json")

	etag := fmt.Sprintf("etag:job:%d", payload.JobID)
	if cachedEtag := db.RedisPubSubClient.Get(ctx, etag).Val(); cachedEtag != "" {
		req.Header.Set("If-None-Match", cachedEtag)
	}

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 400 {
		bodyBytes, _ := io.ReadAll(resp.Body)
		logger.Error("GitHub API error: %d - URL: %s - Body: %s", resp.StatusCode, url, string(bodyBytes))
		return fmt.Errorf("github api error: %d", resp.StatusCode)
	}

	if resp.StatusCode == http.StatusNotModified {
		logger.Info("Job %d has not changed, skipping", payload.JobID)
		_, _ = db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
		return nil
	}

	newEtag := resp.Header.Get("ETag")
	if newEtag != "" {
		db.RedisPubSubClient.Set(ctx, etag, newEtag, 24*time.Hour)
	}

	var jobResp GithubWorkflowJobResponse
	if err := json.NewDecoder(resp.Body).Decode(&jobResp); err != nil {
		return fmt.Errorf("failed to parse job response: %v", err)
	}

	var durationMs *int
	if jobResp.CompletedAt != nil && jobResp.StartedAt != nil {
		dur := int(jobResp.CompletedAt.Sub(*jobResp.StartedAt).Milliseconds())
		durationMs = &dur
	}

	existingJob, _ := repository.GetWorkflowJobByGithubID(ctx, jobResp.ID)
	var dependsOnJSON json.RawMessage
	if existingJob != nil {
		dependsOnJSON = existingJob.DependsOn
	}

	job := &models.WorkflowJob{
		RunID:       payload.RunID,
		GithubJobID: jobResp.ID,
		Name:        jobResp.Name,
		Status:      jobResp.Status,
		Conclusion:  jobResp.Conclusion,
		RunnerName:  jobResp.RunnerName,
		DurationMs:  durationMs,
		StartedAt:   jobResp.StartedAt,
		CompletedAt: jobResp.CompletedAt,
		Steps:       jobResp.Steps,
		DependsOn:   dependsOnJSON,
	}

	if err := repository.UpsertWorkflowJob(ctx, job); err != nil {
		logger.Error("Failed to upsert workflow job: %v", err)
		return err
	}

	eventPayload, _ := json.Marshal(map[string]interface{}{
		"type": "job",
		"data": job,
	})
	db.RedisPubSubClient.Publish(ctx, payload.RunID, eventPayload)

	if job.Status != "completed" {
		_, _ = db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
	} else {
		logger.Info("Job %d is COMPLETED! Polling finished.", payload.JobID)
	}

	return nil
}
