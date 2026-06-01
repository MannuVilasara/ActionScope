export type RunStatus = 'queued' | 'running' | 'success' | 'failed' | 'cancelled'

export type TriggerEvent = 'push' | 'pull_request' | 'schedule' | 'manual'

export interface Commit {
  sha: string
  message: string
  author: string
  authorInitials: string
}

export interface Step {
  name: string
  status: RunStatus
  durationSec: number
}

export interface Job {
  id: string
  name: string
  status: RunStatus
  durationSec: number
  /** ids of jobs that must complete before this one runs */
  dependsOn: string[]
  steps: Step[]
}

export interface WorkflowRun {
  id: string
  runNumber: number
  repoId: string
  repoName: string
  workflowName: string
  branch: string
  event: TriggerEvent
  status: RunStatus
  commit: Commit
  startedAt: string // ISO
  durationSec: number
  jobs: Job[]
}

export interface Repository {
  id: string
  name: string
  owner: string
  description: string
  private: boolean
  defaultBranch: string
  language: string
  workflowCount: number
  successRate: number // 0-100
  lastRunStatus: RunStatus
  lastRunAt: string // ISO
}
