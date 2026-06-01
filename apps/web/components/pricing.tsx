'use client'

import React from 'react'

export const Pricing = () => {
  return (
    <section id="pricing" className="w-full px-4 py-24 md:px-8 max-w-7xl mx-auto border-t border-zinc-900 bg-black">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Flexible Plans
        </h2>
        <h3 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          Start Free. Scale When Ready.
        </h3>
        <p className="mt-4 text-sm text-zinc-400 font-mono">
          Authorize up to 5 repositories for free. No credit card required.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="rounded-xl border border-zinc-850 bg-zinc-950/40 p-8 flex flex-col justify-between hover:border-zinc-700 transition-colors duration-200">
          <div>
            <div className="flex items-center justify-between">
              <h4 className="font-mono text-sm uppercase tracking-wider text-zinc-400">
                Free Tier
              </h4>
              <span className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] uppercase text-zinc-500">
                Standard
              </span>
            </div>
            <div className="mt-6 flex items-baseline">
              <span className="font-mono text-5xl font-extrabold text-white">$0</span>
              <span className="ml-2 font-mono text-xs text-zinc-500">/ forever</span>
            </div>
            <p className="mt-4 text-xs text-zinc-400">
              Perfect for personal projects, portfolios, and small repositories.
            </p>

            <ul className="mt-8 space-y-4 font-mono text-xs text-zinc-300">
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Up to 5 connected repositories</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>7-day log retention</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Basic analytics &amp; health dashboard</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Single-user access</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href="/api/v1/auth/github/login"
              className="block w-full rounded-full border border-zinc-800 bg-zinc-950 py-3 text-center font-mono text-xs font-bold text-zinc-300 hover:border-zinc-500 hover:bg-white hover:text-black transition-all duration-200"
            >
              Get Started Free
            </a>
          </div>
        </div>

        {/* Pro Plan */}
        <div className="rounded-xl border border-white bg-zinc-950/60 p-8 flex flex-col justify-between relative shadow-lg shadow-white/5">
          <div className="absolute -top-3.5 right-6 rounded-full border border-white bg-white px-3.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-black">
            Popular
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h4 className="font-mono text-sm uppercase tracking-wider text-white font-bold">
                Pro Tier
              </h4>
              <span className="rounded border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] uppercase text-zinc-400">
                Team
              </span>
            </div>
            <div className="mt-6 flex items-baseline">
              <span className="font-mono text-5xl font-extrabold text-white">$19</span>
              <span className="ml-2 font-mono text-xs text-zinc-400">/ month</span>
            </div>
            <p className="mt-4 text-xs text-zinc-400">
              For teams and organizations scaling their continuous integration.
            </p>

            <ul className="mt-8 space-y-4 font-mono text-xs text-zinc-300">
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="font-bold">Unlimited repositories sync</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>90-day extended log retention</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Team collaboration &amp; shared dashboards</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>AI-Powered Failure Summaries &amp; optimization</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-white"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Priority webhooks processing queue</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href="/api/v1/auth/github/login"
              className="block w-full rounded-full bg-white py-3 text-center font-mono text-xs font-bold text-black hover:bg-zinc-200 transition-all duration-200"
            >
              Upgrade to Pro
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
