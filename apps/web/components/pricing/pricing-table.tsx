'use client'

import React from 'react'
import { Check, Info } from 'lucide-react'

export const PricingTable = () => {
  const specs = [
    {
      category: 'Telemetry Limits',
      rows: [
        { name: 'Active Repositories', free: '5', pro: '15', team: 'Unlimited', enterprise: 'Unlimited' },
        { name: 'Workflow Runs / Month', free: '100', pro: '1,000', team: '5,000', enterprise: 'Unlimited' },
        { name: 'Log Retention Period', free: '7 Days', pro: '14 Days', team: '30 Days', enterprise: 'Custom' },
      ],
    },
    {
      category: 'Pipeline Diagnostics',
      rows: [
        { name: 'DAG Flow Graphs', free: true, pro: true, team: true, enterprise: true },
        { name: 'Live Console Streaming', free: true, pro: true, team: true, enterprise: true },
        { name: 'CPU & Memory Profiling', free: false, pro: true, team: true, enterprise: true },
        { name: 'Flaky Test Detection', free: false, pro: 'Basic', team: 'Advanced', enterprise: 'Custom' },
      ],
    },
    {
      category: 'Integrations & Access',
      rows: [
        { name: 'Slack & Discord Webhooks', free: false, pro: false, team: true, enterprise: true },
        { name: 'Team Collaboration Hub', free: false, pro: false, team: true, enterprise: true },
        { name: 'Personal Access Tokens', free: true, pro: true, team: true, enterprise: true },
      ],
    },
    {
      category: 'Security & SLA',
      rows: [
        { name: 'SAML SSO & Custom Auth', free: false, pro: false, team: false, enterprise: true },
        { name: 'Customer Support Tier', free: 'Community', pro: 'Email', team: 'Priority', enterprise: '24/7 Dedicated' },
        { name: 'Uptime SLA Commitment', free: '—', pro: '—', team: '99.9%', enterprise: '99.99%' },
      ],
    },
  ]

  const renderValue = (val: string | boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <Check className="h-4 w-4 text-emerald-400 mx-auto" strokeWidth={3} />
      ) : (
        <span className="text-zinc-700">—</span>
      )
    }
    return <span className="text-xs text-zinc-300 font-medium">{val}</span>
  }

  return (
    <section className="w-full bg-black py-16 border-b border-zinc-900/60 font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">

        {/* Title */}
        <div className="space-y-3 mb-12 text-left">
          <div className="flex items-center gap-2 text-zinc-400">
            <Info className="h-4 w-4" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
              PLAN MATRIX
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
            Detailed Feature Comparison
          </h2>
        </div>

        {/* Separated Grid-Based Tables */}
        <div className="space-y-12">
          {specs.map((group, gidx) => (
            <div key={gidx} className="space-y-3">
              {/* Category Subheader */}
              <h3 className="font-mono text-[10px] font-bold text-purple-400 uppercase tracking-widest pl-2">
                {group.category}
              </h3>

              {/* Responsive Grid Container */}
              <div className="overflow-x-auto select-none">
                <div className="border border-zinc-900 rounded-lg bg-[#050505] min-w-[700px] overflow-hidden">

                  {/* Grid Header Row */}
                  <div className="grid grid-cols-12 items-center gap-2 py-3 px-6 bg-zinc-950/60 border-b border-zinc-900 font-mono text-[9px] text-zinc-500 uppercase tracking-wider">
                    <div className="col-span-4 font-bold">Capabilities</div>
                    <div className="col-span-2 text-center font-bold">Free</div>
                    <div className="col-span-2 text-center font-bold">Pro</div>
                    <div className="col-span-2 text-center font-bold">Team</div>
                    <div className="col-span-2 text-center font-bold">Enterprise</div>
                  </div>

                  {/* Grid Data Rows */}
                  <div className="divide-y divide-zinc-900">
                    {group.rows.map((row, idx) => (
                      <div key={idx} className="grid grid-cols-12 items-center gap-2 py-4 px-6 hover:bg-zinc-950/10 transition-colors">
                        <div className="col-span-4 text-xs text-zinc-200 font-sans font-medium">
                          {row.name}
                        </div>
                        <div className="col-span-2 text-center">
                          {renderValue(row.free)}
                        </div>
                        <div className="col-span-2 text-center">
                          {renderValue(row.pro)}
                        </div>
                        <div className="col-span-2 text-center">
                          {renderValue(row.team)}
                        </div>
                        <div className="col-span-2 text-center">
                          {renderValue(row.enterprise)}
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
