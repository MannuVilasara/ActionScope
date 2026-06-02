'use client'

import { useEffect, useRef, useState } from 'react'
import type { WorkflowRun, Job, RunStatus } from '@/lib/runs-data'
import { baseLogLines } from '@/lib/runs-data'

export interface LogLine {
  id: number
  level: 'info' | 'warn' | 'error' | 'success'
  text: string
}

export interface SimulatedRun {
  status: RunStatus
  jobs: Job[]
  logs: LogLine[]
  streaming: boolean
}

export function useSimulatedRun(run: WorkflowRun): SimulatedRun {
  const [jobs, setJobs] = useState<Job[]>(() => run.jobs)
  const [status, setStatus] = useState<RunStatus>(run.status)
  const [logCount, setLogCount] = useState<number>(() =>
    run.status === 'queued' ? 0 : run.status === 'running' ? 14 : baseLogLines.length
  )
  const [streaming, setStreaming] = useState(run.status === 'running')

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    
    fetch(`${baseUrl}/api/v1/runs/${run.id}`, { credentials: 'include' })
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error('Failed to fetch initial run details')
      })
      .then((data) => {
        if (data.run) {
          setStatus(data.run.status)
          setStreaming(data.run.status === 'running')
        }
        if (data.jobs && data.jobs.length > 0) {
          const formattedJobs: Job[] = data.jobs.map((job: any) => ({
            id: job.id,
            name: job.name,
            status: job.status as RunStatus,
            durationSec: job.duration_ms ? Math.round(job.duration_ms / 1000) : 0,
            dependsOn: job.depends_on || [],
            steps: job.steps ? JSON.parse(job.steps) : []
          }))
          setJobs(formattedJobs)
        }
      })
      .catch((err) => console.error('Initial state load failed:', err))
  }, [run.id])

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    const eventSource = new EventSource(`${baseUrl}/api/v1/runs/${run.id}/stream`, {
      withCredentials: true
    })

    eventSource.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data)
        if (payload.type === 'run') {
          const runUpdate = payload.data
          setStatus(runUpdate.status as RunStatus)
          setStreaming(runUpdate.status === 'running')
        } else if (payload.type === 'job') {
          const jobUpdate = payload.data
          setJobs((currentJobs) => {
            return currentJobs.map((j) => {
              if (j.id === jobUpdate.id || j.name === jobUpdate.name) {
                return {
                  ...j,
                  status: jobUpdate.status as RunStatus,
                  durationSec: jobUpdate.duration_ms ? Math.round(jobUpdate.duration_ms / 1000) : j.durationSec,
                  steps: jobUpdate.steps ? JSON.parse(jobUpdate.steps) : j.steps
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
  }, [run.id])

  useEffect(() => {
    if (!streaming) return
    const id = setInterval(() => {
      setLogCount((c) => Math.min(c + 1, baseLogLines.length))
    }, 850)
    return () => clearInterval(id)
  }, [streaming])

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

  return { status, jobs, logs, streaming }
}
