import { notFound } from 'next/navigation'
import { getRun, workflowRuns } from '@/lib/runs-data'
import { RunDetail } from '@/components/dashboard/runs/run-detail'

export function generateStaticParams() {
  return workflowRuns.map((r) => ({ id: r.id }))
}

export default async function RunPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const run = getRun(id)
  if (!run) notFound()
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col bg-black bg-grid-pattern min-h-screen">
      <RunDetail run={run} />
    </div>
  )
}
