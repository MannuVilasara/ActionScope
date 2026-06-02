import { RunDetail } from '@/components/dashboard/runs/run-detail'

export default async function RunPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col bg-black bg-grid-pattern min-h-screen">
      <RunDetail runId={id} />
    </div>
  )
}
