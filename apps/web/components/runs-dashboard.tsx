'use client'

import { useMemo, useState } from 'react'
import type { WorkflowRun, RunStatus } from '@/lib/types'
import { RunRow } from '@/components/run-row'
import { repositories } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const STATUS_TABS: { key: RunStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'running', label: 'Running' },
  { key: 'queued', label: 'Queued' },
  { key: 'success', label: 'Success' },
  { key: 'failed', label: 'Failed' },
]

export function RunsDashboard({
  runs,
  initialRepo = 'all',
}: {
  runs: WorkflowRun[]
  initialRepo?: string
}) {
  const [status, setStatus] = useState<RunStatus | 'all'>('all')
  const [repo, setRepo] = useState<string>(initialRepo)

  const counts = useMemo(() => {
    const base = runs.filter((r) => repo === 'all' || r.repoId === repo)
    return {
      all: base.length,
      running: base.filter((r) => r.status === 'running').length,
      queued: base.filter((r) => r.status === 'queued').length,
      success: base.filter((r) => r.status === 'success').length,
      failed: base.filter((r) => r.status === 'failed').length,
    } as Record<string, number>
  }, [runs, repo])

  const filtered = useMemo(
    () =>
      runs.filter(
        (r) =>
          (repo === 'all' || r.repoId === repo) && (status === 'all' || r.status === status),
      ),
    [runs, repo, status],
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-border bg-card p-1">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatus(t.key)}
              className={cn(
                'flex items-center gap-1.5 rounded px-3 py-1 text-xs font-medium transition-colors',
                status === t.key
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t.label}
              <span className="rounded bg-muted px-1 tabular-nums text-[10px] text-muted-foreground">
                {counts[t.key] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <select
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
          className="h-9 rounded-md border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Filter by repository"
        >
          <option value="all">All repositories</option>
          {repositories.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-muted-foreground">
            No workflow runs match your filters.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((run) => (
              <RunRow key={run.id} run={run} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
