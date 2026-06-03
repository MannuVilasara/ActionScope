'use client'

import React from 'react'
import { Code2 } from 'lucide-react'

export const DevelopersHero = () => {
  return (
    <section className="w-full bg-black py-16 md:py-24 border-b border-zinc-900/60 bg-grid-pattern font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Green/Emerald Block on Left in Render Style */}
          <div className="md:col-span-6 bg-emerald-500 text-black p-8 md:p-12 flex flex-col justify-between rounded-lg">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight font-heading">
              We build real-time
              <br />
              observability for
              <br />
              modern DevOps.
            </h1>
            <div className="mt-8 pt-8 border-t border-black/10 flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider">
              <Code2 className="h-4 w-4" />
              <span>ActionScope Creators</span>
            </div>
          </div>

          {/* Description text on Right */}
          <div className="md:col-span-6 flex flex-col justify-center space-y-6">
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-450 font-bold">
              ABOUT US
            </span>
            <p className="text-zinc-200 text-base leading-relaxed font-sans">
              ActionScope was built by two student developers driven by a simple goal: making the CI/CD execution loop transparent, interactive, and fast to diagnose.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed font-sans">
              Instead of scrolling through hundreds of thousands of plain-text runner console logs, ActionScope visualizes build telemetry asynchronously, helping teams track run pipelines and pinpoint flaky test jobs immediately.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
