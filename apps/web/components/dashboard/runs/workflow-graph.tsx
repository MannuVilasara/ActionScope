'use client'

import { useMemo } from 'react'
import type { Job } from '@/lib/runs-data'
import { StatusIcon } from './status-badge'
import { STATUS_CONFIG, formatDuration } from '@/lib/runs-data'
import { cn } from '@/lib/utils'

const NODE_W = 188
const NODE_H = 60
const COL_GAP = 60
const ROW_GAP = 18
const PAD = 12

interface Positioned {
  job: Job
  col: number
  x: number
  y: number
}

function computeDepth(jobs: Job[]): Map<string, number> {
  const byId = new Map(jobs.map((j) => [j.id, j]))
  const memo = new Map<string, number>()
  const depth = (id: string): number => {
    if (memo.has(id)) return memo.get(id)!
    const job = byId.get(id)
    if (!job || job.dependsOn.length === 0) {
      memo.set(id, 0)
      return 0
    }
    const d = 1 + Math.max(...job.dependsOn.map(depth))
    memo.set(id, d)
    return d
  }
  jobs.forEach((j) => depth(j.id))
  return memo
}

export function WorkflowGraph({
  jobs,
  selectedId,
  onSelect,
}: {
  jobs: Job[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  const { positioned, width, height, byId } = useMemo(() => {
    const depthMap = computeDepth(jobs)
    const cols: Job[][] = []
    jobs.forEach((j) => {
      const d = depthMap.get(j.id) ?? 0
      cols[d] = cols[d] ?? []
      cols[d].push(j)
    })
    const maxRows = cols.length > 0 ? Math.max(...cols.map((c) => c?.length ?? 0)) : 0
    const totalHeight = maxRows > 0 ? maxRows * NODE_H + (maxRows - 1) * ROW_GAP : 0
    const positioned: Positioned[] = []
    cols.forEach((colJobs, col) => {
      const colHeight = colJobs.length > 0 ? colJobs.length * NODE_H + (colJobs.length - 1) * ROW_GAP : 0
      const offset = (totalHeight - colHeight) / 2
      colJobs.forEach((job, row) => {
        positioned.push({
          job,
          col,
          x: PAD + col * (NODE_W + COL_GAP),
          y: PAD + offset + row * (NODE_H + ROW_GAP),
        })
      })
    })
    const byId = new Map(positioned.map((p) => [p.job.id, p]))
    const width = cols.length > 0 ? PAD * 2 + cols.length * NODE_W + (cols.length - 1) * COL_GAP : PAD * 2
    const height = PAD * 2 + totalHeight
    return { positioned, width, height, byId }
  }, [jobs])

  return (
    <div className="overflow-x-auto">
      <div className="relative" style={{ width, height, minWidth: '100%' }}>
        <svg
          className="absolute inset-0 h-full w-full"
          width={width}
          height={height}
          aria-hidden="true"
        >
          {positioned.flatMap((p) =>
            p.job.dependsOn.map((depId) => {
              const from = byId.get(depId)
              if (!from) return null
              const x1 = from.x + NODE_W
              const y1 = from.y + NODE_H / 2
              const x2 = p.x
              const y2 = p.y + NODE_H / 2
              const mx = (x1 + x2) / 2
              const active = p.job.status === 'running'
              const completed = from.job.status === 'success'
              return (
                <path
                  key={`${depId}-${p.job.id}`}
                  d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  strokeWidth={2}
                  className={cn(
                    active
                      ? 'stroke-purple-500'
                      : completed
                        ? 'stroke-emerald-500/50'
                        : 'stroke-zinc-800',
                  )}
                  strokeDasharray={active ? '5 5' : undefined}
                >
                  {active && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="20"
                      to="0"
                      dur="0.6s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
              )
            }),
          )}
        </svg>

        {positioned.map((p) => {
          const cfg = STATUS_CONFIG[p.job.status] || STATUS_CONFIG['queued']
          const selected = selectedId === p.job.id
          return (
            <button
              key={p.job.id}
              onClick={() => onSelect(p.job.id)}
              style={{ left: p.x, top: p.y, width: NODE_W, height: NODE_H }}
              className={cn(
                'absolute flex items-center gap-3 rounded-lg border bg-[#0c0c0e]/95 px-3 text-left transition-all',
                selected
                  ? 'border-purple-500 ring-2 ring-purple-950/40'
                  : 'border-zinc-900 hover:border-zinc-700',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-md',
                  cfg.badgeBg,
                )}
              >
                <StatusIcon status={p.job.status} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-white">{p.job.name}</span>
                <span className={cn('block text-xs font-mono', cfg.text)}>
                  {p.job.status === 'queued'
                    ? 'Queued'
                    : p.job.status === 'running'
                      ? 'Running…'
                      : formatDuration(p.job.durationSec)}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
