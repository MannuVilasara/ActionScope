import type { Job } from '@/lib/runs-data'
import { StatusIcon } from './status-badge'
import { formatDuration } from '@/lib/runs-data'

export function JobSteps({ job }: { job: Job }) {
  return (
    <div className="rounded-lg border border-zinc-900 bg-[#0c0c0e]/95">
      <div className="flex items-center justify-between border-b border-zinc-900 px-4 py-3">
        <div className="flex items-center gap-2">
          <StatusIcon status={job.status} className="h-4 w-4" />
          <h3 className="text-sm font-medium text-white">{job.name}</h3>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {job.status === 'queued' ? 'queued' : formatDuration(job.durationSec)}
        </span>
      </div>
      <ul className="divide-y divide-zinc-900">
        {job.steps.map((step, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-2.5">
            <StatusIcon status={step.status} className="h-4 w-4 shrink-0" />
            <span className="flex-1 text-sm text-zinc-300">{step.name}</span>
            <span className="font-mono text-xs tabular-nums text-zinc-550">
              {step.status === 'success' ? formatDuration(step.durationSec) : '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
