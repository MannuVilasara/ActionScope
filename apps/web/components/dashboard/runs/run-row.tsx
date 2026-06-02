'use client'

import Link from 'next/link'
import { GitBranch, GitPullRequest, Clock3, CalendarClock, Hand, ChevronRight } from 'lucide-react'
import type { WorkflowRun, TriggerEvent } from '@/lib/runs-data'
import { StatusIcon } from './status-badge'
import { formatDuration, relativeTime, getEventLabel } from '@/lib/runs-data'
import { useNow } from '@/hooks/use-now'

const EVENT_ICON: Record<TriggerEvent, typeof GitBranch> = {
  push: GitBranch,
  pull_request: GitPullRequest,
  schedule: CalendarClock,
  manual: Hand,
}

export function RunRow({ run }: { run: WorkflowRun }) {
  const live = run.status === 'running' || run.status === 'queued'
  const now = useNow(live)
  const elapsed = live
    ? Math.max(0, Math.floor((now - new Date(run.startedAt).getTime()) / 1000))
    : run.durationSec
  const EventIcon = EVENT_ICON[run.event as TriggerEvent] || GitBranch

  return (
    <Link
      href={`/dashboard/runs/${run.id}`}
      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-zinc-900/40 lg:px-6 border-b border-zinc-900 last:border-b-0"
    >
      <StatusIcon status={run.status} className="h-5 w-5 shrink-0" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium text-white group-hover:text-purple-300 transition-colors">
            {run.commit.message}
          </span>
          <span className="hidden shrink-0 rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline border border-zinc-800">
            {run.commit.sha}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-550">
          <span className="font-medium text-zinc-400">{run.repoName}</span>
          <span className="flex items-center gap-1">
            <EventIcon className="h-3.5 w-3.5" />
            {run.branch}
          </span>
          <span className="hidden sm:inline">{run.commit.author}</span>
          <span className="hidden md:inline">{getEventLabel(run.event)}</span>
        </div>
      </div>

      <div className="hidden w-28 shrink-0 text-right sm:block">
        <p className="font-mono text-xs tabular-nums text-zinc-500">
          #{run.runNumber}
        </p>
        <p className="text-xs text-zinc-600">{relativeTime(run.startedAt)}</p>
      </div>

      <div className="flex w-20 shrink-0 items-center justify-end gap-1.5 text-right">
        <Clock3 className="h-3.5 w-3.5 text-zinc-650" />
        <span className="font-mono text-xs tabular-nums text-zinc-500">
          {run.status === 'queued' ? 'queued' : formatDuration(elapsed)}
        </span>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}
