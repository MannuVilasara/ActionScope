'use client'

import Link from 'next/link'
import { GitBranch, GitPullRequest, Clock3, CalendarClock, Hand, ChevronRight } from 'lucide-react'
import type { WorkflowRun, TriggerEvent } from '@/lib/types'
import { StatusIcon } from '@/components/status-badge'
import { formatDuration, relativeTime, EVENT_LABEL } from '@/lib/status'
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
  const EventIcon = EVENT_ICON[run.event]

  return (
    <Link
      href={`/runs/${run.id}`}
      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-accent/40 lg:px-6"
    >
      <StatusIcon status={run.status} className="h-5 w-5 shrink-0" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">{run.commit.message}</span>
          <span className="hidden shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
            {run.commit.sha}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">{run.repoName}</span>
          <span className="flex items-center gap-1">
            <EventIcon className="h-3.5 w-3.5" />
            {run.branch}
          </span>
          <span className="hidden sm:inline">{run.commit.author}</span>
          <span className="hidden md:inline">{EVENT_LABEL[run.event]}</span>
        </div>
      </div>

      <div className="hidden w-28 shrink-0 text-right sm:block">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          #{run.runNumber}
        </p>
        <p className="text-xs text-muted-foreground">{relativeTime(run.startedAt)}</p>
      </div>

      <div className="flex w-20 shrink-0 items-center justify-end gap-1.5 text-right">
        <Clock3 className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {run.status === 'queued' ? 'queued' : formatDuration(elapsed)}
        </span>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  )
}
