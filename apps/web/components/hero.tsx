'use client'

import React from 'react'

export const Hero = () => {
  return (
    <section className="relative w-full px-4 pt-16 pb-24 md:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
      {/* Beta Tag */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
        Current Version: Beta
      </div>

      {/* Main Headline */}
      <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
        See Your GitHub Actions
        <br />
        <span className="text-zinc-400">in High Definition</span>
      </h1>

      {/* Supporting Copy */}
      <p className="mt-6 max-w-2xl text-base text-zinc-400 md:text-lg leading-relaxed">
        ActionScope connects to your repositories in seconds, transforming chaotic, raw logs and webhook events into interactive dependency graphs, real-time metrics, and instant failure summaries.
      </p>

      {/* CTA Button */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <a
          href="/api/v1/auth/github/login"
          className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-mono text-sm font-bold text-black hover:bg-zinc-200 transition-all duration-200 shadow-md shadow-white/5"
        >
          <span>Connect GitHub — Free Up to 5 Repositories</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
        <span className="font-mono text-[11px] tracking-wide text-zinc-600 uppercase">
          No credit card required. Sync up to 5 repositories on the free tier.
        </span>
      </div>

      {/* Mock Observability Dashboard */}
      <div className="mt-16 w-full rounded-xl border border-zinc-800 bg-zinc-950/30 p-2 backdrop-blur-sm">
        {/* Mock Window Shell */}
        <div className="rounded-lg border border-zinc-900 bg-black overflow-hidden text-left">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950 px-4 py-3">
            {/* Window controls (gray dots) */}
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-zinc-800"></span>
              <span className="h-3 w-3 rounded-full bg-zinc-700"></span>
              <span className="h-3 w-3 rounded-full bg-zinc-600"></span>
            </div>
            {/* Window search/URL tab */}
            <div className="rounded border border-zinc-900 bg-black px-8 py-1 text-center font-mono text-xs text-zinc-500">
              actionscope.dev/dashboard
            </div>
            {/* Live Indicator (monochrome text bracket) */}
            <div className="font-mono text-xs text-zinc-400 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
              [LIVE_FEED]
            </div>
          </div>

          {/* Window Body */}
          <div className="p-4 md:p-6 space-y-6">
            {/* Metrics Row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-zinc-900 bg-zinc-950/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Success Rate
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono text-xl font-bold text-white md:text-2xl">
                    94.2%
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">[AVG]</span>
                </div>
                <div className="mt-3 h-1 w-full bg-zinc-900">
                  <div className="h-full w-[94.2%] bg-white"></div>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-900 bg-zinc-950/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Avg. Build Duration
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono text-xl font-bold text-white md:text-2xl">
                    3m 42s
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">/run</span>
                </div>
                <div className="mt-3 h-1 w-full bg-zinc-900">
                  <div className="h-full w-[60%] bg-zinc-600"></div>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-900 bg-zinc-950/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Active Runs
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono text-xl font-bold text-white md:text-2xl">
                    7
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">[QUEUED: 2]</span>
                </div>
                <div className="mt-3 h-1 w-full bg-zinc-900">
                  <div className="h-full w-[45%] bg-white"></div>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-900 bg-zinc-950/50 p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Connected Repos
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono text-xl font-bold text-white md:text-2xl">
                    5 <span className="text-zinc-600">/ 5</span>
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">[MAX]</span>
                </div>
                <div className="mt-3 h-1 w-full bg-zinc-900">
                  <div className="h-full w-full bg-white"></div>
                </div>
              </div>
            </div>

            {/* Split Panel (Graph + Progress Log) */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Panel: Workflow Graph (span-5) */}
              <div className="lg:col-span-5 rounded-lg border border-zinc-900 bg-zinc-950/50 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Workflow Graph // build-deploy.yml
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    DAG_VIEW
                  </span>
                </div>

                {/* Simulated Graph */}
                <div className="relative flex flex-col items-center justify-center py-6 gap-6 font-mono text-[11px]">
                  {/* Step 1: Checkout */}
                  <div className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
                    <span>1. checkout</span>
                    <span className="text-zinc-500">[DONE]</span>
                  </div>

                  {/* SVG Connector 1 */}
                  <svg width="2" height="16" className="text-zinc-800">
                    <line x1="0" y1="0" x2="0" y2="16" stroke="currentColor" strokeWidth="2" />
                  </svg>

                  {/* Parallel Container */}
                  <div className="flex items-center gap-4 w-full justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
                        <span>2a. setup-node</span>
                        <span className="text-zinc-500">[DONE]</span>
                      </div>
                      <svg width="2" height="16" className="text-zinc-800">
                        <line x1="0" y1="0" x2="0" y2="16" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <div className="flex items-center gap-2 rounded border border-white bg-white px-3 py-1.5 text-black font-bold">
                        <span>3a. lint-and-test</span>
                        <span className="text-black/70">[RUNNING]</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                      <div className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
                        <span>2b. cache-setup</span>
                        <span className="text-zinc-500">[DONE]</span>
                      </div>
                      <svg width="2" height="16" className="text-zinc-800">
                        <line x1="0" y1="0" x2="0" y2="16" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      <div className="flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900/20 px-3 py-1.5 text-zinc-600">
                        <span>3b. docker-build</span>
                        <span className="text-zinc-700">[QUEUED]</span>
                      </div>
                    </div>
                  </div>

                  {/* SVG Connector 2 */}
                  <svg width="100" height="20" className="text-zinc-800">
                    <path d="M10 0 v10 h80 v10" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>

                  {/* Final Step */}
                  <div className="flex items-center gap-2 rounded border border-zinc-900 bg-zinc-950/20 px-3 py-1.5 text-zinc-700">
                    <span>4. deploy-to-prod</span>
                    <span>[PENDING]</span>
                  </div>
                </div>
              </div>

              {/* Right Panel: Live Logs Feed (span-7) */}
              <div className="lg:col-span-7 rounded-lg border border-zinc-900 bg-zinc-950/50 p-4">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Live Progress Log
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    PID_28148
                  </span>
                </div>

                {/* Steps List */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between rounded border border-zinc-900 bg-zinc-950 px-3 py-2 text-zinc-300">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-600">01</span>
                      <span className="font-bold">git checkout // main</span>
                    </div>
                    <span className="text-zinc-500 font-semibold">[DONE]</span>
                  </div>

                  <div className="flex items-center justify-between rounded border border-zinc-900 bg-zinc-950 px-3 py-2 text-zinc-300">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-600">02</span>
                      <span className="font-bold">cache load // node_modules</span>
                    </div>
                    <span className="text-zinc-500 font-semibold">[DONE]</span>
                  </div>

                  <div className="flex items-center justify-between rounded border border-zinc-900 bg-zinc-950 px-3 py-2 text-zinc-300">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-600">03</span>
                      <span className="font-bold">pnpm run lint</span>
                    </div>
                    <span className="text-zinc-500 font-semibold">[DONE]</span>
                  </div>

                  <div className="flex flex-col gap-2 rounded border border-zinc-800 bg-zinc-900 px-3 py-3 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-500">04</span>
                        <span className="font-bold">pnpm run test</span>
                      </div>
                      <span className="font-semibold animate-pulse">[RUNNING]</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 mt-1 rounded overflow-hidden">
                      <div className="bg-white h-full w-[70%] animate-pulse"></div>
                    </div>
                    <span className="text-[10px] text-zinc-500 mt-1">
                      Executing 42 test suites... 18/42 passed.
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded border border-zinc-950/40 bg-zinc-950/20 px-3 py-2 text-zinc-700">
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-800">05</span>
                      <span>upload build assets</span>
                    </div>
                    <span>[QUEUED]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
