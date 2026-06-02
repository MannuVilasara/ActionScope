import { workflowRuns, getRepository } from '@/lib/runs-data'
import { RunsDashboard } from '@/components/dashboard/runs/runs-dashboard'

export default async function RunsPage({
  searchParams,
}: {
  searchParams: Promise<{ repo?: string }>
}) {
  const { repo } = await searchParams
  const repoName = repo ? getRepository(repo)?.name : undefined

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-6 bg-black bg-grid-pattern min-h-screen">
      <div className="border-b border-zinc-900 pb-5">
        <h1 className="text-xl font-bold text-white font-sans">Workflow Runs</h1>
        <p className="text-xs text-zinc-550 mt-1">
          {repoName
            ? `Showing runs for ${repoName}.`
            : 'Live feed of every workflow run across your repositories.'}
        </p>
      </div>

      <div className="flex-1">
        <RunsDashboard runs={workflowRuns} initialRepo={repo ?? 'all'} />
      </div>
    </div>
  )
}
