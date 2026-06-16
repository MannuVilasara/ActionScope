package workers

import (
	"api/internal/config"
	"api/internal/db"
	"api/internal/helper"
	"api/internal/repository"
	"api/internal/storage"
	"context"
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/hibiken/asynq"
)


func HandleDownloadJobLogsTask(ctx context.Context, task *asynq.Task) error {
	var err error
	var payload DownloadJobLogsPayload

	if err := json.Unmarshal(task.Payload(), &payload); err != nil {
		return fmt.Errorf("failed to parse poll job steps payload: %v", err)
	}

	cfg := config.Load()

	appJwt, err := helper.GenerateGithubAppJWT(cfg.GithubAppID,cfg.GithubAppKey)

	if err != nil {
		return fmt.Errorf("failed to generate app jwt: %v", err)	
	}

	token , err := helper.GetInstallationAccessToken(appJwt,payload.InstallationID)
	if err != nil{
		return fmt.Errorf("failed to get installation access token: %v",err)
	}

	reqURL := fmt.Sprintf(
		"https://api.github.com/repos/%s/%s/actions/jobs/%d/logs",
		payload.Owner, payload.Repo, payload.JobID,
	)

	req , err := http.NewRequestWithContext(ctx,http.MethodGet,reqURL,nil)
	if err != nil{
		return err
	}
	req.Header.Set("Authorization", fmt.Sprintf("Bearer %s", token))

	client := &http.Client{}
	resp , err := client.Do(req)
	if err != nil{
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 400 {
		return fmt.Errorf("failed to download job logs: %s", resp.Status)
	
	}

	objectKey := fmt.Sprintf("runs/%s/jobs/%d.txt", payload.RunID, payload.JobID)
	if err := storage.UploadLog(ctx,objectKey,resp.Body, -1); err != nil{
		return fmt.Errorf("failed to upload job log: %v", err)
	}
	job, err := repository.GetWorkflowJobByGithubID(ctx, payload.JobID)
	if err != nil {
		return err
	}

	if job != nil {
		job.LogKey = &objectKey
		if err := repository.UpsertWorkflowJob(ctx, job); err != nil {
			return fmt.Errorf("failed to update job with log key: %v", err)
		}
		eventPayload, err := json.Marshal(map[string]interface{}{
			"type": "job",
			"data": job,
		})
		if err == nil {
			db.RedisPubSubClient.Publish(ctx, payload.RunID, eventPayload)
		}
	}

	return err
}