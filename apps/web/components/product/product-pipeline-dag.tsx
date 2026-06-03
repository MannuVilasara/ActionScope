'use client'

import React from 'react'
import { GitFork } from 'lucide-react'

export const ProductPipelineDag = () => {
  return (
    <section className="relative w-full bg-black py-16 border-b border-zinc-900/60 font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        
        {/* Title and Header matching Render Documentation style */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-950/20 border border-emerald-900/40 rounded p-1.5 text-emerald-400">
              <GitFork className="h-4 w-4" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">
              Directed Acyclic Graphs (DAG)
            </span>
          </div>
          
          <h2 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            Parallel Job Graphing
          </h2>
          <p className="text-zinc-200 text-base leading-relaxed max-w-3xl">
            GitHub Actions utilizes matrices and dependency lists to compile tasks concurrently. ActionScope maps your steps into a clean Directed Acyclic Graph structure, highlighting dependencies, execution status, and bottleneck nodes:
          </p>
        </div>

        {/* Render Documentation Style SVG Diagram */}
        <div className="bg-[#050505] border border-zinc-900 rounded-xl p-6 md:p-8 flex items-center justify-center overflow-x-auto select-none">
          <svg width="100%" height="340" viewBox="0 0 800 340" className="min-w-[700px] overflow-visible">
            <defs>
              <marker
                id="arrow-gray"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#71717a" />
              </marker>
            </defs>

            {/* Trigger node: git push */}
            <rect x="25" y="145" width="100" height="50" rx="25" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="75" y="174" fill="#ffffff" fontSize="12" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Git Trigger
            </text>
            <text x="75" y="187" fill="#a1a1aa" fontSize="9" fontFamily="var(--font-sans)" textAnchor="middle">
              push / pull_req
            </text>

            {/* Connector splits */}
            <path d="M 125 170 Q 185 100 235 100" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />
            <path d="M 125 170 H 235" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />
            <path d="M 125 170 Q 185 240 235 240" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />

            {/* Container for Test Matrix */}
            <rect x="245" y="45" width="220" height="250" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="355" y="72" fill="#ffffff" fontSize="12" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Test Matrix Executions
            </text>

            {/* Parallel Node 1: Test Node 16 */}
            <rect x="265" y="90" width="180" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="355" y="114" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Test Suite - Node v18
            </text>

            {/* Parallel Node 2: Test Node 20 */}
            <rect x="265" y="150" width="180" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="355" y="174" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Test Suite - Node v20
            </text>

            {/* Parallel Node 3: Test Node 22 */}
            <rect x="265" y="210" width="180" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="355" y="234" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Test Suite - Node v22
            </text>

            {/* Connectors combining */}
            <path d="M 445 110 Q 500 110 545 150" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />
            <path d="M 445 170 H 545" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />
            <path d="M 445 230 Q 500 230 545 190" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />

            {/* Combined Step Node */}
            <rect x="555" y="145" width="100" height="50" fill="#000000" stroke="#eab308" strokeWidth="1.5" />
            <text x="605" y="174" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Build &amp; Package
            </text>
            <text x="605" y="187" fill="#eab308" fontSize="8" fontFamily="var(--font-sans)" textAnchor="middle" fontWeight="bold">
              YELLOW ON WARNING
            </text>

            {/* Final connector */}
            <path d="M 655 170 H 695" fill="none" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow-gray)" />

            {/* Deploy Step Node */}
            <rect x="705" y="145" width="70" height="50" fill="#000000" stroke="#10b981" strokeWidth="1.5" />
            <text x="740" y="174" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Release
            </text>
            <text x="740" y="187" fill="#10b981" fontSize="8" fontFamily="var(--font-sans)" textAnchor="middle" fontWeight="bold">
              COMPLETE
            </text>
          </svg>
        </div>

        {/* Post-diagram explanation text matching Render Documentation style */}
        <div className="mt-8 space-y-4 text-sm text-zinc-300 leading-relaxed font-sans">
          <p>
            When a workflow run executes, ActionScope monitors the dependencies between jobs in real-time. If a single job node encounters warnings (e.g. build size limit exceeded), it glows <span className="text-yellow-400 font-semibold">yellow</span> while continuing downstream actions.
          </p>
          <p>
            If a parent step fails, ActionScope halts the dependent path, marks subsequent children as skipped, and captures error stack logs instantly. This prevents wasting runner hours on builds bound to fail.
          </p>
        </div>

      </div>
    </section>
  )
}
