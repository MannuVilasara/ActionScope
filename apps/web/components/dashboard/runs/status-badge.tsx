import { CheckCircle2, XCircle, Loader2, Clock, MinusCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { STATUS_CONFIG } from '@/lib/runs-data'
import type { RunStatus } from '@/lib/runs-data'

const ICONS: Record<RunStatus, typeof CheckCircle2> = {
  success: CheckCircle2,
  failed: XCircle,
  running: Loader2,
  queued: Clock,
  cancelled: MinusCircle,
}

export function StatusIcon({
  status,
  className,
}: {
  status: RunStatus
  className?: string
}) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['queued']
  const Icon = ICONS[status] || ICONS['queued']
  return (
    <Icon
      className={cn(cfg.text, status === 'running' && 'animate-spin', className)}
      aria-hidden="true"
    />
  )
}

export function StatusDot({ status, className }: { status: RunStatus; className?: string }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['queued']
  return (
    <span className={cn('relative flex h-2.5 w-2.5', className)} aria-hidden="true">
      {cfg.pulse && (
        <span
          className={cn('absolute inline-flex h-full w-full rounded-full opacity-60', cfg.dot, 'animate-ping')}
        />
      )}
      <span className={cn('relative inline-flex h-2.5 w-2.5 rounded-full', cfg.dot)} />
    </span>
  )
}

export function StatusBadge({ status, className }: { status: RunStatus; className?: string }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['queued']
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
        cfg.badgeBg,
        cfg.badgeText,
        className,
      )}
    >
      <StatusIcon status={status} className="h-3.5 w-3.5" />
      {cfg.label}
    </span>
  )
}
