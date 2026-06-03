'use client'

import React from 'react'
import { Server } from 'lucide-react'

export const ProductIngestFlow = () => {
  return (
    <section className="relative w-full bg-black py-16 border-b border-zinc-900/60 font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        
        {/* Title and Header matching Render Documentation style */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-2">
            <div className="bg-purple-950/20 border border-purple-900/40 rounded p-1.5 text-purple-400">
              <Server className="h-4 w-4" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold">
              Telemetry Ingestion Architecture
            </span>
          </div>
          
          <h2 className="text-3xl font-extrabold text-white tracking-tight font-heading">
            Event-Driven Queue Ingestion
          </h2>
          <p className="text-zinc-200 text-base leading-relaxed max-w-3xl">
            ActionScope utilizes an asynchronous, event-driven queue model. Incoming GitHub webhook payloads are validated by the HTTP receiver, immediately queued as tasks, and processed asynchronously by specialized workers.
          </p>
        </div>

        {/* Render Documentation Style SVG Diagram */}
        <div className="bg-[#050505] border border-zinc-900 rounded-xl p-6 md:p-8 flex items-center justify-center overflow-x-auto select-none">
          <svg width="100%" height="320" viewBox="0 0 800 320" className="min-w-[700px] overflow-visible">
            <defs>
              <marker
                id="arrow"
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

            {/* Ingest trigger: GitHub */}
            <rect x="15" y="135" width="90" height="50" rx="25" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="60" y="164" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              GitHub
            </text>
            <text x="60" y="176" fill="#a1a1aa" fontSize="8" fontFamily="var(--font-sans)" textAnchor="middle">
              Webhooks
            </text>

            {/* Dashed line 1 */}
            <path d="M 105 160 L 140 160" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />

            {/* Webhook Receiver (API HTTP layer) */}
            <rect x="145" y="130" width="120" height="60" fill="#000000" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="205" y="160" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Webhook Receiver
            </text>
            <text x="205" y="173" fill="#3b82f6" fontSize="8" fontFamily="var(--font-sans)" textAnchor="middle" fontWeight="bold">
              API / HTTP 200
            </text>

            {/* Dashed line 2 */}
            <path d="M 265 160 L 305 160" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />

            {/* Hexagon: Redis Task Queue */}
            <polygon
              points="355,120 395,140 395,180 355,200 315,180 315,140"
              fill="#000000"
              stroke="#eab308"
              strokeWidth="1.5"
            />
            <text x="355" y="155" fill="#ffffff" fontSize="10" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Task Queue
            </text>
            <text x="355" y="170" fill="#eab308" fontSize="9" fontFamily="var(--font-sans)" textAnchor="middle" fontWeight="bold">
              Redis / Asynq
            </text>

            {/* Dashed line 3 */}
            <path d="M 395 160 L 465 160" stroke="#3f3f46" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />

            {/* Worker Container Box */}
            <rect x="475" y="30" width="310" height="260" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="630" y="55" fill="#ffffff" fontSize="12" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Asynchronous Processing Workers
            </text>

            {/* Worker 1: Workflow */}
            <rect x="495" y="70" width="270" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="630" y="94" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Workflow Processor (durations, stats)
            </text>

            {/* Worker 2: Job */}
            <rect x="495" y="120" width="270" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="630" y="144" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Job Processor (steps, dependencies)
            </text>

            {/* Worker 3: Log */}
            <rect x="495" y="170" width="270" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="630" y="194" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Log Processor (ANSI parsing, storage)
            </text>

            {/* Worker 4: Analytics */}
            <rect x="495" y="220" width="270" height="40" fill="#000000" stroke="#a855f7" strokeWidth="1.5" />
            <text x="630" y="244" fill="#ffffff" fontSize="11" fontFamily="var(--font-heading)" textAnchor="middle" fontWeight="bold">
              Analytics Processor (flaky tests, trends)
            </text>
          </svg>
        </div>

        {/* Post-diagram explanation text matching Render Documentation style */}
        <div className="mt-8 space-y-4 text-sm text-zinc-300 leading-relaxed font-sans">
          <p>
            By separating HTTP event reception from data computation, ActionScope remains highly available even during heavy burst rates. The Webhook Receiver validates signature integrity, stores metadata, and immediately pushes tasks to the Redis/Asynq queue before returning an HTTP 200 response to GitHub.
          </p>
          <p>
            Dedicated processors pull tasks from the queue asynchronously to update run tables, compress and archive build logs to object storage (like S3 or MinIO), and stream state updates to connected clients using a WebSocket hub.
          </p>
        </div>

      </div>
    </section>
  )
}
