'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  RotateCw,
  GitBranch,
  GitCommit,
  Clock3,
  User,
  Github,
} from 'lucide-react'
import type { WorkflowRun } from '@/lib/types'
import { useSimulatedRun } from '@/hooks/use-simulated-run'
import { useNow } from '@/hooks/use-now'
import { WorkflowGraph } from '@/components/workflow-graph'
import { LogsViewer } from '@/components/logs-viewer'
import { JobSteps } from '@/components/job-steps'
import { StatusIcon } from '@/components/status-badge'
import { Button } from '@/components/ui/button'
import { STATUS_CONFIG, formatDuration, EVENT_LABEL } from '@/lib/status'
import { cn } from '@/lib/utils'

export function RunDetail({ run }: { run: WorkflowRun }) {
  const { status, jobs, logs, streaming } = useSimulatedRun(run)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Keep the running job selected by default as the run progresses.
  useEffect(() => {
    const running = jobs.find((j) => j.status === 'running')
    setSelectedId((cur) => {
      if (cur && jobs.some((j) => j.id === cur)) return cur
      return running?.id ?? jobs[0]?.id ?? null
    })
  }, [jobs])

  const live = status === 'running' || status === 'queued'
  const now = useNow(live)
  const elapsed = live
    ? Math.max(0, Math.floor((now - new Date(run.startedAt).getTime()) / 1000))
    : run.durationSec

  const cfg = STATUS_CONFIG[status]
  const selectedJob = jobs.find((j) => j.id === selectedId) ?? jobs[0]
  const completedJobs = jobs.filter((j) => j.status === 'success').length

  return (
    <div>
      <div className="border-b border-border px-4 py-5 lg:px-6">
        <Link
          href="/runs"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All runs
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-3">
            <span className={cn('mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg', cfg.badgeBg)}>
              <StatusIcon status={status} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-balance text-xl font-semibold tracking-tight">
                  {run.commit.message}
                </h1>
                <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', cfg.badgeBg, cfg.badgeText)}>
                  {cfg.label}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                <span className="font-medium text-foreground/80">
                  {run.repoName} · {run.workflowName} #{run.runNumber}
                </span>
                <span className="flex items-center gap-1">
                  <GitBranch className="h-3.5 w-3.5" />
                  {run.branch}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <GitCommit className="h-3.5 w-3.5" />
                  {run.commit.sha}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  {run.commit.author}
                </span>
                <span>{EVENT_LABEL[run.event]}</span>
                <span className="flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" />
                  {status === 'queued' ? 'waiting' : formatDuration(elapsed)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="#" aria-label="View on GitHub">
                <Github className="h-4 w-4" />
                View source
              </a>
            </Button>
            <Button size="sm">
              <RotateCw className="h-4 w-4" />
              Re-run
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-6 px-4 py-6 lg:px-6">
        {/* Job graph */}
        <section className="rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="text-sm font-medium">Job graph</h2>
            <span className="text-xs text-muted-foreground tabular-nums">
              {completedJobs}/{jobs.length} jobs complete
            </span>
          </div>
          <div className="p-4">
            <WorkflowGraph jobs={jobs} selectedId={selectedId} onSelect={setSelectedId} />
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[340px_1fr]">
          {selectedJob && <JobSteps job={selectedJob} />}
          <LogsViewer logs={logs} streaming={streaming} />
        </div>
      </div>
    </div>
  )
}
