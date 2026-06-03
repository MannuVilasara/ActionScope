'use client'

import React from 'react'
import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'

export const ProductCta = () => {
  return (
    <section className="relative w-full bg-black py-20 md:py-28 overflow-hidden bg-grid-pattern">
      <div className="relative mx-auto max-w-5xl px-4 md:px-8">
        <div className="bg-zinc-950 rounded-2xl border border-zinc-900 p-8 md:p-14 text-center space-y-6 relative overflow-hidden">
          {/* Subtle grid elements or glows */}
          <div className="absolute top-0 left-0 w-full h-full bg-dot-pattern opacity-10 pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-950/80 bg-purple-950/20 px-3.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-purple-300">
            <Sparkles className="h-3 w-3 text-purple-400" />
            <span>Ready to Scale</span>
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl tracking-tight leading-none font-heading">
            See your GitHub Actions
            <br />
            in high definition.
          </h2>

          <p className="text-zinc-400 text-xs md:text-sm max-w-lg mx-auto font-sans leading-relaxed">
            Link your repositories in under two minutes. Instantly parse telemetry, track cache speeds, and capture logs with zero extra configuration.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
            <Link
              href="/auth"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-white px-7 py-3 text-xs font-bold text-black hover:bg-zinc-200 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <span>Connect GitHub free</span>
              <ArrowRight className="h-3 w-3" />
            </Link>

            <Link
              href="/#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm border border-zinc-800 bg-zinc-950/20 px-7 py-3 text-xs font-bold text-zinc-350 hover:border-zinc-650 hover:text-white transition-all duration-200 hover:bg-zinc-900/20 text-center cursor-pointer"
            >
              <span>Talk to an engineer</span>
            </Link>
          </div>

          <div className="pt-6 text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
            NO CREDIT CARD REQUIRED // DOCKER, NODE, GO, PYTHON & RUST SUPPORTED
          </div>
        </div>
      </div>
    </section>
  )
}
