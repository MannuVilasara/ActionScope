'use client'

import React, { useState } from 'react'
import { useUserStore } from '../../../store/useUserStore'
import { toast } from 'sonner'

export default function BillingPage() {
  const { user, setUser } = useUserStore()
  const [selectedPlan, setSelectedPlan] = useState(user?.plan || 'free')

  const handleUpgrade = (plan: string) => {
    if (plan === 'free') {
      setUser({ ...user, plan: 'free' })
      setSelectedPlan('free')
      toast.success('Downgraded to Free Plan')
    } else {
      setUser({ ...user, plan: 'pro' })
      setSelectedPlan('pro')
      toast.success('Successfully upgraded to Pro Plan!')
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-8 bg-black bg-grid-pattern min-h-screen">
      <div className="border-b border-zinc-900 pb-6">
        <h1 className="text-xl font-bold text-white font-sans">Billing & Usage</h1>
        <p className="text-xs text-zinc-550 mt-1">Manage workspace limits, plan subscription and usage parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-450 font-bold">Usage Metrics</h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-mono text-xs mb-1.5 text-zinc-400">
                <span>Repositories Observed</span>
                <span>2 / 5 Linked</span>
              </div>
              <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: '40%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs mb-1.5 text-zinc-400">
                <span>Monthly Log Ingest</span>
                <span>124.8 MB / 500 MB</span>
              </div>
              <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs mb-1.5 text-zinc-400">
                <span>Retention Span</span>
                <span>30 Days (Standard)</span>
              </div>
              <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-6">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">CURRENT TIER</span>
            <h2 className="text-xl font-bold text-white uppercase mt-1 font-mono">
              {selectedPlan === 'pro' ? 'Pro Developer' : 'Free Standard'}
            </h2>
          </div>

          <div className="space-y-3 font-sans text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-purple-500">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{selectedPlan === 'pro' ? 'Unlimited' : 'Up to 5'} Github repositories</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-purple-500">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{selectedPlan === 'pro' ? '50 GB' : '500 MB'} monthly logs limit</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-purple-500">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{selectedPlan === 'pro' ? '1 year' : '30 days'} retention timeline</span>
            </div>
          </div>

          <div className="pt-2">
            {selectedPlan === 'pro' ? (
              <button
                onClick={() => handleUpgrade('free')}
                className="w-full border border-zinc-800 hover:border-white text-zinc-400 hover:text-white font-mono text-xs font-bold py-2.5 rounded-sm transition-all cursor-pointer"
              >
                Downgrade to Free
              </button>
            ) : (
              <button
                onClick={() => handleUpgrade('pro')}
                className="w-full bg-white hover:bg-zinc-200 text-black font-mono text-xs font-bold py-2.5 rounded-sm transition-colors cursor-pointer"
              >
                Upgrade to Pro ($29/mo)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
