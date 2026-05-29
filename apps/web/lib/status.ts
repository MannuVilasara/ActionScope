import type { RunStatus, TriggerEvent } from './types'

export interface StatusConfig {
  label: string
  /** tailwind text color class */
  text: string
  /** tailwind bg color class for solid dot/fill */
  dot: string
  /** subtle background for badges */
  badgeBg: string
  badgeText: string
  pulse: boolean
}

export const STATUS_CONFIG: Record<RunStatus, StatusConfig> = {
  success: {
    label: 'Success',
    text: 'text-success',
    dot: 'bg-success',
    badgeBg: 'bg-success/10',
    badgeText: 'text-success',
    pulse: false,
  },
  failed: {
    label: 'Failed',
    text: 'text-destructive',
    dot: 'bg-destructive',
    badgeBg: 'bg-destructive/10',
    badgeText: 'text-destructive',
    pulse: false,
  },
  running: {
    label: 'Running',
    text: 'text-running',
    dot: 'bg-running',
    badgeBg: 'bg-running/10',
    badgeText: 'text-running',
    pulse: true,
  },
  queued: {
    label: 'Queued',
    text: 'text-warning',
    dot: 'bg-warning',
    badgeBg: 'bg-warning/10',
    badgeText: 'text-warning',
    pulse: true,
  },
  cancelled: {
    label: 'Cancelled',
    text: 'text-muted-foreground',
    dot: 'bg-neutral-status',
    badgeBg: 'bg-muted',
    badgeText: 'text-muted-foreground',
    pulse: false,
  },
}

export const EVENT_LABEL: Record<TriggerEvent, string> = {
  push: 'Push',
  pull_request: 'Pull Request',
  schedule: 'Scheduled',
  manual: 'Manual',
}

export function formatDuration(totalSec: number) {
  if (totalSec <= 0) return '—'
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}

export function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const sec = Math.round(diff / 1000)
  if (sec < 60) return `${sec}s ago`
  const min = Math.round(sec / 60)
  if (min < 60) return `${min}m ago`
  const hr = Math.round(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.round(hr / 24)
  return `${day}d ago`
}
