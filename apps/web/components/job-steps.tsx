import type { Job } from '@/lib/types'
import { StatusIcon } from '@/components/status-badge'
import { formatDuration } from '@/lib/status'

export function JobSteps({ job }: { job: Job }) {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <StatusIcon status={job.status} className="h-4 w-4" />
          <h3 className="text-sm font-medium">{job.name}</h3>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {job.status === 'queued' ? 'queued' : formatDuration(job.durationSec)}
        </span>
      </div>
      <ul className="divide-y divide-border">
        {job.steps.map((step, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-2.5">
            <StatusIcon status={step.status} className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-sm">{step.name}</span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {step.status === 'success' ? formatDuration(step.durationSec) : '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
