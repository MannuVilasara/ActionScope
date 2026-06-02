'use client'

import React, { useState } from 'react'

export const HowItWorks = () => {
  const [activePipelineStep, setActivePipelineStep] = useState(0)

  const steps = [
    {
      title: 'GitHub Webhooks',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-350">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        </svg>
      ),
      tag: 'INGEST',
      desc: 'Action events like workflow_run and workflow_job are pushed securely to our API endpoints.'
    },
    {
      title: 'Redis Queue Buffer',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-350">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      ),
      tag: 'QUEUE',
      desc: 'Redis-backed Asynq workers buffer log ingestion bursts, parsing pipeline structures in Go worker pools.'
    },
    {
      title: 'S3 Log Storage',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-350">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      ),
      tag: 'COMPRESS',
      desc: 'Logs are gzipped and streamed to secure S3 object buckets, keeping historical logs compressed by 93%.'
    },
    {
      title: 'Real-time Client',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-350">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M21 12H3" />
          <path d="M12 3v18" />
        </svg>
      ),
      tag: 'OBSERVE',
      desc: 'UI fetches databases and reads S3 compressed log segments in real-time with WebSockets.'
    }
  ]

  const infraCards = [
    { title: 'WebSocket Logs', desc: 'Real-time stdout log piping down to the millisecond.' },
    { title: 'DAG Parser', desc: 'Converts chaotic YAML matrix arrays into interactive pipeline DAGs.' },
    { title: 'Asynq Worker Queues', desc: 'Go concurrency handles ingestion load spikes without package loss.' },
    { title: 'AI Failure Diagnosis', desc: 'Explain pipeline errors instantly with pre-trained AI logs analysis.' },
    { title: 'Slack & Discord Webhooks', desc: 'Immediate notification dispatch when critical CI builds fail.' },
    { title: 'OAuth 2.0 Auth', desc: 'Scoped authorization with GitHub without saving credentials.' },
    { title: 'Collaboration Workspace', desc: 'Invite developers, share workflow views, and build together.' },
    { title: 'Performance Stats API', desc: 'Query build durations and historical metrics directly.' }
  ]

  const securityCards = [
    { title: 'OAuth Security', desc: 'Zero persistence of GitHub user password credentials.' },
    { title: 'TLS 1.3 Transport', desc: 'Encrypted telemetry payloads between GitHub APIs and workers.' },
    { title: 'Isolated Workspace Logs', desc: 'Access control ensures only authenticated developers see logs.' },
    { title: 'Secure S3 Buckets', desc: 'Compliant gzipped logs encrypted at rest on AWS S3 / MinIO.' },
    { title: 'Dedicated Redis Threads', desc: 'Workflows processed in isolated threads to prevent logs leaks.' },
    { title: 'Audit Logs Tracking', desc: 'Track workspace access, team invites, and token rotations.' }
  ]

  return (
    <section id="architecture" className="w-full bg-black py-16 md:py-24 overflow-hidden border-t border-zinc-900/80">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Under the hood */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">
            How ActionScope Works
          </h3>
          <p className="mt-3 text-zinc-400 text-sm max-w-md mx-auto leading-relaxed font-sans">
            From webhook emission to dashboard rendering, see how telemetry flows through our stack.
          </p>
        </div>

        {/* Pipeline Horizontal Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative items-stretch mb-24">
          {steps.map((step, idx) => {
            const isActive = activePipelineStep === idx
            return (
              <div
                key={idx}
                onClick={() => setActivePipelineStep(idx)}
                className={`relative flex flex-col justify-between p-5 rounded-xl border transition-all duration-300 cursor-pointer shadow-md ${
                  isActive
                    ? 'border-zinc-500 bg-zinc-900/20 shadow-white/5'
                    : 'border-zinc-900 bg-zinc-950/20 hover:border-zinc-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded border border-zinc-900 bg-zinc-950/60 shadow-inner">
                      {step.icon}
                    </div>
                    <span className="font-mono text-[7px] uppercase tracking-wider text-zinc-550 bg-zinc-900/50 px-2 py-0.5 border border-zinc-850 rounded">
                      {step.tag}
                    </span>
                  </div>

                  <h4 className={`font-mono text-xs font-bold tracking-wider uppercase ${isActive ? 'text-white' : 'text-zinc-400'}`}>
                    {step.title}
                  </h4>
                  <p className="mt-2 text-xs text-zinc-550 leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>

                {/* Connectors */}
                {idx < 3 && (
                  <div className="hidden md:block absolute top-[2rem] right-[-1.2rem] w-6 h-0.5 bg-zinc-900 overflow-hidden pointer-events-none z-10">
                    <div className="h-full w-3 bg-gradient-to-r from-zinc-700 to-zinc-400 animate-beam-flow"></div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Section 2: Intuitive Infrastructure designed for builders */}
        <div className="border-t border-zinc-900/80 pt-16 mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl tracking-tight leading-tight">
              Intuitive infrastructure,
              <br />
              designed for builders
            </h3>
            <p className="mt-3 text-zinc-550 text-xs font-mono uppercase tracking-widest">
              High-performance utilities built with Go and React
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {infraCards.map((card, idx) => (
              <div
                key={idx}
                className="glass-card rounded-xl p-5 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-1 w-1 rounded-full bg-zinc-400 mb-3 shadow-glow shadow-white/30"></div>
                  <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Stay secure and resilient by default */}
        <div className="border-t border-zinc-900/80 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl tracking-tight leading-tight">
              Stay secure and
              <br />
              resilient by default
            </h3>
            <p className="mt-3 text-zinc-550 text-xs font-mono uppercase tracking-widest">
              Zero compromises on developer workspace safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {securityCards.map((card, idx) => (
              <div
                key={idx}
                className="glass-card rounded-xl p-5 hover:border-zinc-850 hover:bg-zinc-950/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-0.5 w-3 bg-zinc-500 mb-3 rounded-full"></div>
                  <h4 className="font-mono text-xs font-bold text-zinc-200 uppercase tracking-wider">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
