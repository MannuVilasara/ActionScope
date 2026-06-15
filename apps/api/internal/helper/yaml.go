package helper

import (
	"fmt"
	"io"
	"net/http"

	"github.com/goccy/go-yaml"
)

type GraphNode struct {
	JobKey    string   `json:"job_key"`
	Name      string   `json:"name"`
	NeedsKeys []string `json:"needs_keys"`
}

// FetchAndParseWorkflowYAML downloads the workflow YAML from GitHub and parses it into a dependency graph
func FetchAndParseWorkflowYAML(owner, repo, path, ref, token string) ([]GraphNode, error) {
	url := fmt.Sprintf("https://api.github.com/repos/%s/%s/contents/%s?ref=%s", owner, repo, path, ref)
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return nil, err
	}

	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Accept", "application/vnd.github.v3.raw")

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		bodyBytes, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("failed to fetch workflow file: %d %s", resp.StatusCode, string(bodyBytes))
	}

	yamlContent, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}

	return ParseWorkflowGraph(yamlContent)
}

func ParseWorkflowGraph(yamlContent []byte) ([]GraphNode, error) {
	var workflow map[string]interface{}
	if err := yaml.Unmarshal(yamlContent, &workflow); err != nil {
		return nil, err
	}

	jobsInterface, ok := workflow["jobs"]
	if !ok {
		return []GraphNode{}, nil
	}

	jobsMap, ok := jobsInterface.(map[string]interface{})
	if !ok {
		return []GraphNode{}, nil
	}

	var graph []GraphNode

	for jobKey, jobData := range jobsMap {
		jobDataMap, ok := jobData.(map[string]interface{})
		if !ok {
			continue
		}

		name := jobKey
		if nameField, ok := jobDataMap["name"].(string); ok && nameField != "" {
			name = nameField
		}

		var needsKeys []string
		if needsField, ok := jobDataMap["needs"]; ok {
			switch v := needsField.(type) {
			case string:
				needsKeys = append(needsKeys, v)
			case []interface{}:
				for _, need := range v {
					if nStr, ok := need.(string); ok {
						needsKeys = append(needsKeys, nStr)
					}
				}
			}
		}

		graph = append(graph, GraphNode{
			JobKey:    jobKey,
			Name:      name,
			NeedsKeys: needsKeys,
		})
	}

	return graph, nil
}
