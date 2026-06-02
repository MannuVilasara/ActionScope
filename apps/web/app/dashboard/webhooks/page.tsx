'use client'

import React, { useState } from 'react'
import { toast } from 'sonner'

const MOCK_WEBHOOKS = [
  {
    id: 'wh-1',
    event: 'workflow_job.completed',
    status: 200,
    timestamp: '2026-06-02T19:42:01Z',
    repo: 'ikeshav26/ActionScope',
    payload: {
      action: 'completed',
      workflow_job: {
        id: 104523,
        name: 'build-and-test',
        status: 'completed',
        conclusion: 'success',
        started_at: '2026-06-02T19:40:30Z',
        completed_at: '2026-06-02T19:42:00Z'
      },
      repository: {
        name: 'ActionScope',
        full_name: 'ikeshav26/ActionScope'
      },
      sender: {
        login: 'ikeshav26'
      }
    }
  },
  {
    id: 'wh-2',
    event: 'workflow_run.requested',
    status: 200,
    timestamp: '2026-06-02T19:40:28Z',
    repo: 'ikeshav26/ActionScope',
    payload: {
      action: 'requested',
      workflow_run: {
        id: 9942031,
        name: 'CI pipeline run',
        status: 'queued',
        head_branch: 'main',
        head_sha: 'e8a51bcd70589a19c8f25ea846d03d3f9b2cf402'
      },
      repository: {
        name: 'ActionScope',
        full_name: 'ikeshav26/ActionScope'
      }
    }
  },
  {
    id: 'wh-3',
    event: 'push',
    status: 200,
    timestamp: '2026-06-02T19:40:15Z',
    repo: 'ikeshav26/ActionScope',
    payload: {
      ref: 'refs/heads/main',
      before: 'a29b48c6a28d578491c1b184f479d2b861ff9341',
      after: 'e8a51bcd70589a19c8f25ea846d03d3f9b2cf402',
      commits: [
        {
          id: 'e8a51bc',
          message: 'feat: add observability telemetry log parsing routes',
          author: { name: 'Keshav' }
        }
      ]
    }
  }
]

export default function WebhooksPage() {
  const [selectedWebhook, setSelectedWebhook] = useState(MOCK_WEBHOOKS[0])
  const ingressUrl = 'https://api.actionscope.com/v1/webhooks/gh-ingress'

  const copyToClipboard = () => {
    navigator.clipboard.writeText(ingressUrl)
    toast.success('Ingress URL copied to clipboard')
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-8 bg-black bg-grid-pattern min-h-screen">
      <div className="border-b border-zinc-900 pb-6">
        <h1 className="text-xl font-bold text-white font-sans">GitHub Webhooks</h1>
        <p className="text-xs text-zinc-550 mt-1">Configure GitHub to send events to ActionScope in real-time.</p>
      </div>

      <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-4">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">INGRESS ENDPOINT</span>
          <p className="text-xs text-zinc-400 mt-1 font-sans">Copy this URL and add it to your GitHub Repository Settings under Webhooks.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            readOnly
            value={ingressUrl}
            className="flex-1 bg-black border border-zinc-900 rounded p-2.5 font-mono text-xs text-zinc-300 focus:outline-none"
          />
          <button
            onClick={copyToClipboard}
            className="bg-white hover:bg-zinc-200 text-black font-mono text-xs font-bold px-4 py-2.5 rounded-sm transition-colors cursor-pointer"
          >
            Copy URL
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-450 font-bold">Recent Deliveries</h3>
          <div className="border border-zinc-900 rounded-lg overflow-hidden bg-zinc-950/40 divide-y divide-zinc-900">
            {MOCK_WEBHOOKS.map((wh) => (
              <div
                key={wh.id}
                onClick={() => setSelectedWebhook(wh)}
                className={`p-4 cursor-pointer transition-colors flex items-center justify-between text-xs font-mono ${
                  selectedWebhook.id === wh.id ? 'bg-[#3b0764]/20 border-l-2 border-purple-500' : 'hover:bg-zinc-950'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{wh.event}</span>
                    <span className="text-[10px] text-zinc-550">{wh.repo}</span>
                  </div>
                  <span className="text-[10px] text-zinc-600">{new Date(wh.timestamp).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-450 px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-900/60 text-[10px]">
                    {wh.status} OK
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-450 font-bold">Payload Inspector</h3>
          <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-5 rounded-lg font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4 text-[10px] text-zinc-500 uppercase tracking-widest">
              <span>Event: {selectedWebhook.event}</span>
              <span>ID: {selectedWebhook.id}</span>
            </div>
            <pre className="text-[11px] text-zinc-400 max-h-[350px] overflow-y-auto">
              {JSON.stringify(selectedWebhook.payload, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
