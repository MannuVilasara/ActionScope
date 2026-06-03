'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

// Custom monochrome/architectural SVGs for consistent flat styling
const NextjsLogo = () => (
  <svg viewBox="0 0 180 180" fill="none" className="w-12 h-12 text-zinc-450 group-hover:text-white transition-colors duration-300">
    <circle cx="90" cy="90" r="90" fill="black" stroke="#18181b" strokeWidth="2" />
    <path d="M149.508 157.52L69.142 54.0001H54V125.922H66.8136V73.4912L138.376 165.659C142.368 163.2 146.108 160.456 149.508 157.52Z" fill="currentColor" />
    <rect x="115.96" y="54" width="12.8" height="71.9224" fill="currentColor" />
  </svg>
)

const GoLogo = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-12 h-12 text-zinc-450 group-hover:text-cyan-400 transition-colors duration-300">
    <path d="M10 60C10 32.3858 32.3858 10 60 10C87.6142 10 110 32.3858 110 60C110 87.6142 87.6142 110 60 110C32.3858 110 10 87.6142 10 60Z" fill="black" stroke="#18181b" strokeWidth="2" />
    <path d="M85 50H50V70H75C73 80 65 88 55 88C40 88 30 75 30 60C30 45 40 32 55 32C65 32 72 38 75 46L90 40C84 25 70 15 55 15C30 15 10 35 10 60C10 85 30 105 55 105C78 105 92 88 92 65V50H85Z" fill="currentColor" />
  </svg>
)

const RedisLogo = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-12 h-12 text-zinc-455 group-hover:text-red-400 transition-colors duration-300">
    <circle cx="50" cy="50" r="45" fill="black" stroke="#18181b" strokeWidth="2" />
    <path d="M50 22L25 35v30l25 13 25-13v-30L50 22zm0 8l18 10-18 10-18-10 18-10zM32 42l18 10v20L32 62V42zm36 20L50 72V52l18-10v20z" fill="currentColor" />
  </svg>
)

const PostgresLogo = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-12 h-12 text-zinc-455 group-hover:text-indigo-400 transition-colors duration-300">
    <path d="M10 60C10 32.3858 32.3858 10 60 10C87.6142 10 110 32.3858 110 60C110 87.6142 87.6142 110 60 110C32.3858 110 10 87.6142 10 60Z" fill="black" stroke="#18181b" strokeWidth="2" />
    <path d="M85 62c0-10-8-18-18-18H50v32h12v-12h10c6 0 10 4 10 10v4h13v-6z" fill="currentColor" />
    <path d="M50 44c-10 0-18 8-18 18v8c0 10 8 18 18 18h12V76H50c-6 0-10-4-10-10v-4c0-6 4-10 10-10h12V44H50z" fill="currentColor" opacity="0.8" />
  </svg>
)

const WebhookLogo = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-12 h-12 text-zinc-455 group-hover:text-emerald-400 transition-colors duration-300">
    <circle cx="50" cy="50" r="45" fill="black" stroke="#18181b" strokeWidth="2" />
    <path d="M35 50a15 15 0 1130 0 15 15 0 01-30 0zm15-25c14 0 25 11 25 25S64 75 50 75 25 64 25 50s11-25 25-25z" stroke="currentColor" strokeWidth="4" />
    <path d="M50 25v10M50 65v10M25 50h10M65 50h10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
)

