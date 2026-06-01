'use client'

import React from 'react'

export const Features = () => {
  return (
    <section id="features" className="w-full px-4 py-24 md:px-8 max-w-7xl mx-auto border-t border-zinc-900">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Platform Capabilities
        </h2>
        <h3 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          Everything You Need to Observe CI/CD
        </h3>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Real-time Live Streaming */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 flex flex-col justify-between hover:border-zinc-500 transition-colors duration-300">
          <div>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-white font-mono">
              Real-Time Live Streaming
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              WebSockets push job-level progress updates and logs down to the millisecond. Watch your pipelines execute in real-time with zero polling overhead.
            </p>
          </div>

          {/* Mini Mockup Visual */}
          <div className="mt-6 rounded border border-zinc-900 bg-black p-3 font-mono text-[10px] text-zinc-400 space-y-1">
            <div className="flex justify-between border-b border-zinc-900 pb-1 mb-2">
              <span className="text-zinc-600">[WEBSOCKET_LOG_STREAM]</span>
              <span className="text-zinc-500">CONN // OK</span>
            </div>
            <div>
              <span className="text-zinc-600">20:23:02</span> [SYS] Connected to hub.
            </div>
            <div>
              <span className="text-zinc-600">20:23:03</span> [RUN] pnpm run test:unit
            </div>
            <div>
              <span className="text-zinc-600">20:23:04</span> [LOG] 18/18 suites passed.
            </div>
          </div>
        </div>

        {/* Card 2: Interactive Workflow Graph */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 flex flex-col justify-between hover:border-zinc-500 transition-colors duration-300">
          <div>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" />
                <path d="M6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-white font-mono">
              Interactive Workflow Graph
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Visualize job dependencies and execution paths as an interactive DAG. Instantly spot bottlenecks, parallelization opportunities, and failure cascades in complex matrices.
            </p>
          </div>

          {/* Mini Mockup Visual */}
          <div className="mt-6 rounded border border-zinc-900 bg-black p-3 font-mono text-[10px] text-zinc-400 flex items-center justify-around">
            <span className="rounded border border-zinc-800 px-2 py-1">setup</span>
            <span className="text-zinc-800">-&gt;</span>
            <span className="rounded border border-white bg-white text-black font-bold px-2 py-1">
              test
            </span>
            <span className="text-zinc-800">-&gt;</span>
            <span className="rounded border border-zinc-800 px-2 py-1 text-zinc-600">
              deploy
            </span>
          </div>
        </div>

        {/* Card 3: Compressed Log Archival */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 flex flex-col justify-between hover:border-zinc-500 transition-colors duration-300">
          <div>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-white font-mono">
              Compressed Log Archival
            </h4>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Our log processor compresses and stores raw outputs securely in S3-compatible storage. Retrieve logs instantly and perform lightning-fast searches on historical runs.
            </p>
          </div>

          {/* Mini Mockup Visual */}
          <div className="mt-6 rounded border border-zinc-900 bg-black p-3 font-mono text-[10px] text-zinc-400 space-y-1.5">
            <div className="flex justify-between border-b border-zinc-900 pb-1 text-zinc-600">
              <span>STORAGE SUMMARY</span>
              <span>S3_ARCHIVE</span>
            </div>
            <div className="flex items-center justify-between text-white font-bold">
              <span>Raw Size:</span>
              <span className="font-semibold">12.4 MB</span>
            </div>
            <div className="flex items-center justify-between text-zinc-400">
              <span>Compressed Size:</span>
              <span className="font-semibold">840 KB</span>
            </div>
            <div className="w-full bg-zinc-900 h-1.5 rounded overflow-hidden">
              <div className="bg-white h-full w-[93%]"></div>
            </div>
            <div className="text-[9px] text-zinc-500 text-right uppercase tracking-wider">
              [ 93% Space Saved ]
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
