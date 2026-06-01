import { workflowRuns, getRepository } from '@/lib/mock-data'
import { PageHeader } from '@/components/page-header'
import { RunsDashboard } from '@/components/runs-dashboard'

export default async function RunsPage({
  searchParams,
}: {
  searchParams: Promise<{ repo?: string }>
}) {
  const { repo } = await searchParams
  const repoName = repo ? getRepository(repo)?.name : undefined

  return (
    <div>
      <PageHeader
        title="Workflow Runs"
        description={
          repoName
            ? `Showing runs for ${repoName}.`
            : 'Live feed of every workflow run across your repositories.'
        }
      />
      <div className="px-4 py-6 lg:px-6">
        <RunsDashboard runs={workflowRuns} initialRepo={repo ?? 'all'} />
      </div>
    </div>
  )
}
