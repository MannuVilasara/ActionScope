'use client'

import { useEffect, useRef, useState } from 'react'
import type { WorkflowRun, Job, RunStatus } from '@/lib/runs-data'
import { baseLogLines, mapGithubStatus } from '@/lib/runs-data'

export interface LogLine {
  id: number
  level: 'info' | 'warn' | 'error' | 'success'
  text: string
}

export interface SimulatedRun {
  run: WorkflowRun | null
  status: RunStatus
  jobs: Job[]
  logs: LogLine[]
  streaming: boolean
  loading: boolean
}

export function useSimulatedRun(runId: string): SimulatedRun {
  const [run, setRun] = useState<WorkflowRun | null>(null)
  const [jobs, setJobs] = useState<Job[]>([])
  const [status, setStatus] = useState<RunStatus>('queued')
  const [loading, setLoading] = useState(true)
  const [logCount, setLogCount] = useState<number>(0)
  const [streaming, setStreaming] = useState(false)

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    setLoading(true)

    fetch(`${baseUrl}/api/v1/runs/${runId}`, { credentials: 'include' })
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error('Failed to fetch initial run details')
      })
      .then((data) => {
        if (data.run) {
          const fetchedRun: WorkflowRun = {
            id: data.run.id,
            runNumber: data.run.github_run_id,
            repoId: data.run.repository_id,
            repoName: data.run.repo_name || data.run.name,
            workflowName: data.run.name,
            branch: data.run.branch,
            event: data.run.event,
            status: mapGithubStatus(data.run.status, data.run.conclusion),
            commit: {
              sha: data.run.github_run_id.toString().slice(0, 7),
              message: data.run.name,
              author: data.run.actor,
              authorInitials: data.run.actor ? data.run.actor.slice(0, 2).toUpperCase() : 'GH'
            },
            startedAt: data.run.started_at || new Date().toISOString(),
            durationSec: data.run.duration_ms ? Math.round(data.run.duration_ms / 1000) : 0,
            jobs: []
          }
          setRun(fetchedRun)
          setStatus(fetchedRun.status)
          setStreaming(fetchedRun.status === 'running')
          setLogCount(fetchedRun.status === 'queued' ? 0 : fetchedRun.status === 'running' ? 14 : baseLogLines.length)
        }
        if (data.jobs && data.jobs.length > 0) {
          const formattedJobs: Job[] = data.jobs.map((job: any) => {
            const rawSteps = job.steps ? (typeof job.steps === 'string' ? JSON.parse(job.steps) : job.steps) : []
            return {
              id: job.id,
              name: job.name,
              status: mapGithubStatus(job.status, job.conclusion),
              durationSec: job.duration_ms ? Math.round(job.duration_ms / 1000) : 0,
              dependsOn: typeof job.depends_on === 'string' ? JSON.parse(job.depends_on) : (job.depends_on || []),
              steps: rawSteps.map((step: any) => ({
                name: step.name,
                status: mapGithubStatus(step.status, step.conclusion),
                startedAt: step.started_at,
                durationSec: step.completed_at && step.started_at
                  ? Math.round((new Date(step.completed_at).getTime() - new Date(step.started_at).getTime()) / 1000)
                  : 0
              }))
            }
          })
          setJobs(formattedJobs)
        } else {
          setJobs([])
        }
      })
      .catch((err) => {
        console.error('Initial state load failed:', err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [runId])

  useEffect(() => {
    if (loading || !run) return
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    const eventSource = new EventSource(`${baseUrl}/api/v1/runs/${runId}/stream`, {
      withCredentials: true
    })

    eventSource.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data)
        if (payload.type === 'run') {
          const runUpdate = payload.data
          const mappedStatus = mapGithubStatus(runUpdate.status, runUpdate.conclusion)
          setStatus(mappedStatus)
          setStreaming(mappedStatus === 'running')
        } else if (payload.type === 'job') {
          const jobUpdate = payload.data
          setJobs((currentJobs) => {
            const exists = currentJobs.some((j) => j.id === jobUpdate.id || j.name === jobUpdate.name)

            let updatedSteps: { name: any; status: RunStatus; durationSec: number }[] = []
            if (jobUpdate.steps) {
              const rawSteps = typeof jobUpdate.steps === 'string' ? JSON.parse(jobUpdate.steps) : jobUpdate.steps
              if (Array.isArray(rawSteps)) {
                updatedSteps = rawSteps.map((step: any) => ({
                  name: step.name,
                  status: mapGithubStatus(step.status, step.conclusion),
                  startedAt: step.started_at,
                  durationSec: step.completed_at && step.started_at
                    ? Math.round((new Date(step.completed_at).getTime() - new Date(step.started_at).getTime()) / 1000)
                    : 0
                }))
              }
            }

            const mappedJob: Job = {
              id: jobUpdate.id || jobUpdate.github_job_id,
              name: jobUpdate.name,
              status: mapGithubStatus(jobUpdate.status, jobUpdate.conclusion),
              durationSec: jobUpdate.duration_ms ? Math.round(jobUpdate.duration_ms / 1000) : 0,
              dependsOn: typeof jobUpdate.depends_on === 'string' ? JSON.parse(jobUpdate.depends_on) : (jobUpdate.depends_on || []),
              steps: updatedSteps
            }

            if (!exists) {
              return [...currentJobs, mappedJob]
            }

            return currentJobs.map((j) => {
              if (j.id === jobUpdate.id || j.name === jobUpdate.name) {
                return {
                  ...j,
                  status: mappedJob.status,
                  durationSec: mappedJob.durationSec || j.durationSec,
                  steps: mappedJob.steps.length > 0 ? mappedJob.steps : j.steps
                }
              }
              return j
            })
          })
        }
      } catch (err) {
        console.error('Failed to parse SSE event:', err)
      }
    }

    eventSource.onerror = (err) => {
      console.warn('SSE stream disconnected. EventSource is retrying...', err)
    }

    return () => {
      eventSource.close()
    }
  }, [runId, loading, run])

  useEffect(() => {
    if (loading || !streaming) return
    const id = setInterval(() => {
      setLogCount((c) => Math.min(c + 1, baseLogLines.length))
    }, 850)
    return () => clearInterval(id)
  }, [streaming, loading])

  const lastStatusRef = useRef(status)
  useEffect(() => {
    if (status === 'success' && lastStatusRef.current !== 'success') {
      setLogCount(baseLogLines.length)
      setStreaming(false)
    }
    lastStatusRef.current = status
  }, [status])

  const logs: LogLine[] = baseLogLines.slice(0, logCount).map((l, i) => ({
    id: i,
    level: l.level,
    text: l.text,
  }))

  return { run, status, jobs, logs, streaming, loading }
}
