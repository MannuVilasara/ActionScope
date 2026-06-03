'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

export const Pricing = () => {
  const badgesRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
      backgroundColor: 'rgba(24, 24, 27, 0.5)',
      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.85)',
      ease: 'power2.out',
      duration: 0.3
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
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

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
            PRICING PLANS
          </span>
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight mt-3">
            Start Free. Scale When Ready.
          </h3>
          <p className="mt-3 text-zinc-400 text-sm max-w-md mx-auto leading-relaxed font-sans">
            Connect your Github repositories completely free and adjust your plan as your pipeline telemetry expands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-28">

          {/* Free Card */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-zinc-900 bg-zinc-950/20 p-8 flex flex-col justify-between transition-colors duration-300 shadow-md group relative overflow-hidden"
            style={{ willChange: 'transform' }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Free
                </h4>
                <span className="rounded border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase text-blue-400 font-bold">
                  Hobby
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
                  <span>5 active repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>100 workflow runs / month</span>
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
                  <span>Standard queue priority</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/auth"
                className="block w-full rounded border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900/60 text-center py-3 font-mono text-xs font-bold text-zinc-300 hover:text-white transition-all duration-300"
              >
                Start for Free
              </Link>
            </div>
          </div>

          {/* Pro Card */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-8 flex flex-col justify-between transition-colors duration-300 shadow-lg group relative overflow-hidden"
            style={{ willChange: 'transform' }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  Pro
                </h4>
                <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase text-emerald-400 font-bold">
                  Popular
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white font-sans">$15</span>
                <span className="text-xs text-zinc-400 font-mono">/ month</span>
              </div>

              <hr className="border-zinc-855 my-6" />

              <ul className="space-y-3.5 font-sans text-xs text-zinc-300">
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>15 active repositories</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>1,000 workflow runs / month</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>14-day compressed log retention</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="font-bold text-white">High queue priority</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/auth"
                className="block w-full rounded bg-white hover:bg-zinc-200 text-center py-3 font-mono text-xs font-bold text-black transition-all duration-300 hover:scale-[1.01]"
              >
                Upgrade to Pro
              </Link>
            </div>
          </div>

          {/* More Details Redirect Card */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="rounded-xl border border-zinc-900 bg-zinc-950/20 p-8 flex flex-col justify-between transition-colors duration-300 shadow-md group relative overflow-hidden"
            style={{ willChange: 'transform' }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Custom & Scale
                </h4>
                <span className="rounded border border-purple-500/20 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase text-purple-400 font-bold">
                  Scale
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-2xl font-extrabold text-white font-sans">More Tiers</span>
                <span className="text-xs text-zinc-550 font-mono">& options</span>
              </div>

              <hr className="border-zinc-900 my-6" />

              <p className="text-[11px] text-zinc-400 leading-relaxed mb-4">
                Looking for greater limits, team workspaces, alerts integration, or high-priority support? Explore our other tiers:
              </p>

              <ul className="space-y-3 font-sans text-xs text-zinc-400">
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span><strong>Team ($49/mo)</strong>: Unlimited repos & webhooks</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span><strong>Enterprise</strong>: Custom SLA & auth logs</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-500 shrink-0">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Full capabilities comparison matrix</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/pricing"
                className="block w-full rounded border border-zinc-800 bg-zinc-950/60 hover:bg-zinc-900/60 text-center py-3 font-mono text-xs font-bold text-zinc-300 hover:text-white transition-all duration-300"
              >
                View Detailed Pricing
              </Link>
            </div>
          </div>

        </div>

        <div ref={badgesRef} className="relative w-full max-w-4xl mx-auto py-16 px-4 flex flex-col items-center justify-center min-h-[400px]">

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

          <div className="relative z-10 w-full max-w-2xl text-center flex flex-col items-center justify-center space-y-6 bg-zinc-950/20 border border-zinc-900/60 rounded-2xl p-10 md:p-14 backdrop-blur-sm">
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
