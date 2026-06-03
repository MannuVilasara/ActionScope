'use client'

import React from 'react'
import { Heart } from 'lucide-react'

export const DevelopersMission = () => {
  return (
    <section className="w-full bg-black py-16 md:py-24 border-b border-zinc-900/60 bg-dot-pattern font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-8 md:p-12 space-y-6">
          
          <div className="flex items-center gap-2 text-zinc-400 font-mono text-[10px]">
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500/20" />
            <span>THE MISSION</span>
          </div>
          
          <h3 className="text-2xl font-extrabold text-white font-heading">
            Why we built ActionScope
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-400 leading-relaxed font-sans">
            <p>
              As developers, we spend hours daily waiting on builds and digging through standard CI logs just to identify minor test failures. When GitHub Actions runs parallel workflows and matrices, finding execution bottlenecks becomes a major workflow drain.
            </p>
            <p>
              We built ActionScope as a lightweight, provider-agnostic observability engine to process telemetry webhooks asynchronously, store log records efficiently, and output clean interactive execution DAGs. It is our B.Tech CSE Capstone Project, built with Go, Redis, Next.js, and Postgres.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
