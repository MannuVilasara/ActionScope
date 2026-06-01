'use client'

import React from 'react'

export const HowItWorks = () => {
  return (
    <section id="architecture" className="w-full px-4 py-24 md:px-8 max-w-7xl mx-auto border-t border-zinc-900 bg-black">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Technical Pipeline
        </h2>
        <h3 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          How ActionScope Works
        </h3>
      </div>

      {/* Steps Flow Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
        {/* Step 1 */}
        <div className="relative flex flex-col items-center text-center p-6 rounded-xl border border-zinc-800 bg-zinc-950/20">
          <div className="absolute -top-6 bg-black border border-zinc-800 px-4 py-1.5 font-mono text-sm font-bold text-white rounded-full">
            [01]
          </div>
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-white mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-white font-mono">GitHub Webhooks</h4>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
            Events like <code className="text-xs bg-zinc-900 border border-zinc-800 px-1 py-0.5 rounded text-white">workflow_run</code> and <code className="text-xs bg-zinc-900 border border-zinc-800 px-1 py-0.5 rounded text-white">workflow_job</code> are pushed to our API. Verified in &lt; 50ms, then queued immediately.
          </p>
        </div>

        {/* Step 2 */}
        <div className="relative flex flex-col items-center text-center p-6 rounded-xl border border-zinc-800 bg-zinc-950/20">
          <div className="absolute -top-6 bg-black border border-zinc-800 px-4 py-1.5 font-mono text-sm font-bold text-white rounded-full">
            [02]
          </div>
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-white mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
              <line x1="6" y1="6" x2="6.01" y2="6" />
              <line x1="6" y1="18" x2="6.01" y2="18" />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-white font-mono">Redis Queue &amp; Go Workers</h4>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
            Redis-backed Asynq worker queues manage ingestion bursts. Go worker micro-processes calculate run speeds, parse YAML DAG structures, and ingest logs asynchronously.
          </p>
        </div>

        {/* Step 3 */}
        <div className="relative flex flex-col items-center text-center p-6 rounded-xl border border-zinc-800 bg-zinc-950/20">
          <div className="absolute -top-6 bg-black border border-zinc-800 px-4 py-1.5 font-mono text-sm font-bold text-white rounded-full">
            [03]
          </div>
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-white mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M21 12H3" />
              <path d="M12 3v18" />
            </svg>
          </div>
          <h4 className="text-lg font-bold text-white font-mono">ActionScope Dashboard</h4>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
            Structured database records and live log object locations are combined onto a beautiful real-time dashboard with precomputed metric snapshots and graph visualizations.
          </p>
        </div>
      </div>
    </section>
  )
}
