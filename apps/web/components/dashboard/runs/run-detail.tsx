'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  RotateCw,
  GitBranch,
  GitCommit,
  Clock3,
  User
} from 'lucide-react'
import type { WorkflowRun } from '@/lib/runs-data'
import { useSimulatedRun } from '@/hooks/use-simulated-run'
import { useNow } from '@/hooks/use-now'
import { WorkflowGraph } from './workflow-graph'
import { LogsViewer } from './logs-viewer'
import { JobSteps } from './job-steps'
import { StatusIcon } from './status-badge'
import { STATUS_CONFIG, formatDuration, EVENT_LABEL } from '@/lib/runs-data'
import { cn } from '@/lib/utils'

export function RunDetail({ run }: { run: WorkflowRun }) {
  const { status, jobs, logs, streaming } = useSimulatedRun(run)
  const [selectedId, setSelectedId] = useState<string | null>(null)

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
    <div className="space-y-6">
      <div className="border-b border-zinc-900 pb-5">
        <Link
          href="/dashboard/runs"
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          [ BACK_TO_ALL_RUNS ]
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between mt-2">
          <div className="flex items-start gap-3">
            <span className={cn('mt-1 flex h-9 w-9 items-center justify-center rounded-lg border', cfg.badgeBg)}>
              <StatusIcon status={status} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-balance text-lg font-bold tracking-tight text-white font-sans">
                  {run.commit.message}
                </h1>
                <span className={cn('rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase', cfg.badgeBg, cfg.badgeText)}>
                  {cfg.label}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500">
                <span className="font-mono font-bold text-zinc-400">
                  {run.repoName} · {run.workflowName} #{run.runNumber}
                </span>
                <span className="flex items-center gap-1 font-mono">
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
                <span className="flex items-center gap-1 font-mono">
                  <Clock3 className="h-3.5 w-3.5" />
                  {status === 'queued' ? 'waiting' : formatDuration(elapsed)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`https://github.com/forge-labs/${run.repoName}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-zinc-900 bg-zinc-950 px-3.5 py-2 font-mono text-xs font-bold text-zinc-400 hover:border-zinc-500 hover:text-white transition-all cursor-pointer"
            >
              View Source
            </a>
            <button
              onClick={() => {
                window.location.reload()
              }}
              className="inline-flex items-center gap-2 rounded bg-white px-3.5 py-2 font-mono text-xs font-bold text-black hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
              Re-run
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <section className="rounded-lg border border-zinc-900 bg-[#0c0c0e]/95">
          <div className="flex items-center justify-between border-b border-zinc-900 px-4 py-3">
            <h2 className="text-sm font-medium text-white font-sans">Pipeline job graph dependencies</h2>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {completedJobs}/{jobs.length} jobs complete
            </span>
          </div>
          <div className="p-4 bg-black/40">
            <WorkflowGraph jobs={jobs} selectedId={selectedId} onSelect={setSelectedId} />
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_1fr]">
          {selectedJob && <JobSteps job={selectedJob} />}
          <LogsViewer logs={logs} streaming={streaming} />
        </div>
      </div>
    </div>
  )
}
