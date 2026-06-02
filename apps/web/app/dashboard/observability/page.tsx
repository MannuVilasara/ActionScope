'use client'

import React, { useState, useEffect, useRef } from 'react'

const MOCK_LOGS = [
  { level: 'INFO', service: 'CI-RUNNER', message: 'Spinning up virtual environment image: ubuntu-latest...' },
  { level: 'INFO', service: 'CI-RUNNER', message: 'Synchronizing pipeline runner v3.4.1...' },
  { level: 'INFO', service: 'GIT-SYNC', message: 'Cloning repository ikeshav26/ActionScope into workspace /github/workspace' },
  { level: 'INFO', service: 'GIT-SYNC', message: 'Checking out branch refs/heads/main at commit e8a51bc...' },
  { level: 'INFO', service: 'SETUP-GO', message: 'Downloading Go SDK version 1.22.4...' },
  { level: 'INFO', service: 'SETUP-GO', message: 'Extracting Go binaries to /usr/local/go...' },
  { level: 'INFO', service: 'DEPS-INSTALL', message: 'Running: pnpm install --frozen-lockfile' },
  { level: 'INFO', service: 'DEPS-INSTALL', message: 'Lockfile verified. Downloading 412 packages...' },
  { level: 'SUCCESS', service: 'DEPS-INSTALL', message: 'Packages successfully resolved in 14.82 seconds.' },
  { level: 'INFO', service: 'API-TESTS', message: 'Executing suite: go test ./internal/handlers/...' },
  { level: 'SUCCESS', service: 'API-TESTS', message: 'PASS: TestListRepositories (0.42s)' },
  { level: 'SUCCESS', service: 'API-TESTS', message: 'PASS: TestSyncRepositories (1.12s)' },
  { level: 'INFO', service: 'WEB-BUILD', message: 'Executing: next build' },
  { level: 'INFO', service: 'WEB-BUILD', message: 'Creating an optimized production build...' },
  { level: 'INFO', service: 'WEB-BUILD', message: 'Successfully compiled 45 client/server pages.' },
  { level: 'SUCCESS', service: 'CI-RUNNER', message: 'Workflow completed successfully. Pipeline duration: 1m 32s' }
]

export default function ObservabilityPage() {
  const [logs, setLogs] = useState<string[]>([])
  const [activeStep, setActiveStep] = useState(0)
  const [autoScroll, setAutoScroll] = useState(true)
  const logsEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setLogs([`[SYSTEM] [${new Date().toLocaleTimeString()}] Live Telemetry Engine Connected.`])

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % MOCK_LOGS.length
        const logItem = MOCK_LOGS[prev]
        const timestamp = new Date().toLocaleTimeString()
        setLogs((current) => [
          ...current,
          `[${timestamp}] [${logItem.level}] [${logItem.service}] ${logItem.message}`
        ].slice(-100))
        return next
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (autoScroll && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [logs, autoScroll])

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-8 bg-black bg-grid-pattern min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white font-sans">Observability Telemetry</h1>
          <p className="text-xs text-zinc-550 mt-1">Real-time workflow execution logs and infrastructure analytics.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-550"></span>
          </span>
          <span className="font-mono text-xs text-zinc-450 uppercase">STREAMING_LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-5 rounded-lg flex flex-col justify-between">
          <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">AVG RUN TIME</span>
          <h2 className="text-2xl font-black text-white mt-2 font-mono">1m 24s</h2>
          <span className="text-[10px] text-zinc-600 mt-2 font-sans">Calculated across last 50 runs</span>
        </div>
        <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-5 rounded-lg flex flex-col justify-between">
          <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">SUCCESS RATE</span>
          <h2 className="text-2xl font-black text-white mt-2 font-mono">98.42%</h2>
          <span className="text-[10px] text-zinc-600 mt-2 font-sans">1 failure in the past 24 hours</span>
        </div>
        <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-5 rounded-lg flex flex-col justify-between">
          <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">RUNS PROCESSED</span>
          <h2 className="text-2xl font-black text-white mt-2 font-mono">14,204</h2>
          <span className="text-[10px] text-zinc-600 mt-2 font-sans">Sync interval: Webhook instant</span>
        </div>
      </div>

      <div className="flex-1 border border-zinc-900 bg-[#070709] rounded-lg overflow-hidden flex flex-col min-h-[400px]">
        <div className="bg-[#0c0c0e] border-b border-zinc-900 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-800"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-850"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>
            </div>
            <span className="font-mono text-xs text-zinc-450 ml-3">github-actions-telemetry.log</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLogs([`[SYSTEM] [${new Date().toLocaleTimeString()}] Logs cleared by user.`])}
              className="text-[10px] font-mono text-zinc-500 hover:text-white transition-colors"
            >
              Clear Terminal
            </button>
            <label className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 cursor-pointer">
              <input
                type="checkbox"
                checked={autoScroll}
                onChange={(e) => setAutoScroll(e.target.checked)}
                className="accent-purple-600 rounded bg-zinc-950 border-zinc-900"
              />
              Auto-Scroll
            </label>
          </div>
        </div>

        <div className="flex-1 p-4 font-mono text-xs text-zinc-350 overflow-y-auto space-y-1.5 bg-black/60 scrollbar-thin scrollbar-thumb-zinc-900">
          {logs.map((log, index) => {
            const isSystem = log.includes('[SYSTEM]')
            const isError = log.includes('[ERROR]')
            const isSuccess = log.includes('[SUCCESS]')
            let textColor = 'text-zinc-300'
            if (isSystem) textColor = 'text-purple-400 font-bold'
            else if (isError) textColor = 'text-rose-500'
            else if (isSuccess) textColor = 'text-emerald-450'

            return (
              <div key={index} className={`leading-relaxed break-all ${textColor}`}>
                {log}
              </div>
            )
          })}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  )
}
