package workers

import (
	"api/internal/db"
	"api/internal/helper"
	"api/internal/logger"
	"api/internal/models"
	"api/internal/repository"
	"context"
	"encoding/json"

	"github.com/hibiken/asynq"
)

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
				var dependentJobIDs []string
				jobs, _ := repository.GetWorkflowJobsByRunID(ctx, parentRun.ID)
				for _, needKey := range needsKeys {
					for _, existingJob := range jobs {
						if existingJob.Name == needKey {
							dependentJobIDs = append(dependentJobIDs, existingJob.ID)
							break
						}
					}
				}
				if len(dependentJobIDs) > 0 {
					dependsOnJSON, _ = json.Marshal(dependentJobIDs)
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
	switch payload.Action {
		case "in_progress":
			pollPayload := PollJobStepsPayload{
				Owner:          payload.Repository.Owner.Login,
				Repo:           payload.Repository.Name,
				JobID:          payload.WorkflowJob.ID,
				RunID:          parentRun.ID,
				InstallationID: payload.Installation.ID,
			}
			b, _ := json.Marshal(pollPayload)
			pollTask, _ := NewPollJobStepsTask(b)
			_, err := db.AsynqClient.Enqueue(pollTask)
			if err != nil {
				logger.Error("Failed to enqueue poll task: %v", err)
				return err
			}
		case "completed":
			logger.Info("Job %d is completed! Queuing Log Download", payload.WorkflowJob.ID)
			downloadPayload := DownloadJobLogsPayload{
				Owner:          payload.Repository.Owner.Login,
				Repo:           payload.Repository.Name,
				JobID:          payload.WorkflowJob.ID,
				RunID:          parentRun.ID,
				InstallationID: payload.Installation.ID,
			}
			logPayloadBytes, _ := json.Marshal(downloadPayload)
			logTask, _ := NewDownloadJobLogsTask(logPayloadBytes)

			_, _ = db.AsynqClient.Enqueue(logTask)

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
