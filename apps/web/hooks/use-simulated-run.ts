'use client'

import { useEffect, useRef, useState } from 'react'
import type { WorkflowRun, Job, RunStatus } from '@/lib/types'
import { baseLogLines } from '@/lib/mock-data'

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

const JOB_ADVANCE_MS = 3200
const LOG_TICK_MS = 850

function clone(jobs: Job[]): Job[] {
  return jobs.map((j) => ({ ...j, steps: j.steps.map((s) => ({ ...s })) }))
}

function depsSatisfied(job: Job, jobs: Job[]) {
  return job.dependsOn.every((d) => jobs.find((j) => j.id === d)?.status === 'success')
}

export function useSimulatedRun(run: WorkflowRun): SimulatedRun {
  const isLive = run.status === 'running'
  const [jobs, setJobs] = useState<Job[]>(() => clone(run.jobs))
  const [status, setStatus] = useState<RunStatus>(run.status)
  const [logCount, setLogCount] = useState<number>(() =>
    run.status === 'queued' ? 0 : isLive ? 14 : baseLogLines.length,
  )

  // Advance job statuses for live runs.
  useEffect(() => {
    if (!isLive) return
    const id = setInterval(() => {
      setJobs((prev) => {
        const next = clone(prev)
        // complete a running job
        const running = next.find((j) => j.status === 'running')
        if (running) {
          running.status = 'success'
          running.durationSec = Math.round(running.steps.reduce((a, s) => a + (s.durationSec || 18), 0))
          running.steps = running.steps.map((s) => ({ ...s, status: 'success' as const }))
        }
        // start next eligible queued job
        const startable = next.find((j) => j.status === 'queued' && depsSatisfied(j, next))
        if (startable) {
          startable.status = 'running'
          if (startable.steps[0]) startable.steps[0].status = 'running'
        }
        const allDone = next.every((j) => j.status === 'success' || j.status === 'cancelled')
        if (allDone) setStatus('success')
        return next
      })
    }, JOB_ADVANCE_MS)
    return () => clearInterval(id)
  }, [isLive])

  // Stream logs for live runs.
  useEffect(() => {
    if (!isLive) return
    const id = setInterval(() => {
      setLogCount((c) => Math.min(c + 1, baseLogLines.length))
    }, LOG_TICK_MS)
    return () => clearInterval(id)
  }, [isLive])

  const lastStatusRef = useRef(status)
  useEffect(() => {
    if (status === 'success' && lastStatusRef.current !== 'success') {
      setLogCount(baseLogLines.length)
    }
    lastStatusRef.current = status
  }, [status])

  const logs: LogLine[] = baseLogLines.slice(0, logCount).map((l, i) => ({
    id: i,
    level: l.level,
    text: l.text,
  }))

  return { status, jobs, logs, streaming: isLive && status === 'running' }
}
