'use client'

import React, { useState } from 'react'
import { CheckCircle2, Clock, Cpu, BarChart3, AlertTriangle, PlayCircle } from 'lucide-react'

type Step = {
  name: string
  duration: string
  percent: number
  status: 'success' | 'warning' | 'info'
}

type Scenario = 'optimize' | 'fail' | 'normal'

export const ProductPillars = () => {
  const [activeScenario, setActiveScenario] = useState<Scenario>('normal')

  const scenarios: Record<Scenario, { title: string; desc: string; steps: Step[]; cpu: string; mem: string }> = {
    normal: {
      title: 'Standard Pipeline Run',
      desc: 'All steps succeed, but caching is disabled. Notice the NPM Install step taking a massive chunk of time.',
      steps: [
        { name: 'actions/checkout@v4', duration: '2.4s', percent: 5, status: 'success' },
        { name: 'Setup Node.js Environment', duration: '5.1s', percent: 10, status: 'success' },
        { name: 'NPM Install (Clean Build)', duration: '1m 24s', percent: 65, status: 'info' },
        { name: 'Run Linter Specs', duration: '12.8s', percent: 10, status: 'success' },
        { name: 'Execute Jest Unit Suite', duration: '18.4s', percent: 10, status: 'success' }
      ],
      cpu: 'M0 25 Q15 15 30 20 T60 15 T90 22 L100 15',
      mem: 'M0 20 Q20 18 40 22 T80 16 L100 18'
    },
    optimize: {
      title: 'Optimized ActionScope Ingest',
      desc: 'With custom cache profiling, the NPM install pulls instantly from S3 storage, cutting your pipeline time in half.',
      steps: [
        { name: 'actions/checkout@v4', duration: '1.8s', percent: 8, status: 'success' },
        { name: 'Setup Node.js (Cache Hit)', duration: '1.2s', percent: 5, status: 'success' },
        { name: 'NPM Ingestion (Warm)', duration: '8.4s', percent: 22, status: 'success' },
        { name: 'Run Linter Specs', duration: '12.5s', percent: 30, status: 'success' },
        { name: 'Execute Jest Unit Suite', duration: '17.9s', percent: 35, status: 'success' }
      ],
      cpu: 'M0 25 Q15 5 30 12 T60 8 T90 15 L100 10',
      mem: 'M0 10 Q20 12 40 8 T80 10 L100 8'
    },
    fail: {
      title: 'Flaky Job Failure Alert',
      desc: 'A flaky mock spec fails on database assertions. ActionScope captures the exception stack trace instantly.',
      steps: [
        { name: 'actions/checkout@v4', duration: '2.1s', percent: 15, status: 'success' },
        { name: 'Setup Node.js Environment', duration: '4.8s', percent: 20, status: 'success' },
        { name: 'NPM Ingestion (Warm)', duration: '9.2s', percent: 25, status: 'success' },
        { name: 'Run Linter Specs', duration: '11.4s', percent: 25, status: 'success' },
        { name: 'Execute Jest Unit Suite', duration: '4.1s', percent: 15, status: 'warning' }
      ],
      cpu: 'M0 25 Q15 28 30 18 T60 28 T90 28 L100 25',
      mem: 'M0 22 Q20 28 40 28 T80 28 L100 28'
    }
  }

  const current = scenarios[activeScenario]

  return (
    <section id="capabilities" className="relative w-full bg-black py-16 md:py-24 overflow-hidden border-b border-zinc-900/60">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-950/80 bg-purple-950/20 px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-purple-300">
            <Clock className="h-3 w-3 text-purple-400" />
            <span>Product Capabilities</span>
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight leading-tight font-heading">
            Gain high-definition insights
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto font-sans leading-relaxed">
            Diagnose pipeline slowdowns with millisecond timeline profiling, system graphs, and error captures.
          </p>
        </div>

        {/* Modular Feature Content Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Feature Selector & Copy */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">INTERACTIVE DIAGNOSTICS</span>
              <h3 className="text-xl font-bold text-white font-heading">Explore how ActionScope visualizes build telemetry</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Select a build scenario to visualize how ActionScope isolates slow runner execution times, measures host metrics, and flags flaky testing.
              </p>
            </div>

            {/* Scenario buttons */}
            <div className="flex flex-col gap-2.5 font-mono text-[10px] font-bold uppercase tracking-wider">
              {(['normal', 'optimize', 'fail'] as const).map((scen) => {
                const isActive = activeScenario === scen
                const labels = {
                  normal: '1. Standard Pipeline',
                  optimize: '2. Warm Cache Hit',
                  fail: '3. Flaky Failure Catch'
                }
                return (
                  <button
                    key={scen}
                    onClick={() => setActiveScenario(scen)}
                    className={`flex items-center justify-between rounded-lg px-4 py-3.5 border transition-all duration-300 text-left cursor-pointer ${
                      isActive
                        ? 'border-purple-900 bg-[#3b0764]/10 text-white font-semibold'
                        : 'border-zinc-900 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-800'
                    }`}
                  >
                    <span>{labels[scen]}</span>
                    {isActive && <PlayCircle className="h-3.5 w-3.5 text-purple-400 animate-pulse" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column: High Definition Visualization Board */}
          <div className="lg:col-span-8 bg-[#0c0c0e]/95 border border-zinc-900 rounded-xl p-6 shadow-2xl relative">
            <div className="absolute top-2 right-2 rounded bg-purple-950/30 border border-purple-900/40 px-2.5 py-0.5 font-mono text-[8px] text-purple-300 font-bold uppercase tracking-wider">
              {current.title}
            </div>

            <div className="space-y-6">
              {/* Timeline Profiler */}
              <div className="space-y-3">
                <span className="block text-[8px] font-mono tracking-widest text-zinc-550 uppercase">
                  TIMELINE BAR PROFILING
                </span>
                
                <div className="space-y-2">
                  {current.steps.map((step, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-zinc-300 flex items-center gap-1.5">
                          {step.status === 'success' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-450 shrink-0" />}
                          {step.status === 'warning' && <AlertTriangle className="h-3.5 w-3.5 text-rose-500 shrink-0" />}
                          {step.status === 'info' && <Clock className="h-3.5 w-3.5 text-purple-400 shrink-0" />}
                          {step.name}
                        </span>
                        <span className="text-zinc-500 font-bold">{step.duration}</span>
                      </div>
                      <div className="w-full bg-zinc-950 border border-zinc-900/60 h-2.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ease-out ${
                            step.status === 'success'
                              ? 'bg-emerald-500/80'
                              : step.status === 'warning'
                              ? 'bg-rose-500/80'
                              : 'bg-purple-500/80'
                          }`}
                          style={{ width: `${step.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resource graphs during scenario */}
              <div className="border-t border-zinc-900/60 pt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* CPU Graph */}
                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-widest text-zinc-550 uppercase">
                    <Cpu className="h-3 w-3 text-purple-400" />
                    CPU UTILIZATION
                  </span>
                  <div className="bg-zinc-950/60 border border-zinc-900/50 rounded-lg p-3 flex items-center justify-center min-h-[60px] relative">
                    <svg className="w-full h-8" viewBox="0 0 100 30" fill="none">
                      <path d={current.cpu} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="absolute bottom-1 right-2 font-mono text-[7px] text-zinc-650">CORES: 2</span>
                  </div>
                </div>

                {/* MEM Graph */}
                <div className="space-y-2">
                  <span className="flex items-center gap-1.5 font-mono text-[8px] tracking-widest text-zinc-550 uppercase">
                    <BarChart3 className="h-3 w-3 text-emerald-400" />
                    MEM UTILIZATION
                  </span>
                  <div className="bg-zinc-950/60 border border-zinc-900/50 rounded-lg p-3 flex items-center justify-center min-h-[60px] relative">
                    <svg className="w-full h-8" viewBox="0 0 100 30" fill="none">
                      <path d={current.mem} stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span className="absolute bottom-1 right-2 font-mono text-[7px] text-zinc-650">LIMIT: 7GB</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="border-t border-zinc-900/60 pt-4 text-[10px] text-zinc-400 leading-relaxed font-sans">
                <span className="font-bold text-white uppercase font-mono mr-1.5">Insight:</span>
                {current.desc}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