export const SolutionsClient = () => {
  const [activeLineCount, setActiveLineCount] = useState(3)

  // Simulation loop for live terminal log outputs
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLineCount((prev) => (prev >= 6 ? 1 : prev + 1))
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(card, {
      rotateY: x * 0.02,
      rotateX: -y * 0.02,
      scale: 1.02,
      transformPerspective: 1000,
      borderColor: 'rgba(255,255,255,0.15)',
      backgroundColor: 'rgba(24, 24, 27, 0.4)',
      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.85)',
      ease: 'power2.out',
      duration: 0.3
    })
  }

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.05)',
      backgroundColor: 'rgba(9, 9, 11, 0.2)',
      boxShadow: '0 4px 20px -5px rgba(0,0,0,0.1)',
      ease: 'power2.out',
      duration: 0.5
    })
  }

  const terminalLogs = [
    { offset: '+0.0ms', tag: 'WEBHOOK', text: 'Ingested check_run.completed for repo "action-scope"', color: 'text-purple-400' },
    { offset: '+1.2ms', tag: 'GIN/GO', text: 'POST /api/v1/telemetry/ingest - 202 ACCEPTED (0.8ms)', color: 'text-blue-400' },
    { offset: '+1.5ms', tag: 'REDIS', text: 'PubSub: broadcasting payload chunks to "run_9420:stream"', color: 'text-red-400' },
    { offset: '+2.8ms', tag: 'POSTGRES', text: 'Upserted execution status & timeline to db.workflow_runs', color: 'text-indigo-400' },
    { offset: '+0.8s', tag: 'SSE/LIVE', text: 'Streaming chunk: "Step 3 / Build production bundle completed."', color: 'text-emerald-400' },
    { offset: '+0.9s', tag: 'CLIENT', text: 'Next.js UI renders real-time timeline & telemetry chart', color: 'text-cyan-400' }
  ]

  const solutions = [
    {
      name: 'Go & Gin (Ingestion Gateway)',
      tag: 'INGESTION ENGINE',
      headline: 'Our high-performance Go backend processes incoming payload webhooks, validates runner tokens, and publishes execution streams in sub-milliseconds.',
      logo: <GoLogo />,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      name: 'Next.js (Web Dashboard Client)',
      tag: 'UI PLATFORM',
      headline: 'Built with React and Next.js, our client manages state, renders workflow list views, and establishes Server-Sent Events (SSE) log streams.',
      logo: <NextjsLogo />,
      color: 'text-white bg-zinc-800/40 border-zinc-700/40'
    },
    {
      name: 'Redis Pub/Sub (Log Broadcaster)',
      tag: 'REAL-TIME BROKER',
      headline: 'Redis serves as our memory broadcast channel. Runners publish log chunks, which Redis broadcasts instantly to active browser SSE channels.',
      logo: <RedisLogo />,
      color: 'text-red-400 bg-red-500/10 border-red-500/20'
    },
    {
      name: 'PostgreSQL (Structured Telemetry)',
      tag: 'PERSISTENT DATA',
      headline: 'PostgreSQL stores all long-term relational records: GitHub repository bindings, historical run details, log analytics, and user metadata.',
      logo: <PostgresLogo />,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      name: 'GitHub Webhooks (Event Dispatcher)',
      tag: 'INTEGRATION',
      headline: 'Integrates natively with GitHub Organization and Repository Webhooks to dispatch workflow job check runs instantly to the ingestion pipeline.',
      logo: <WebhookLogo />,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    }
  ]

  return (
    <div className="bg-black text-white min-h-screen flex flex-col font-sans selection:bg-white selection:text-black">
      <Navbar />

      <main className="flex-1 flex flex-col pt-16">
        
        {/* Aligned Hero Section */}
        <section className="w-full relative py-20 md:py-32 overflow-hidden border-b border-zinc-900 bg-grid-pattern">
          
          <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-purple-500/5 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-[0%] left-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

          <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left Hero Texts */}
            <div className="max-w-2xl text-left space-y-6">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-550 font-bold">
                TELEMETRY STACK
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08] font-heading">
                The observability platform powering workflows of every scale
              </h1>
              <p className="text-zinc-400 text-sm md:text-base max-w-lg leading-relaxed font-sans">
                ActionScope integrates a high-speed Go backend, Next.js dashboard client, Redis Pub/Sub, and PostgreSQL to parse and stream GitHub Actions telemetry.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <Link
                  href="/auth"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded bg-white hover:bg-zinc-200 text-black px-6 py-3 font-mono text-xs font-bold transition-all duration-200"
                >
                  Start Ingesting Free
                </Link>
                <Link
                  href="/pricing"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded border border-zinc-800 bg-zinc-950/20 hover:border-zinc-700 hover:bg-zinc-900/20 text-zinc-300 hover:text-white px-6 py-3 font-mono text-xs font-semibold transition-colors duration-250"
                >
                  Compare All Plans
                </Link>
              </div>
            </div>

            {/* Right Side: Lightweight Live Telemetry Terminal Widget */}
            <div className="w-full lg:w-[500px] shrink-0 bg-[#07070a]/90 border border-zinc-900 rounded-xl p-6 font-mono text-[10px] md:text-[11px] text-zinc-400 select-none shadow-2xl relative overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between border-b border-zinc-900/80 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-zinc-800"></span>
                  <span className="h-2 w-2 rounded-full bg-zinc-850"></span>
                  <span className="h-2 w-2 rounded-full bg-zinc-850"></span>
                </div>
                <span className="text-[9px] uppercase tracking-wider text-zinc-650 font-bold font-mono">telemetry-stream.log</span>
                <div className="h-2 w-2"></div>
              </div>
              {/* Dynamic Terminal Lines */}
              <div className="space-y-3 leading-relaxed min-h-[170px]">
                {terminalLogs.slice(0, activeLineCount).map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 transition-all duration-300">
                    <span className="text-zinc-600 shrink-0">[{log.offset}]</span>
                    <span className={`${log.color} font-bold tracking-wider shrink-0 min-w-[70px]`}>{log.tag}</span>
                    <span className="text-zinc-300 leading-normal">{log.text}</span>
                  </div>
                ))}
                {/* Blinking Cursor Prompt */}
                <div className="flex items-center gap-2">
                  <span className="text-zinc-600 shrink-0">[{terminalLogs[activeLineCount - 1]?.offset || '+0.0ms'}]</span>
                  <span className="text-zinc-550 font-bold tracking-wider shrink-0 min-w-[70px]">SYSTEM</span>
                  <span className="h-3 w-1.5 bg-zinc-550 animate-pulse"></span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Featured Architecture Spotlight Card (Redis Pub/Sub & SSE) */}
        <section className="w-full py-16 border-b border-zinc-900/60 bg-[#050505] select-none">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            
            <div 
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="rounded-2xl border border-zinc-900/80 bg-zinc-950/10 p-1 md:p-2 overflow-hidden transition-all duration-300 shadow-lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                
                {/* Logo spotlight box */}
                <div className="lg:col-span-4 bg-black flex items-center justify-center p-12 lg:border-r border-zinc-900">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <RedisLogo />
                    <span className="font-mono text-xs font-black tracking-widest text-white uppercase mt-2">BROADCAST PIPELINE</span>
                  </div>
                </div>

                {/* Info Text Spotlight */}
                <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <span className="rounded border border-red-500/20 bg-red-500/10 text-red-400 text-[8px] font-bold font-mono tracking-widest px-2.5 py-1 self-start uppercase">
                    SPOTLIGHT ARCHITECTURE
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug font-heading">
                    Real-time log streaming using Redis Pub/Sub channels and Server-Sent Events (SSE)
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                    ActionScope delivers logs instantly to your browser without database query polling. The Go API processes webhook runs, sends chunks immediately to Redis Pub/Sub, and Next.js clients receive them natively via an SSE subscription stream with sub-millisecond dispatch times.
                  </p>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase text-zinc-300 hover:text-white transition-colors group self-start pt-2"
                  >
                    <span>Explore Telemetry Pricing</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="transform group-hover:translate-x-0.5 transition-transform">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* 3-Column Solutions Grid */}
        <section className="w-full py-20 bg-black">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            
            {/* Section Title */}
            <div className="mb-16 text-left space-y-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-550 font-bold">
                EXPLORE CORE PILLARS
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight font-heading">
                Discover ActionScope Solutions
              </h2>
            </div>

            {/* Solutions Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solutions.map((item, idx) => (
                <div
                  key={idx}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className="rounded-xl border border-zinc-900 bg-zinc-950/20 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-md group"
                  style={{ willChange: 'transform' }}
                >
                  
                  {/* Top Half: Logo container */}
                  <div className="bg-black/45 border-b border-zinc-900 py-12 px-6 flex items-center justify-center">
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      {item.logo}
                    </div>
                  </div>

                  {/* Bottom Half: Info box */}
                  <div className="p-6 md:p-8 bg-[#09090c]/70 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className={`inline-block rounded border px-2 py-0.5 font-mono text-[8px] uppercase font-black ${item.color}`}>
                        {item.tag}
                      </span>
                      <h4 className="font-heading text-base font-extrabold text-white tracking-tight">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                        {item.headline}
                      </p>
                    </div>

                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1.5 font-mono text-[9px] font-black uppercase text-zinc-300 group-hover:text-white transition-colors duration-200 self-start border-t border-zinc-900/60 pt-4 w-full"
                    >
                      <span>Explore Ingestion Plans</span>
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="transform group-hover:translate-x-0.5 transition-transform ml-1">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}
