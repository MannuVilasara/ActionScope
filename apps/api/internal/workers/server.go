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

    existingRun, _ := repository.GetWorkflowRunByGithubID(ctx, payload.WorkflowRun.ID)

	var workflowGraphJSON []byte
    if existingRun != nil && len(existingRun.WorkflowGraph) > 0 {
        workflowGraphJSON = existingRun.WorkflowGraph
    } else if payload.Action == "requested" || payload.Action == "in_progress" || payload.Action == "completed" {
		cfg := config.Load()
		appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppId, cfg.GithubAppKey)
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

	var dependsOnJSON []byte
	if len(parentRun.WorkflowGraph) > 0 {
		var graph []helper.GraphNode
		if err := json.Unmarshal(parentRun.WorkflowGraph, &graph); err == nil {
			var needsKeys []string
			for _, node := range graph {
				if node.Name == payload.WorkflowJob.Name || node.JobKey == payload.WorkflowJob.Name {
					needsKeys = node.NeedsKeys
					break
				}
			}
			
			if len(needsKeys) > 0 {
				var dependentJobIds []string
				jobs, _ := repository.GetWorkflowJobsByRunID(ctx, parentRun.ID)
				for _, needKey := range needsKeys {
					for _, existingJob := range jobs {
						if existingJob.Name == needKey {
							dependentJobIds = append(dependentJobIds, existingJob.ID)
							break
						}
					}
				}
				if len(dependentJobIds) > 0 {
					dependsOnJSON, _ = json.Marshal(dependentJobIds)
				}
			}
		}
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
		DependsOn:   dependsOnJSON,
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
        job, err := repository.GetWorkflowJobByGithubID(ctx, payload.JobId)
        if err == nil && job != nil && job.Status == "completed" {
            logger.Info("Job %d is COMPLETED via webhook! Poller dying.", payload.JobId)
            return nil
        }
        logger.Info("Run %s is not active, skipping API and checking again in 4s", payload.RunID)
        db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
        return nil
    }
    
    logger.Info("Polling GitHub API for Job %d...", payload.JobId)

    cfg := config.Load()

	appJWT, err := helper.GenerateGithubAppJWT(cfg.GithubAppId, cfg.GithubAppKey)
    if err != nil {
        logger.Error("Failed to generate JWT: %v", err)
        return err
    }

    token, err := helper.GetInstallationAccessToken(appJWT, payload.InstallationID)
    if err != nil {
        logger.Error("Failed to get installation token: %v", err)
        return err
    }

    url := fmt.Sprintf("https://api.github.com/repos/%s/%s/actions/jobs/%d", payload.Owner, payload.Repo, payload.JobId)
    
    req, err := http.NewRequest("GET", url, nil)
    if err != nil {
        return err
    }

    req.Header.Set("Authorization", "Bearer "+token)
    req.Header.Set("Accept", "application/vnd.github+json")

    etag := fmt.Sprintf("etag:job:%d", payload.JobId)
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
		logger.Info("Job %d has not changed, skipping", payload.JobId)
		db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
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
		db.AsynqClient.Enqueue(asynq.NewTask(t.Type(), t.Payload()), asynq.ProcessIn(4*time.Second))
	} else {
		logger.Info("Job %d is COMPLETED! Polling finished.", payload.JobId)
	}

	return nil
}
