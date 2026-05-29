import Link from 'next/link'
import { Lock, Globe, GitBranch } from 'lucide-react'
import type { Repository } from '@/lib/types'
import { StatusDot } from '@/components/status-badge'
import { STATUS_CONFIG, relativeTime } from '@/lib/status'
import { cn } from '@/lib/utils'

const LANG_COLOR: Record<string, string> = {
  TypeScript: 'bg-[oklch(0.62_0.19_256)]',
  Go: 'bg-[oklch(0.7_0.16_230)]',
  Python: 'bg-[oklch(0.78_0.16_75)]',
  HCL: 'bg-[oklch(0.7_0.13_300)]',
}

export function RepositoryCard({ repo }: { repo: Repository }) {
  const cfg = STATUS_CONFIG[repo.lastRunStatus]
  return (
    <Link
      href={`/runs?repo=${repo.id}`}
      className="group flex flex-col gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-ring/60"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-medium group-hover:text-primary">{repo.name}</h3>
            {repo.private ? (
              <Lock className="h-3.5 w-3.5 text-muted-foreground" />
            ) : (
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            )}
          </div>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">{repo.owner}</p>
        </div>
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <StatusDot status={repo.lastRunStatus} />
          <span className={cn('text-xs font-medium', cfg.text)}>{cfg.label}</span>
        </div>
      </div>

      <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {repo.description}
      </p>

      <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className={cn('h-2 w-2 rounded-full', LANG_COLOR[repo.language] ?? 'bg-muted-foreground')} />
            {repo.language}
          </span>
          <span className="flex items-center gap-1">
            <GitBranch className="h-3.5 w-3.5" />
            {repo.workflowCount} workflows
          </span>
        </div>
        <span>{relativeTime(repo.lastRunAt)}</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-success"
            style={{ width: `${repo.successRate}%` }}
          />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{repo.successRate}%</span>
      </div>
    </Link>
  )
}
