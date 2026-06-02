'use client'

import { useMemo, useState, useEffect } from 'react'
import type { WorkflowRun, RunStatus } from '@/lib/runs-data'
import { mapGithubStatus } from '@/lib/runs-data'
import { RunRow } from './run-row'
import { cn } from '@/lib/utils'

const STATUS_TABS: { key: RunStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'running', label: 'Running' },
  { key: 'queued', label: 'Queued' },
  { key: 'success', label: 'Success' },
  { key: 'failed', label: 'Failed' },
]

function formatRunPayload(run: any): WorkflowRun {
  return {
    id: run.id,
    runNumber: run.github_run_id,
    repoId: run.repository_id,
    repoName: run.repo_name || run.name,
    workflowName: run.name,
    branch: run.branch,
    event: run.event,
    status: mapGithubStatus(run.status, run.conclusion),
    commit: {
      sha: run.github_run_id.toString().slice(0, 7),
      message: run.name,
      author: run.actor,
      authorInitials: run.actor ? run.actor.slice(0, 2).toUpperCase() : 'GH'
    },
    startedAt: run.started_at || new Date().toISOString(),
    durationSec: run.duration_ms ? Math.round(run.duration_ms / 1000) : 0,
    jobs: []
  }
}

export function RunsDashboard({
  initialRepo = 'all',
}: {
  initialRepo?: string
}) {
  const [status, setStatus] = useState<RunStatus | 'all'>('all')
  const [repo, setRepo] = useState<string>(initialRepo)
  const [activeRuns, setActiveRuns] = useState<WorkflowRun[]>([])
  const [dbRepos, setDbRepos] = useState<{ id: string; name: string }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    setLoading(true)

    Promise.all([
      fetch(`${baseUrl}/api/v1/runs`, { credentials: 'include' }).then((res) => {
        if (!res.ok) throw new Error('Failed to fetch runs')
        return res.json()
      }),
      fetch(`${baseUrl}/api/v1/repositories`, { credentials: 'include' }).then((res) => {
        if (!res.ok) throw new Error('Failed to fetch repositories')
        return res.json()
      })
    ])
      .then(([runsData, reposData]) => {
        if (reposData) {
          setDbRepos(reposData)
        }
        if (runsData) {
          const formatted = runsData.map(formatRunPayload)
          setActiveRuns(formatted)
        }
      })
      .catch((err) => {
        console.error('Failed to load dashboard data:', err)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    if (loading) return
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    const eventSource = new EventSource(`${baseUrl}/api/v1/runs/stream`, {
      withCredentials: true
    })

    eventSource.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data)
        if (payload.type === 'run') {
          const runUpdate = formatRunPayload(payload.data)
          setActiveRuns((currentRuns) => {
            const index = currentRuns.findIndex((r) => r.id === runUpdate.id)
            if (index !== -1) {
              const copy = [...currentRuns]
              copy[index] = runUpdate
              return copy
            } else {
              return [runUpdate, ...currentRuns]
            }
          })
        }
      } catch (err) {
        console.error('Failed to parse live runs stream event:', err)
      }
    }

    eventSource.onerror = (err) => {
      console.warn('Runs list stream disconnected. Retrying...', err)
    }

    return () => {
      eventSource.close()
    }
  }, [loading])

  const selectedRepoName = useMemo(() => {
    if (repo === 'all') return null
    return dbRepos.find((r) => r.id === repo)?.name || null
  }, [repo, dbRepos])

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

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="border-b border-zinc-900 pb-5">
          <h1 className="text-xl font-bold text-white font-sans">Workflow Runs</h1>
          <p className="text-xs text-zinc-550 mt-1 font-mono">
            Loading your repositories and runs telemetry...
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-900 pb-4">
          <div className="h-8 w-64 bg-zinc-950 border border-zinc-900 rounded animate-pulse" />
          <div className="h-8 w-40 bg-zinc-950 border border-zinc-900 rounded animate-pulse" />
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-900 bg-[#0c0c0e]/95">
          <div className="flex flex-col divide-y divide-zinc-900">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-4 lg:px-6">
                <div className="h-5 w-5 rounded-full bg-zinc-900 animate-pulse shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 bg-zinc-900 rounded animate-pulse" />
                  <div className="h-3.5 w-1/4 bg-zinc-900 rounded animate-pulse" />
                </div>
                <div className="w-24 h-4 bg-zinc-900 rounded animate-pulse hidden sm:block" />
                <div className="w-16 h-4 bg-zinc-900 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-900 pb-5">
        <h1 className="text-xl font-bold text-white font-sans">Workflow Runs</h1>
        <p className="text-xs text-zinc-550 mt-1 font-mono">
          {selectedRepoName
            ? `Showing runs for ${selectedRepoName}.`
            : 'Live feed of every workflow run across your repositories.'}
        </p>
      </div>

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
          {dbRepos.map((r) => (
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
