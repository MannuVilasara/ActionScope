'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { buildVolume, durationTrend, repoSuccess } from '@/lib/analytics-data'
import { formatDuration } from '@/lib/status'

const axis = {
  stroke: 'var(--muted-foreground)',
  fontSize: 11,
  tickLine: false,
  axisLine: false,
}

function ChartCard({
  title,
  subtitle,
  children,
  legend,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  legend?: React.ReactNode
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {legend}
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function TooltipBox({ active, payload, label, fmt }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="mb-1 font-medium">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="flex items-center gap-2 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.name}</span>
          <span className="ml-auto font-mono text-foreground">
            {fmt ? fmt(p.value) : p.value}
          </span>
        </p>
      ))}
    </div>
  )
}

function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: i.color }} />
          {i.label}
        </span>
      ))}
    </div>
  )
}

export function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <ChartCard
          title="Build volume"
          subtitle="Successful vs failed runs over the last 14 days"
          legend={
            <Legend
              items={[
                { label: 'Success', color: 'var(--success)' },
                { label: 'Failed', color: 'var(--destructive)' },
              ]}
            />
          }
        >
          <AreaChart data={buildVolume} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="gSuccess" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--success)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--success)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gFailed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--destructive)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--destructive)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="date" {...axis} minTickGap={24} />
            <YAxis {...axis} width={40} />
            <Tooltip content={<TooltipBox />} cursor={{ stroke: 'var(--border)' }} />
            <Area
              type="monotone"
              dataKey="success"
              stackId="1"
              stroke="var(--success)"
              fill="url(#gSuccess)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="failed"
              stackId="1"
              stroke="var(--destructive)"
              fill="url(#gFailed)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartCard>
      </div>

      <ChartCard
        title="Build duration"
        subtitle="Average and p95 run time"
        legend={
          <Legend
            items={[
              { label: 'Avg', color: 'var(--primary)' },
              { label: 'p95', color: 'var(--warning)' },
            ]}
          />
        }
      >
        <LineChart data={durationTrend} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="date" {...axis} minTickGap={24} />
          <YAxis {...axis} width={40} tickFormatter={(v) => `${Math.round(v / 60)}m`} />
          <Tooltip content={<TooltipBox fmt={(v: number) => formatDuration(v)} />} cursor={{ stroke: 'var(--border)' }} />
          <Line type="monotone" dataKey="avg" stroke="var(--primary)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="p95" stroke="var(--warning)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartCard>

      <ChartCard title="Success rate by repository" subtitle="Last 14 days">
        <BarChart
          data={repoSuccess}
          layout="vertical"
          margin={{ top: 4, right: 16, bottom: 0, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} {...axis} tickFormatter={(v) => `${v}%`} />
          <YAxis type="category" dataKey="name" {...axis} width={92} />
          <Tooltip content={<TooltipBox fmt={(v: number) => `${v}%`} />} cursor={{ fill: 'var(--accent)' }} />
          <Bar dataKey="successRate" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={14} />
        </BarChart>
      </ChartCard>
    </div>
  )
}
