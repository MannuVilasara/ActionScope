'use client'

import React from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { Check } from 'lucide-react'

export const PricingCards = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/ forever',
      description: 'Ideal for hobbyists and minor side-projects.',
      labelColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      ctaText: 'Start for Free',
      ctaLink: '/auth',
      features: [
        '5 active repositories',
        '100 workflows / month',
        '7-day compressed log retention',
        'Standard queue priority',
        'Public & private repos',
      ],
    },
    {
      name: 'Pro',
      price: '$15',
      period: '/ month',
      description: 'Perfect for individual developers and builders.',
      labelColor: 'text-emerald-450 bg-emerald-500/10 border-emerald-500/20',
      ctaText: 'Upgrade to Pro',
      ctaLink: '/auth',
      features: [
        '15 active repositories',
        '1,000 workflows / month',
        '14-day compressed log retention',
        'High queue priority',
        'Email customer support',
      ],
    },
    {
      name: 'Team',
      price: '$49',
      period: '/ month',
      description: 'Built for collaborative software engineering teams.',
      labelColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      ctaText: 'Upgrade to Team',
      ctaLink: '/auth',
      features: [
        'Unlimited active repositories',
        '5,000 workflows / month',
        '30-day compressed log retention',
        'Priority worker processing',
        'Slack & Discord webhooks',
        'Multi-user collaboration',
      ],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'Custom setups for high-throughput organisations.',
      labelColor: 'text-zinc-400 bg-zinc-800/20 border-zinc-700/30',
      ctaText: 'Contact Us',
      ctaLink: '/#contact',
      features: [
        'Unlimited active repositories',
        'Unlimited workflows / month',
        'Custom log retention rules',
        'Dedicated processing queues',
        'SAML SSO & custom auth logs',
        '24/7 priority SLA support',
      ],
    },
  ]

  const handleBadgeMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const badge = e.currentTarget
    const rect = badge.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(badge, {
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

  const handleBadgeMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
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

  return (
    <section className="w-full bg-black py-16 border-b border-zinc-900/60 font-sans bg-grid-pattern">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Editorial Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
            PRICING PLANS
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading mt-3">
            Pricing that scales with you
          </h1>
          <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed font-sans">
            Start completely free and adjust your plan as your repository pipelines expand. No hidden credit card integrations required.
          </p>
        </div>

        {/* Pricing Cards Grid with 3D Hover tilts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              onMouseMove={handleBadgeMouseMove}
              onMouseLeave={handleBadgeMouseLeave}
              className="bg-zinc-950/20 rounded-xl border border-zinc-900 p-8 flex flex-col justify-between transition-colors duration-300 shadow-md group relative overflow-hidden"
              style={{ willChange: 'transform' }}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {plan.name}
                  </h3>
                  <span className={`rounded border px-2.5 py-0.5 font-mono text-[9px] uppercase font-bold ${plan.labelColor}`}>
                    Plan Limits
                  </span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-white font-sans tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs text-zinc-550 font-mono">
                    {plan.period}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 font-sans leading-relaxed mb-6">
                  {plan.description}
                </p>

                <hr className="border-zinc-900/60 my-5" />

                {/* Features list */}
                <ul className="space-y-3.5 font-sans text-xs text-zinc-400">
                  {plan.features.map((feat, fidx) => (
                    <li key={fidx} className="flex items-start gap-2.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`${plan.name === 'Pro' || plan.name === 'Team' ? 'text-white' : 'text-zinc-500'
                        } shrink-0 mt-0.5`}>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <Link
                  href={plan.ctaLink}
                  className={`block w-full text-center py-3 rounded font-mono text-xs font-bold transition-all duration-300 ${plan.name === 'Pro' || plan.name === 'Team'
                      ? 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.01]'
                      : 'border border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:text-white hover:border-zinc-700'
                    }`}
                >
                  {plan.ctaText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
