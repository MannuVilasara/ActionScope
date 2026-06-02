'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  // GSAP Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-hero-reveal',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
      )
      gsap.fromTo(
        '.gsap-dashboard-reveal',
        { opacity: 0, scale: 0.96, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8, delay: 0.25, ease: 'power2.out' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Sparkline chart paths
  const chartsData = {
    cpu1: 'M0 25 Q15 5 30 20 T60 10 T90 22 L100 15',
    mem1: 'M0 10 Q20 28 40 12 T80 20 L100 8',
    cpu2: 'M0 20 Q10 10 25 22 T55 8 T85 18 L100 12',
    mem2: 'M0 15 Q15 25 35 10 T70 22 L100 18',
    bw: 'M0 25 Q20 10 45 28 T80 12 L100 15',
    reqs: 'M0 10 Q15 30 30 12 T70 25 L100 10'
  }

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-black py-16 md:py-24 border-b border-zinc-900/60 bg-grid-pattern">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">

          {/* Left Column: Typography & Render-Style CTAs */}
          <div className="lg:col-span-5 flex flex-col space-y-6 text-left relative z-20">
            <h1 className="gsap-hero-reveal text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-[56px] leading-[1.1] font-sans">
              Your fastest path to
              <br />
              production for{' '}
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
                CI pipelines
              </span>
            </h1>

            <p className="gsap-hero-reveal max-w-lg text-sm md:text-base text-zinc-400 leading-relaxed font-sans">
              Intuitive infrastructure to scale and monitor any CI run from your first build to your billionth.
            </p>

            <div className="gsap-hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/auth"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-7 py-3 text-xs font-bold text-black hover:bg-zinc-200 transition-all duration-200 shadow-sm shadow-white/5"
              >
                <span>Start for free</span>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-zinc-800 bg-zinc-950/20 px-6 py-3 text-xs font-bold text-zinc-350 hover:border-zinc-650 hover:text-white transition-all duration-200 hover:bg-zinc-900/20 text-center"
              >
                <span>Get in touch</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 w-full flex items-center justify-center relative min-h-[380px]">
            <div className="gsap-dashboard-reveal w-full max-w-xl relative">

              {/* Git Push Floating Pill */}
              <div className="absolute top-[-30px] left-[40px] z-30 hidden sm:flex items-center gap-1.5 bg-zinc-200 text-black font-mono text-[10px] font-bold px-3 py-1.5 rounded-sm border border-zinc-350 shadow-xl shadow-black/40">
                <span className="opacity-60">$</span>
                <span>git push</span>
              </div>

              {/* Connecting Laser Beam SVG */}
              <svg className="absolute top-[5px] left-[78px] w-[50px] h-[60px] pointer-events-none z-20 hidden sm:block" viewBox="0 0 50 60" fill="none">
                <path
                  d="M10 0 v35 Q10 50 25 50 h25"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="opacity-75"
                />
              </svg>

              {/* Main Dashboard Panel */}
              <div className="w-full bg-[#0c0c0e]/95 border border-zinc-900 rounded-lg p-6 shadow-2xl shadow-black/90 text-left relative z-10">
                {/* Header Title */}
                <div className="font-mono text-[9px] text-zinc-550 uppercase tracking-widest mb-4">
                  PRODUCTION
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* Card 1: app-backend */}
                  <div className="border border-zinc-900 bg-zinc-950/50 rounded-md p-4 flex flex-col justify-between space-y-4 hover:border-zinc-800 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400"></span>
                        <span className="font-sans text-[11px] font-bold text-zinc-255">app-backend</span>
                      </div>
                      <span className="flex items-center gap-1.5 font-sans text-[9px] text-zinc-400 font-medium">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-purple-500"></span>
                        </span>
                        Deploying
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">MEMORY</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.mem1} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">CPU</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.cpu1} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1 border-t border-zinc-900/60">
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] text-zinc-550 uppercase">INSTANCES</span>
                        <span className="font-sans text-[10px] text-zinc-400 font-bold mt-0.5">2 / 2</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] text-zinc-550 uppercase">REQUESTS</span>
                        <svg className="w-full h-4 mt-0.5" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.reqs} stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: app-database */}
                  <div className="border border-zinc-900 bg-zinc-950/50 rounded-md p-4 flex flex-col justify-between space-y-4 hover:border-zinc-800 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                        <span className="font-sans text-[11px] font-bold text-zinc-255">app-database</span>
                      </div>
                      <span className="flex items-center gap-1 font-sans text-[9px] text-emerald-450 font-medium">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="inline shrink-0">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Available
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">MEMORY</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.mem2} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">CPU</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.cpu2} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1 border-t border-zinc-900/60">
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] text-zinc-550 uppercase">STORAGE</span>
                        <span className="font-sans text-[10px] text-zinc-400 font-bold mt-0.5">14.8 GB</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] text-zinc-550 uppercase">CONNECTIONS</span>
                        <span className="font-sans text-[10px] text-zinc-400 font-bold mt-0.5">82 / 100</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: app-frontend */}
                  <div className="border border-zinc-900 bg-zinc-950/50 rounded-md p-4 flex flex-col justify-between space-y-4 hover:border-zinc-800 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                        <span className="font-sans text-[11px] font-bold text-zinc-255">app-frontend</span>
                      </div>
                      <span className="flex items-center gap-1 font-sans text-[9px] text-emerald-450 font-medium">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="inline shrink-0">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Available
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">BANDWIDTH</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.bw} stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">CPU</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.cpu1} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: app-worker */}
                  <div className="border border-zinc-900 bg-zinc-950/50 rounded-md p-4 flex flex-col justify-between space-y-4 hover:border-zinc-800 transition-colors duration-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                        <span className="font-sans text-[11px] font-bold text-zinc-255">app-worker</span>
                      </div>
                      <span className="flex items-center gap-1 font-sans text-[9px] text-emerald-450 font-medium">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="inline shrink-0">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Available
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">MEMORY</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.mem1} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-550">CPU</span>
                        <svg className="w-full h-6" viewBox="0 0 100 30" fill="none">
                          <path d={chartsData.cpu2} stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Brand Engineering Logo Cloud */}
        <div className="mt-20 border-t border-zinc-900 pt-10">
          <p className="text-center font-mono text-[9px] uppercase tracking-widest text-zinc-500 mb-8">
            Trusted by high-performance engineering teams
          </p>

          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 lg:gap-20 opacity-45 select-none pointer-events-none">
            {/* VORTEX */}
            <div className="flex items-center gap-2 font-sans font-black text-sm tracking-widest text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
              <span>VORTEX</span>
            </div>

            {/* NEXUS */}
            <div className="flex items-center gap-2 font-sans font-black text-sm tracking-widest text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="9" cy="12" r="6" />
                <circle cx="15" cy="12" r="6" />
              </svg>
              <span>NEXUS</span>
            </div>

            {/* QUANTUM */}
            <div className="flex items-center gap-2 font-sans font-black text-sm tracking-widest text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
              </svg>
              <span>QUANTUM</span>
            </div>

            {/* SYNAPSE */}
            <div className="flex items-center gap-2 font-sans font-black text-sm tracking-widest text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="6" cy="6" r="3" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="12" cy="18" r="3" />
                <line x1="6" y1="6" x2="12" y2="18" />
                <line x1="18" y1="6" x2="12" y2="18" />
              </svg>
              <span>SYNAPSE</span>
            </div>

            {/* KUBER */}
            <div className="flex items-center gap-2 font-sans font-black text-sm tracking-widest text-zinc-400">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span>KUBER</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
