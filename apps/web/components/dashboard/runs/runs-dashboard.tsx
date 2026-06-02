'use client'

import { useMemo, useState, useEffect } from 'react'
import type { WorkflowRun, RunStatus } from '@/lib/runs-data'
import { RunRow } from './run-row'
import { repositories } from '@/lib/runs-data'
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
  const [activeRuns, setActiveRuns] = useState<WorkflowRun[]>(runs)

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    fetch(`${baseUrl}/api/v1/runs`, { credentials: 'include' })
      .then((res) => {
        if (res.ok) return res.json()
        throw new Error('Failed to fetch runs')
      })
      .then((data) => {
        if (data && data.length > 0) {
          const formatted: WorkflowRun[] = data.map((run: any) => ({
            id: run.id,
            runNumber: run.github_run_id,
            repoId: run.repository_id,
            repoName: run.name,
            workflowName: run.name,
            branch: run.branch,
            event: run.event,
            status: run.status as RunStatus,
            commit: {
              sha: run.github_run_id.toString().slice(0, 7),
              message: run.name,
              author: run.actor,
              authorInitials: run.actor ? run.actor.slice(0, 2).toUpperCase() : 'GH'
            },
            startedAt: run.started_at || new Date().toISOString(),
            durationSec: run.duration_ms ? Math.round(run.duration_ms / 1000) : 0,
            jobs: []
          }))
          setActiveRuns(formatted)
        }
      })
      .catch((err) => console.warn('Live runs list fetch failed, using fallback:', err))
  }, [])

  const counts = useMemo(() => {
    const base = activeRuns.filter((r) => repo === 'all' || r.repoId === repo)
    return {
      all: base.length,
      running: base.filter((r) => r.status === 'running').length,
      queued: base.filter((r) => r.status === 'queued').length,
      success: base.filter((r) => r.status === 'success').length,
      failed: base.filter((r) => r.status === 'failed').length,
    } as Record<string, number>
  }, [activeRuns, repo])

  const filtered = useMemo(
    () =>
      activeRuns.filter(
        (r) =>
          (repo === 'all' || r.repoId === repo) && (status === 'all' || r.status === status),
      ),
    [activeRuns, repo, status],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-900 pb-4">
        <div className="flex flex-wrap items-center gap-1 rounded border border-zinc-900 bg-zinc-950 p-1">
          {STATUS_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setStatus(t.key)}
              className={cn(
                'flex items-center gap-1.5 rounded px-3 py-1 text-xs font-mono transition-colors cursor-pointer',
                status === t.key
                  ? 'bg-[#3b0764] text-white font-semibold'
                  : 'text-zinc-500 hover:text-zinc-300',
              )}
            >
              {t.label}
              <span className={cn(
                'rounded px-1.5 py-0.5 text-[9px] font-bold tabular-nums',
                status === t.key ? 'bg-purple-950 text-purple-200' : 'bg-zinc-900 text-zinc-600'
              )}>
                {counts[t.key] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <select
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
          className="h-8 rounded border border-zinc-900 bg-black px-3 font-sans text-xs text-zinc-300 outline-none focus:border-zinc-700 cursor-pointer"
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

      <div className="overflow-hidden rounded-lg border border-zinc-900 bg-[#0c0c0e]/95">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-xs font-mono text-zinc-550">
            No active runs matched selection filter rules.
          </div>
        ) : (
          <div className="flex flex-col">
            {filtered.map((run) => (
              <RunRow key={run.id} run={run} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
