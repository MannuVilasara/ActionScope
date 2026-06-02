'use client'

import React from 'react'

export const AuthCard = () => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'

  return (
    <div className="flex-1 flex flex-col items-center justify-center max-w-sm mx-auto w-full z-10 py-10">
      <div className="w-full bg-[#0c0c0e]/95 border border-zinc-900 rounded-lg p-8 shadow-2xl relative z-10 flex flex-col items-center overflow-hidden">
        
        {/* Top Accent Gradient Border (from homepage card style) */}
        <div className="absolute top-0 right-0 left-0 h-0.5 bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700"></div>

        {/* Connected Circles Logo Icon */}
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-950 text-white">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-white"
          >
            <circle cx="7" cy="12" r="5" />
            <circle cx="17" cy="12" r="5" className="opacity-90" />
            <path d="M7 7h10v10H7z" className="opacity-95" />
          </svg>
        </div>

        {/* Text Headers */}
        <h2 className="text-base font-bold tracking-tight text-white font-sans text-center">
          Log in to ActionScope
        </h2>
        <p className="mt-2 text-xs text-zinc-450 font-sans text-center leading-relaxed">
          Sync and observe your GitHub Actions workflows in high definition.
        </p>

        {/* GitHub OAuth Button */}
        <div className="mt-6 w-full">
          <a
            href={`${baseUrl}/api/v1/auth/github/login`}
            className="flex w-full items-center justify-center gap-2.5 rounded-sm bg-white py-3.5 font-sans text-xs font-bold text-black hover:bg-zinc-200 transition-all duration-200 shadow-sm"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="shrink-0"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span>Continue with GitHub</span>
          </a>
        </div>

        {/* Monospace telemetry logs status block (Homepage / Observability theme) */}
        <div className="mt-8 w-full border-t border-zinc-900/60 pt-4 flex flex-col space-y-1.5 font-mono text-[9px] text-zinc-500">
          <div className="flex items-center justify-between">
            <span>API INGRESS</span>
            <span className="text-emerald-400 font-bold">ONLINE</span>
          </div>
          <div className="flex items-center justify-between">
            <span>OAUTH PROTOCOL</span>
            <span>TLS 1.3 SECURE</span>
          </div>
          <div className="flex items-center justify-between">
            <span>REQUIRED SCOPES</span>
            <span>READ:ORG, REPO</span>
          </div>
        </div>

      </div>
    </div>
  )
}
