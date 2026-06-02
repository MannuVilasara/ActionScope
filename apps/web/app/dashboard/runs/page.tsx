import { RunsDashboard } from '@/components/dashboard/runs/runs-dashboard'

export default async function RunsPage({
  searchParams,
}: {
  searchParams: Promise<{ repo?: string }>
}) {
  const { repo } = await searchParams

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-6 bg-black bg-grid-pattern min-h-screen">
      <div className="flex-1">
        <RunsDashboard initialRepo={repo ?? 'all'} />
      </div>
    </div>
  )
}
