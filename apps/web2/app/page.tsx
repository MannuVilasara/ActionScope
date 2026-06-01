import { repositories, workflowRuns } from '@/lib/mock-data'
import { PageHeader } from '@/components/page-header'
import { RepositoryGrid } from '@/components/repository-grid'
import { Activity, CheckCircle2, GitBranch, FolderGit2 } from 'lucide-react'

function summary() {
  const running = workflowRuns.filter((r) => r.status === 'running' || r.status === 'queued').length
  const avgSuccess = Math.round(
    repositories.reduce((a, r) => a + r.successRate, 0) / repositories.length,
  )
  const workflows = repositories.reduce((a, r) => a + r.workflowCount, 0)
  return [
    { label: 'Repositories', value: repositories.length, icon: FolderGit2 },
    { label: 'Workflows', value: workflows, icon: GitBranch },
    { label: 'Active runs', value: running, icon: Activity },
    { label: 'Avg success rate', value: `${avgSuccess}%`, icon: CheckCircle2 },
  ]
}

export default function Page() {
  const stats = summary()
  return (
    <div>
      <PageHeader
        title="Repositories"
        description="All repositories connected to Forge CI across your organization."
      />
      <div className="px-4 py-6 lg:px-6">
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div key={s.label} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Icon className="h-4 w-4" />
                  <span className="text-xs">{s.label}</span>
                </div>
                <p className="mt-2 text-2xl font-semibold tabular-nums">{s.value}</p>
              </div>
            )
          })}
        </div>

        <RepositoryGrid repos={repositories} />
      </div>
    </div>
  )
}
