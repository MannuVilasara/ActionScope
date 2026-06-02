'use client'

import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

export const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  // 1. "Click, click, done." tab selector
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<'static' | 'web' | 'worker' | 'cron' | 'postgres' | 'redis'>('static')

  // 2. Language stacks tab selector
  const [activeStackTab, setActiveStackTab] = useState<'node' | 'go' | 'python' | 'rust' | 'docker'>('node')

  // Interactive SVG DAG node hover state
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  // GSAP 3D Hover Tilt Animation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    gsap.to(card, {
      rotateY: x * 0.02,
      rotateX: -y * 0.02,
      transformPerspective: 800,
      boxShadow: '0 15px 35px -10px rgba(0,0,0,0.5)',
      borderColor: 'rgba(255,255,255,0.12)',
      ease: 'power2.out',
      duration: 0.3
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      boxShadow: '0 4px 20px -5px rgba(0,0,0,0.1)',
      borderColor: 'rgba(255, 255, 255, 0.05)',
      ease: 'power2.out',
      duration: 0.5
    })
  }

  // Workflow tab content map
  const workflowData = {
    static: {
      yaml: `name: Code Quality Linter
on: [push]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install dependencies
        run: pnpm install
      - name: ESLint Check
        run: pnpm eslint . --max-warnings 0`,
      telemetry: {
        title: 'Static Checks Summary',
        status: 'PASSED',
        time: '12.8s',
        log: '✓ 124 files analyzed. 0 errors, 0 warnings.'
      }
    },
    web: {
      yaml: `name: Web Service Tests
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Go compiler
        uses: actions/setup-go@v5
      - name: Execute Unit Suite
        run: go test -v ./services/web/...`,
      telemetry: {
        title: 'Web Service Tests',
        status: 'PASSED',
        time: '34.2s',
        log: '✓ PASS: TestServerInit (0.2s)\n✓ PASS: TestAuthMiddlewares (1.4s)\n✓ PASS: TestAPIEndpoints (18.1s)'
      }
    },
    worker: {
      yaml: `name: Background Daemon Build
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Binary
        run: go build -o worker ./cmd/worker`,
      telemetry: {
        title: 'Worker Binary Output',
        status: 'PASSED',
        time: '28.1s',
        log: '✓ Daemon built successfully.\n✓ Output target size: 14.2 MB.\n✓ Ingest processes verified.'
      }
    },
    cron: {
      yaml: `name: Nightly Compliance Audit
on:
  schedule:
    - cron: '0 0 * * *'
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - name: Security scan
        run: pnpm run compliance-audit`,
      telemetry: {
        title: 'Scheduled Audit Logs',
        status: 'PASSED',
        time: '1m 15s',
        log: '✓ Dependency vulnerability check: 0 issues.\n✓ Scoped API secrets verification: OK.\n✓ Logs encryption checks: OK.'
      }
    },
    postgres: {
      yaml: `name: DB Migration Rollbacks
on: [push]
jobs:
  migrate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Schema Assertions
        run: prisma db push --force-reset`,
      telemetry: {
        title: 'DB Schema Migrate Assert',
        status: 'PASSED',
        time: '18.4s',
        log: '✓ 14 migrations checked.\n✓ Schema assertions valid.\n✓ Rollback state verified.'
      }
    },
    redis: {
      yaml: `name: Redis Integration Tests
on: [push]
jobs:
  redis-test:
    runs-on: ubuntu-latest
    steps:
      - name: Run Integration Specs
        run: go test -tags=integration ./redis/...`,
      telemetry: {
        title: 'Cache Integration Suite',
        status: 'PASSED',
        time: '22.6s',
        log: '✓ PASS: TestRedisConnectionPool (0.8s)\n✓ PASS: TestCacheEvictionLogic (2.1s)'
      }
    }
  }

  // Language stack content map
  const stackData = {
    node: {
      config: 'npm install -g @actionscope/telemetry\nactionscope init --stack node',
      out: '✓ Node.js test logs auto-parsed.\n✓ Supported tools: Vitest, Jest, Mocha.\n✓ Coverage report parsed to dashboard.'
    },
    go: {
      config: 'go install github.com/actionscope/cli@latest\nactionscope init --stack go',
      out: '✓ Go testing telemetry configured.\n✓ Supported: go test, ginkgo.\n✓ Execution stack traces captured.'
    },
    python: {
      config: 'pip install actionscope\nactionscope init --stack python',
      out: '✓ Python pytest instrumentation setup.\n✓ Supported: pytest, unittest.\n✓ Execution times isolated per fixture.'
    },
    rust: {
      config: 'cargo install actionscope-cli\nactionscope init --stack rust',
      out: '✓ Rust cargo test telemetry connected.\n✓ Supported: cargo test.\n✓ Compilation overhead isolated from test runs.'
    },
    docker: {
      config: 'docker run --rm -v $(pwd):/app actionscope/cli init',
      out: '✓ Docker build cache hits tracked.\n✓ Layer build speed logs generated.\n✓ Deployment payloads checked.'
    }
  }

  return (
    <section ref={containerRef} id="features" className="w-full bg-black py-16 md:py-24 overflow-hidden border-t border-zinc-900/80">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Render-style "Click, click, done." Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight leading-tight">
            Click, click, done.
          </h2>
          <p className="mt-3 text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto font-sans">
            Connect your repositories, and ActionScope automatically intercepts telemetry webhooks to map, monitor, and diagnose jobs.
          </p>
        </div>

        {/* Render-style 6 tab selector row */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5 max-w-4xl mx-auto mb-10">
          {(['static', 'web', 'worker', 'cron', 'postgres', 'redis'] as const).map((tab) => {
            const labels = {
              static: 'Static Checks',
              web: 'Web Service Tests',
              worker: 'Worker Logs',
              cron: 'Scheduled Crons',
              postgres: 'DB Migrations',
              redis: 'Cache Tests'
            }
            const isActive = activeWorkflowTab === tab
            return (
              <button
                key={tab}
                onClick={() => setActiveWorkflowTab(tab)}
                className={`rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-zinc-100 text-black shadow-md'
                    : 'text-zinc-400 hover:text-white border border-zinc-900 bg-zinc-950/40 hover:bg-zinc-900/30'
                }`}
              >
                {labels[tab]}
              </button>
            )
          })}
        </div>

        {/* Tab display layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-5xl mx-auto mb-28 items-stretch">
          {/* Left Side: Code Snippet (YAML) */}
          <div className="lg:col-span-6 rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 font-mono text-[10px] text-zinc-400 flex flex-col justify-between shadow-inner">
            <div>
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2 mb-3 text-[9px] text-zinc-500">
                <span>WORKFLOW CONFIGURATION</span>
                <span>github-actions.yml</span>
              </div>
              <pre className="whitespace-pre overflow-x-auto text-zinc-300 leading-relaxed max-h-[220px]">
                {workflowData[activeWorkflowTab].yaml}
              </pre>
            </div>
            <div className="border-t border-zinc-900 pt-3 mt-4 text-[9px] text-zinc-550 flex justify-between">
              <span>TRIGGERS: PUSH / PR / SCHEDULE</span>
              <span>GITHUB_API</span>
            </div>
          </div>

          {/* Right Side: ActionScope Telemetry */}
          <div className="lg:col-span-6 rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 font-mono text-[10px] text-zinc-400 flex flex-col justify-between shadow-inner">
            <div>
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2 mb-4 text-[9px] text-zinc-500">
                <span>ACTIONSCOPE METRICS</span>
                <span className="text-zinc-400 font-bold">✓ {workflowData[activeWorkflowTab].telemetry.status}</span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-zinc-550">Job Scope</span>
                  <span className="block text-xs text-white font-bold mt-0.5">
                    {workflowData[activeWorkflowTab].telemetry.title}
                  </span>
                </div>
                
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-zinc-550">Execution Time</span>
                  <span className="block text-xs text-white font-bold mt-0.5">
                    {workflowData[activeWorkflowTab].telemetry.time}
                  </span>
                </div>

                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-zinc-550">Collector Output</span>
                  <pre className="block text-zinc-300 mt-1 whitespace-pre-wrap leading-relaxed text-[9px] bg-black/40 border border-zinc-900/50 p-2.5 rounded-lg">
                    {workflowData[activeWorkflowTab].telemetry.log}
                  </pre>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-3 mt-4 text-[9px] text-zinc-555 flex justify-between">
              <span>STATUS // SYSTEM_ACTIVE</span>
              <span className="text-emerald-500">✓ INSTANT_INGEST</span>
            </div>
          </div>
        </div>

        {/* Section 2: "Wherever your stack, observe it" */}
        <div className="border-t border-zinc-900/80 pt-20 mb-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl tracking-tight leading-tight">
              Wherever your stack, observe it.
            </h3>
            <p className="mt-3 text-zinc-400 text-sm font-sans max-w-md mx-auto">
              Our telemetry wrappers compile and parse outputs across languages with zero visual clutter.
            </p>
          </div>

          {/* Stacks tabs */}
          <div className="flex justify-center gap-2 max-w-xl mx-auto mb-8 font-mono text-[9px] font-bold uppercase tracking-wider">
            {(['node', 'go', 'python', 'rust', 'docker'] as const).map((stack) => {
              const labels = {
                node: 'Node.js',
                go: 'Go Lang',
                python: 'Python',
                rust: 'Rust',
                docker: 'Docker'
              }
              const isActive = activeStackTab === stack
              return (
                <button
                  key={stack}
                  onClick={() => setActiveStackTab(stack)}
                  className={`rounded px-3.5 py-1 border transition-all duration-300 ${
                    isActive
                      ? 'border-zinc-500 bg-zinc-900 text-white'
                      : 'border-zinc-900 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-850'
                  }`}
                >
                  {labels[stack]}
                </button>
              )
            })}
          </div>

          {/* Stacks display */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-4xl mx-auto items-stretch">
            <div className="md:col-span-5 rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 font-mono text-[10px] flex flex-col justify-between shadow-inner">
              <div>
                <span className="block text-[8px] text-zinc-550 uppercase tracking-widest mb-3">Install Instructions</span>
                <pre className="text-zinc-200 bg-black/50 border border-zinc-900 p-3 rounded-lg leading-relaxed select-all">
                  {stackData[activeStackTab].config}
                </pre>
              </div>
              <span className="text-[8px] text-zinc-600 block mt-4 uppercase">telemetry configuration</span>
            </div>

            <div className="md:col-span-7 rounded-xl border border-zinc-900 bg-zinc-950/40 p-5 font-mono text-[10px] flex flex-col justify-between shadow-inner">
              <div>
                <span className="block text-[8px] text-zinc-550 uppercase tracking-widest mb-3">Telemetry Output</span>
                <pre className="text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {stackData[activeStackTab].out}
                </pre>
              </div>
              <span className="text-[8px] text-emerald-500 block mt-4 uppercase font-bold">Auto-instrumentation: Active</span>
            </div>
          </div>
        </div>

        {/* Bento grid layout with GSAP 3D Hover tilts */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* WebSocket Logs */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-7 glass-card glass-card-hover rounded-2xl p-7 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="h-6 w-6 rounded border border-zinc-900 bg-zinc-950/40 flex items-center justify-center mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
              </div>
              <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                Real-Time Streaming
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans max-w-lg">
                WebSockets push job-level progress updates and logs down to the millisecond. Watch pipelines execute in real-time with zero polling overhead.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-zinc-900/60 bg-black/45 p-3.5 font-mono text-[9px] space-y-1 text-zinc-400 select-none">
              <div>
                <span className="text-zinc-650">[WS_STREAM]</span> connected to worker.
              </div>
              <div>
                <span className="text-zinc-650">[COMPILE]</span> bundle complete in 1.4s.
              </div>
              <div className="text-zinc-300 font-semibold animate-pulse">
                <span className="text-zinc-500">[TEST   ]</span> running unit-suite... 24/42 passed
              </div>
            </div>
          </div>

          {/* SVG DAG */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-5 glass-card glass-card-hover rounded-2xl p-7 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="h-6 w-6 rounded border border-zinc-900 bg-zinc-950/40 flex items-center justify-center mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
              </div>
              <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                DAG Flow Graphs
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans">
                Visualize job dependencies and execution paths as an interactive DAG. Instantly spot bottlenecks in complex matrices.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-zinc-900/60 bg-black/45 p-3 flex items-center justify-center relative min-h-[110px] overflow-hidden">
              <svg width="100%" height="80" className="overflow-visible">
                <path d="M 30,40 H 120" fill="none" stroke={hoveredNode === 'n1' || hoveredNode === 'n2' ? '#a1a1aa' : '#18181b'} strokeWidth="1.5" />
                <path d="M 120,40 H 210" fill="none" stroke={hoveredNode === 'n2' || hoveredNode === 'n3' ? '#a1a1aa' : '#18181b'} strokeWidth="1.5" />

                <g transform="translate(30, 40)" onMouseEnter={() => setHoveredNode('n1')} onMouseLeave={() => setHoveredNode(null)} className="cursor-pointer">
                  <circle r="9" fill={hoveredNode === 'n1' ? '#ffffff' : '#0a0a0c'} stroke={hoveredNode === 'n1' ? '#d4d4d8' : '#27272a'} strokeWidth="1.5" />
                </g>
                <g transform="translate(120, 40)" onMouseEnter={() => setHoveredNode('n2')} onMouseLeave={() => setHoveredNode(null)} className="cursor-pointer">
                  <circle r="9" fill={hoveredNode === 'n2' ? '#a1a1aa' : '#0a0a0c'} stroke={hoveredNode === 'n2' ? '#d4d4d8' : '#27272a'} strokeWidth="1.5" />
                </g>
                <g transform="translate(210, 40)" onMouseEnter={() => setHoveredNode('n3')} onMouseLeave={() => setHoveredNode(null)} className="cursor-pointer">
                  <circle r="9" fill={hoveredNode === 'n3' ? '#ffffff' : '#0a0a0c'} stroke={hoveredNode === 'n3' ? '#d4d4d8' : '#27272a'} strokeWidth="1.5" />
                </g>
              </svg>
              <div className="absolute top-2 right-2 rounded bg-zinc-950/90 border border-zinc-900 px-1.5 py-0.5 font-mono text-[7px] text-zinc-550 pointer-events-none">
                {hoveredNode === 'n1' && '1. Setup (0.8s)'}
                {hoveredNode === 'n2' && '2. Tests (24.1s)'}
                {hoveredNode === 'n3' && '3. Build (3.5s)'}
                {!hoveredNode && 'Hover Nodes'}
              </div>
            </div>
          </div>

          {/* Compressed storage */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-5 glass-card glass-card-hover rounded-2xl p-7 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="h-6 w-6 rounded border border-zinc-900 bg-zinc-950/40 flex items-center justify-center mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
              </div>
              <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                Log Archival &amp; Storage
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans">
                Our log processor compresses raw output logs before storing them securely in object storage, saving 93% disk space.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-zinc-900/60 bg-black/45 p-3.5 font-mono text-[8px] text-zinc-500 space-y-2">
              <div className="flex justify-between text-zinc-300 font-bold">
                <span>Raw Log JSON:</span>
                <span>12.4 MB</span>
              </div>
              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-700 w-full"></div>
              </div>
              <div className="flex justify-between text-zinc-100 font-bold">
                <span>Compressed S3:</span>
                <span>840 KB</span>
              </div>
              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-400 w-[6.7%]"></div>
              </div>
            </div>
          </div>

          {/* Historical Metrics */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="md:col-span-7 glass-card glass-card-hover rounded-2xl p-7 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="h-6 w-6 rounded border border-zinc-900 bg-zinc-950/40 flex items-center justify-center mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-400"></span>
              </div>
              <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                Performance Analytics
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans max-w-lg">
                Observe workflow run times and success rate percentages over time. Spot anomalies and flaky test steps immediately.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-zinc-900/60 bg-black/45 p-3 flex items-center justify-center min-h-[110px] relative">
              <svg width="100%" height="70" className="overflow-visible text-zinc-800">
                <line x1="0" y1="10" x2="100%" y2="10" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-20" />
                <line x1="0" y1="35" x2="100%" y2="35" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-20" />
                <line x1="0" y1="60" x2="100%" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-20" />
                <path d="M 10,60 Q 110,40 210,50 T 410,20" fill="none" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="absolute top-2 left-2 rounded bg-zinc-950/80 px-2 py-0.5 border border-zinc-900 font-mono text-[7px] text-zinc-550 uppercase tracking-widest">
                Duration trend // -42.8%
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
