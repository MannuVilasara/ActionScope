'use client'

import React from 'react'
import {
  Code2, Flame, Layers, Wind, Grid, Activity, Workflow,
  Zap, ListOrdered, Database, HardDrive, Webhook, Radio, Share2, Eye, Cpu, Atom
} from 'lucide-react'

export const DevelopersTechstack = () => {
  const row1 = [
    { name: 'Go Lang', icon: Code2 },
    { name: 'Gin Gonic', icon: Flame },
    { name: 'Next.js 16', icon: Layers },
    { name: 'React 19', icon: Atom },
    { name: 'Tailwind CSS', icon: Wind },
    { name: 'shadcn/ui', icon: Grid },
    { name: 'GSAP Motion', icon: Activity },
    { name: 'Zustand Store', icon: Workflow },
  ]

  const row2 = [
    { name: 'Redis Cache', icon: Zap },
    { name: 'Asynq Queue', icon: ListOrdered },
    { name: 'PostgreSQL', icon: Database },
    { name: 'S3 Storage', icon: HardDrive },
    { name: 'GitHub Webhooks', icon: Webhook },
    { name: 'Server Events', icon: Radio },
    { name: 'Redis PubSub', icon: Share2 },
    { name: 'OpenTelemetry', icon: Eye },
  ]

  return (
    <section className="w-full bg-black py-16 border-b border-zinc-900/60 overflow-hidden font-sans bg-grid-pattern">
      <div className="mx-auto max-w-5xl px-4 md:px-8 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-zinc-950 border border-zinc-900 rounded p-1.5 text-zinc-400">
              <Cpu className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
              Engineering Stack
            </span>
          </div>
          
          <h2 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            Our Technology Stack
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl font-sans">
            ActionScope is engineered with high-performance frameworks and event-driven utilities to ingest, process, and stream massive pipeline updates in real-time.
          </p>
        </div>
      </div>

      {/* Marquee Wrapper Row 1 (Scrolling Left) */}
      <div className="w-full py-4 relative bg-black/40 select-none pointer-events-none border-t border-b border-zinc-900/40">
        <div className="animate-marquee flex gap-16 w-max opacity-50 hover:opacity-100 transition-opacity duration-300">
          {/* First loop */}
          <div className="flex gap-16 shrink-0 pr-16">
            {row1.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex items-center gap-3 font-sans font-black text-sm tracking-widest text-zinc-400 uppercase">
                  <Icon className="h-4.5 w-4.5 text-zinc-400" strokeWidth={2.5} />
                  <span>{item.name}</span>
                </div>
              )
            })}
          </div>
          {/* Second duplicate loop for seamless wrapping */}
          <div className="flex gap-16 shrink-0 pr-16" aria-hidden="true">
            {row1.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex items-center gap-3 font-sans font-black text-sm tracking-widest text-zinc-400 uppercase">
                  <Icon className="h-4.5 w-4.5 text-zinc-400" strokeWidth={2.5} />
                  <span>{item.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Marquee Wrapper Row 2 (Scrolling Right - using animation reverse direction) */}
      <div className="w-full py-4 mt-4 relative bg-black/40 select-none pointer-events-none border-t border-b border-zinc-900/40">
        <div className="animate-marquee flex gap-16 w-max opacity-50 hover:opacity-100 transition-opacity duration-300" style={{ animationDirection: 'reverse' }}>
          {/* First loop */}
          <div className="flex gap-16 shrink-0 pr-16">
            {row2.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex items-center gap-3 font-sans font-black text-sm tracking-widest text-zinc-400 uppercase">
                  <Icon className="h-4.5 w-4.5 text-zinc-400" strokeWidth={2.5} />
                  <span>{item.name}</span>
                </div>
              )
            })}
          </div>
          {/* Second duplicate loop for seamless wrapping */}
          <div className="flex gap-16 shrink-0 pr-16" aria-hidden="true">
            {row2.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex items-center gap-3 font-sans font-black text-sm tracking-widest text-zinc-400 uppercase">
                  <Icon className="h-4.5 w-4.5 text-zinc-400" strokeWidth={2.5} />
                  <span>{item.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

    </section>
  )
}
