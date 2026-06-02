'use client'

import React, { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

export const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const badgesRef = useRef<HTMLDivElement>(null)

  const proPrice = billingPeriod === 'monthly' ? 19 : 15
  const billingText = billingPeriod === 'monthly' ? '/ month' : '/ month, billed yearly'

  // GSAP 3D Hover Tilt Animation for cards
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    gsap.to(card, {
      rotateY: x * 0.02,
      rotateX: -y * 0.02,
      transformPerspective: 800,
      boxShadow: '0 20px 40px -15px rgba(0,0,0,0.7)',
      borderColor: 'rgba(255,255,255,0.15)',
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

  // Floating technology badges data
  const techIcons = [
    { name: 'React', x: '10%', y: '15%', delay: 0 },
    { name: 'Node.js', x: '82%', y: '12%', delay: 0.5 },
    { name: 'Go', x: '5%', y: '50%', delay: 0.2 },
    { name: 'Rust', x: '88%', y: '45%', delay: 0.7 },
    { name: 'Python', x: '12%', y: '80%', delay: 0.4 },
    { name: 'Postgres', x: '85%', y: '78%', delay: 0.1 },
    { name: 'Redis', x: '25%', y: '8%', delay: 0.6 },
    { name: 'Docker', x: '72%', y: '6%', delay: 0.3 },
    { name: 'Next.js', x: '2%', y: '28%', delay: 0.8 },
    { name: 'AWS', x: '92%', y: '28%', delay: 0.9 }
  ]

  // Animate the tech icons float on load
  useEffect(() => {
    if (badgesRef.current) {
      const items = badgesRef.current.querySelectorAll('.floating-badge')
      items.forEach((item) => {
        const delay = parseFloat(item.getAttribute('data-delay') || '0')
        gsap.to(item, {
          y: '+=12',
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: delay
        })
      })
    }
  }, [])

  // GSAP 3D Hover Tilt for tech badges
  const handleBadgeMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const badge = e.currentTarget
    const rect = badge.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    gsap.to(badge, {
      rotateY: x * 0.1,
      rotateX: -y * 0.1,
      scale: 1.08,
      transformPerspective: 400,
      borderColor: 'rgba(255,255,255,0.3)',
      backgroundColor: 'rgba(39, 39, 42, 0.8)',
      ease: 'power2.out',
      duration: 0.2
    })
  }

  const handleBadgeMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      borderColor: 'rgba(255, 255, 255, 0.05)',
      backgroundColor: 'rgba(24, 24, 27, 0.3)',
      ease: 'power2.out',
      duration: 0.4
    })
  }

  return (
    <section id="pricing" className="w-full bg-black py-20 md:py-28 overflow-hidden border-t border-zinc-900/80">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Pricing Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            Start Free. Scale When Ready.
          </h3>
          <p className="mt-3 text-zinc-400 text-sm max-w-md mx-auto leading-relaxed font-sans">
            Authorize up to 5 repositories for free. Upgrade to Pro for unlimited syncs, priority pipelines, and AI-powered log summaries.
          </p>

          {/* Toggle Switcher */}
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-zinc-900 bg-zinc-950/40 p-1">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-zinc-100 text-black shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                billingPeriod === 'yearly'
                  ? 'bg-zinc-100 text-black shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Yearly</span>
              <span className="bg-zinc-800 text-zinc-300 text-[8px] px-1.5 py-0.5 rounded font-mono font-bold tracking-normal normal-case">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-28">
          
          {/* Free Plan */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-zinc-900 bg-zinc-950/20 p-8 flex flex-col justify-between transition-colors duration-300 shadow-md group relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Developer
                </h4>
                <span className="rounded border border-zinc-900 bg-zinc-950 px-2.5 py-0.5 font-mono text-[9px] uppercase text-zinc-550">
                  Free Tier
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-sans">$0</span>
                <span className="text-xs text-zinc-550 font-mono">/ forever</span>
              </div>
              
              <hr className="border-zinc-900 my-6" />

              <ul className="space-y-3.5 font-sans text-xs text-zinc-400">
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Up to 5 active repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Real-time WebSocket log streams</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>7-day compressed log retention</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Standard processing queues</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Individual workspace access</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="/api/v1/auth/github/login"
                className="block w-full rounded border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900/60 text-center py-3 font-mono text-xs font-bold text-zinc-300 hover:text-white transition-all duration-300"
              >
                Connect GitHub
              </a>
            </div>
          </div>

          {/* Pro Plan */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-8 flex flex-col justify-between transition-colors duration-300 shadow-lg group relative overflow-hidden"
          >
            {/* Top accent badge */}
            <div className="absolute top-0 right-0 left-0 h-0.5 bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700"></div>
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Team
                </h4>
                <span className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[9px] uppercase text-zinc-300 font-bold">
                  Popular
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-sans">${proPrice}</span>
                <span className="text-xs text-zinc-400 font-mono">{billingText}</span>
              </div>
              
              <hr className="border-zinc-850 my-6" />

              <ul className="space-y-3.5 font-sans text-xs text-zinc-300">
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Unlimited active repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>High-priority worker queues</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>30-day compressed log retention</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="font-bold text-white">AI-Powered failure summaries</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Team collaboration & workspaces</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Slack & Discord notification webhooks</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="/api/v1/auth/github/login"
                className="block w-full rounded bg-white hover:bg-zinc-200 text-center py-3 font-mono text-xs font-bold text-black transition-all duration-300 hover:scale-[1.01]"
              >
                Upgrade to Pro
              </a>
            </div>
          </div>

        </div>

        {/* Scattered technology badges & Lavender CTA Card Container */}
        <div ref={badgesRef} className="relative w-full max-w-4xl mx-auto py-16 px-4 flex flex-col items-center justify-center min-h-[400px]">
          
          {/* Scattered Badges (Only visible on MD & UP to prevent overlay issues on Mobile) */}
          <div className="absolute inset-0 hidden md:block pointer-events-none">
            {techIcons.map((icon, idx) => (
              <div
                key={idx}
                data-delay={icon.delay}
                onMouseMove={handleBadgeMouseMove}
                onMouseLeave={handleBadgeMouseLeave}
                className="floating-badge absolute pointer-events-auto cursor-pointer rounded-full border border-zinc-900/60 bg-zinc-950/30 px-3.5 py-1.5 font-mono text-[10px] text-zinc-400 select-none transition-all duration-300 hover:text-white"
                style={{
                  left: icon.x,
                  top: icon.y,
                  transform: 'translate(-50%, -50%)',
                  willChange: 'transform'
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-500"></span>
                  {icon.name}
                </div>
              </div>
            ))}
          </div>

          {/* Central Lavender CTA block */}
          <div className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center justify-center space-y-6 bg-zinc-950/20 border border-zinc-900/60 rounded-2xl p-10 md:p-14 backdrop-blur-sm">
            {/* Background ambient glow inside CTA */}
            <div className="absolute top-[10%] left-[20%] w-[35%] h-[35%] rounded-full bg-purple-500/5 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-[10%] right-[20%] w-[35%] h-[35%] rounded-full bg-teal-500/5 blur-3xl pointer-events-none"></div>

            <h3 className="text-2xl font-black text-white sm:text-4xl tracking-tight leading-tight max-w-lg relative z-10">
              Ready to scale to your{' '}
              <span className="bg-gradient-to-r from-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                next billion requests?
              </span>
            </h3>

            <p className="max-w-md text-zinc-400 text-xs md:text-sm leading-relaxed font-sans relative z-10">
              Start with our free tier and scale infinitely. No credit card required to build your first service.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4 relative z-10">
              <a
                href="/api/v1/auth/github/login"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded bg-purple-300 hover:bg-purple-200 text-black px-8 py-3.5 font-mono text-xs font-bold transition-all duration-200 hover:scale-[1.01]"
              >
                Create Free Account
              </a>
              <a
                href="#sales"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded border border-zinc-800 bg-zinc-950/20 hover:border-zinc-750 hover:bg-zinc-900/20 text-zinc-300 hover:text-white px-6 py-3.5 font-mono text-xs font-semibold transition-colors duration-200"
              >
                Talk to Sales
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
