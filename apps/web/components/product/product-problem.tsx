'use client'

import React from 'react'
import { EyeOff, Gauge, Flame, AlertCircle } from 'lucide-react'

export const ProductProblem = () => {
  const problems = [
    {
      icon: EyeOff,
      title: 'Console Log Fatigue',
      desc: 'Scrolling through 50,000 lines of unformatted, plain text logs inside a standard browser tab just to identify a single test case failure is exhausting and slow.',
      tag: 'VISIBILITY GAP',
      color: 'text-purple-400 border-purple-950/40 bg-purple-950/10'
    },
    {
      icon: Gauge,
      title: 'Cache & Efficiency Blindness',
      desc: 'Runner builds re-downloading dependencies repeatedly due to misconfigured caches, wasting minutes of builder compute time and skyrocketing credit bills.',
      tag: 'PERFORMANCE DRAIN',
      color: 'text-emerald-400 border-emerald-950/40 bg-emerald-950/10'
    },
    {
      icon: Flame,
      title: 'Flaky Test Amnesia',
      desc: 'Tests that fail, succeed on rebuild, and disappear without warning. Lacking historical telemetry means flaky tests rot the suite and kill engineer trust.',
      tag: 'RELIABILITY LEAK',
      color: 'text-rose-400 border-rose-950/40 bg-rose-950/10'
    }
  ]

  return (
    <section id="problem" className="relative w-full bg-black py-16 md:py-24 overflow-hidden border-b border-zinc-900/60">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-950/80 bg-rose-950/20 px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-rose-300">
            <AlertCircle className="h-3 w-3 text-rose-400" />
            <span>The CI/CD Cost Center</span>
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight leading-tight font-heading">
            The CI pipeline is a black box
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto font-sans leading-relaxed">
            GitHub Actions is a powerful workflow execution engine, but it lacks the interface developer teams need to debug, analyze, and optimize.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((prob, i) => {
            const Icon = prob.icon
            return (
              <div
                key={i}
                className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-6 md:p-8 flex flex-col justify-between space-y-6 hover:border-zinc-800 transition-all duration-300 shadow-inner group"
              >
                <div className="space-y-4">
                  <div className={`h-10 w-10 rounded-lg border flex items-center justify-center ${prob.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="block text-[8px] font-mono tracking-widest text-zinc-550 uppercase">
                      {prob.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors font-heading">
                      {prob.title}
                    </h3>
                  </div>
                  
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {prob.desc}
                  </p>
                </div>

                <div className="border-t border-zinc-900/60 pt-4 text-[9px] font-mono text-zinc-550 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                  <span>IMPACT: SLOW RELEASE CYCLES</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
