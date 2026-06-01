import { notFound } from 'next/navigation'
import { getRun, workflowRuns } from '@/lib/mock-data'
import { RunDetail } from '@/components/run-detail'

export function generateStaticParams() {
  return workflowRuns.map((r) => ({ id: r.id }))
}

export default async function RunPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const run = getRun(id)
  if (!run) notFound()
  return <RunDetail run={run} />
}
