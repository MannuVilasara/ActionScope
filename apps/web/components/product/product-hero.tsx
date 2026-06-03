'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { Play, Sparkles, Terminal, Activity, Layers } from 'lucide-react'

export const ProductHero = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth fade-in and slide-up for text elements
      gsap.fromTo(
        '.gsap-fade-in',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out' }
      )
      
      // Floating animation for mockup element
      gsap.fromTo(
        '.gsap-mockup-float',
        { y: 15 },
        { y: -5, duration: 4, repeat: -1, yoyo: true, ease: 'power1.inOut' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden bg-black pt-24 pb-16 md:pt-32 md:pb-24 border-b border-zinc-900/60 bg-grid-pattern"
    >
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Tagline Badge */}
          <div className="gsap-fade-in inline-flex items-center gap-1.5 rounded-full border border-purple-950/80 bg-purple-950/20 px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-purple-300">
            <Sparkles className="h-3 w-3 text-purple-400" />
            <span>Introducing Pipeline High-Definition</span>
          </div>

          {/* Headline */}
          <h1 className="gsap-fade-in text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] font-heading">
            A single glass pane for your{' '}
            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              GitHub Actions
            </span>
          </h1>

          {/* Subtitle */}
          <p className="gsap-fade-in max-w-2xl mx-auto text-sm md:text-base text-zinc-400 leading-relaxed font-sans">
            ActionScope isolates CI bottlenecks, monitors real-time telemetry, and visualizes job dependencies. Stop scrolling through plain text console logs.
          </p>

          {/* CTA Buttons */}
          <div className="gsap-fade-in flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/auth"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-white px-7 py-3 text-xs font-bold text-black hover:bg-zinc-200 transition-all duration-200 shadow-sm shadow-white/5 cursor-pointer"
            >
              <span>Get started for free</span>
              <Play className="h-3 w-3 fill-black text-black" />
            </Link>

            <a
              href="#problem"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-zinc-800 bg-zinc-950/20 px-7 py-3 text-xs font-bold text-zinc-350 hover:border-zinc-650 hover:text-white transition-all duration-200 hover:bg-zinc-900/20 text-center cursor-pointer"
            >
              <span>Explore why CI needs this</span>
            </a>
          </div>
        </div>

        {/* Floating Mockup Visualization */}
        <div className="gsap-mockup-float gsap-fade-in mt-16 md:mt-20 max-w-5xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20 pointer-events-none" />
          
          <div className="w-full bg-[#0c0c0e]/95 border border-zinc-900 rounded-xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-left overflow-hidden relative">
            {/* Window control details */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
                <span className="h-2 w-2 rounded-full bg-zinc-800" />
                <span className="font-mono text-[9px] text-zinc-600 ml-2">actions-observability-graph // run_894c2a</span>
              </div>
              <span className="flex items-center gap-1.5 font-sans text-[9px] text-emerald-450 font-medium">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                Active Telemetry Stream
              </span>
            </div>

            {/* Simulated telemetry items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Telemetry card 1 */}
              <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-lg flex flex-col justify-between h-32 hover:border-zinc-800 transition-all duration-200">
                <div className="flex items-center gap-2 text-zinc-400 font-mono text-[10px]">
                  <Activity className="h-3.5 w-3.5 text-purple-400" />
                  <span>CPU PROFILER</span>
                </div>
                <div className="text-xl font-bold font-heading text-white">42.4% avg</div>
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-550 border-t border-zinc-900/60 pt-2">
                  <span>LIMIT: 2 vCPU</span>
                  <span className="text-purple-400 font-bold">NORMAL</span>
                </div>
              </div>

              {/* Telemetry card 2 */}
              <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-lg flex flex-col justify-between h-32 hover:border-zinc-800 transition-all duration-200">
                <div className="flex items-center gap-2 text-zinc-400 font-mono text-[10px]">
                  <Layers className="h-3.5 w-3.5 text-emerald-400" />
                  <span>CACHE INGESTION</span>
                </div>
                <div className="text-xl font-bold font-heading text-white">92.4% hit</div>
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-550 border-t border-zinc-900/60 pt-2">
                  <span>SAVED: 4m 12s</span>
                  <span className="text-emerald-400 font-bold">OPTIMAL</span>
                </div>
              </div>

              {/* Telemetry card 3 */}
              <div className="bg-zinc-950/80 border border-zinc-900/60 p-4 rounded-lg flex flex-col justify-between h-32 hover:border-zinc-800 transition-all duration-200">
                <div className="flex items-center gap-2 text-zinc-400 font-mono text-[10px]">
                  <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                  <span>PARSER STATE</span>
                </div>
                <div className="text-xl font-bold font-heading text-white">0 warnings</div>
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-550 border-t border-zinc-900/60 pt-2">
                  <span>LOGS CAPTURED: 14k</span>
                  <span className="text-indigo-400 font-bold">STABLE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
