'use client'

import React from 'react'

export const DashboardHeader = () => {
  return (
    <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-900 pb-8 mb-10">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-mono uppercase">
          Select a Repository
        </h1>
        <p className="mt-2 text-sm text-zinc-500 font-mono">
          Connect and sync your repositories to begin tracking runs, logs, and workflow health metrics.
        </p>
      </div>

      <div>
        <a
          href="https://github.com/apps/actionscope-local/installations/new"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 font-mono text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:bg-white hover:text-black transition-all duration-200"
        >
          <span>Configure GitHub App</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  )
}
