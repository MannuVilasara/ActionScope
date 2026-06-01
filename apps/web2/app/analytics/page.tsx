import { PageHeader } from '@/components/page-header'
import { AnalyticsCharts } from '@/components/analytics-charts'
import { totals, successRate } from '@/lib/analytics-data'
import { formatDuration } from '@/lib/status'
import { Activity, XCircle, CheckCircle2, Timer } from 'lucide-react'

function KpiCard({
  label,
  value,
  delta,
  positive,
  icon: Icon,
}: {
  label: string
  value: string | number
  delta: string
  positive: boolean
  icon: typeof Activity
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
      <p className={positive ? 'mt-1 text-xs text-success' : 'mt-1 text-xs text-destructive'}>
        {delta} <span className="text-muted-foreground">vs prev. period</span>
      </p>
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Build health and performance trends across all repositories."
      />
      <div className="space-y-6 px-4 py-6 lg:px-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <KpiCard
            label="Total runs"
            value={totals.totalRuns.toLocaleString()}
            delta="+12.4%"
            positive
            icon={Activity}
          />
          <KpiCard
            label="Success rate"
            value={`${successRate}%`}
            delta="+1.8%"
            positive
            icon={CheckCircle2}
          />
          <KpiCard
            label="Failed runs"
            value={totals.failedRuns}
            delta="-6.1%"
            positive
            icon={XCircle}
          />
          <KpiCard
            label="Avg duration"
            value={formatDuration(totals.avgDuration)}
            delta="+9s"
            positive={false}
            icon={Timer}
          />
        </div>

        <AnalyticsCharts />
      </div>
    </div>
  )
}
