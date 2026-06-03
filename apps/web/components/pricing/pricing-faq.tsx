'use client'

import React, { useState } from 'react'
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'

export const PricingFaq = () => {
  const faqs = [
    {
      q: 'How does the free tier work?',
      a: 'The free tier is completely free forever. It allows you to connect up to 5 repositories and process 100 workflows per month. We do not ask for a credit card to get started.',
    },
    {
      q: 'What is considered a "Workflow Run"?',
      a: 'A workflow run represents a single GitHub Actions pipeline execution (e.g. triggered by a git push or pull request) that triggers workflow telemetry webhooks into ActionScope.',
    },
    {
      q: 'What happens if I exceed my monthly workflow run limits?',
      a: "If you approach your plan's monthly limit, we will notify you at 80% and 100% capacity. We will not block your telemetry ingestion immediately; instead, we will give you a 7-day grace period to upgrade.",
    },
    {
      q: 'Can I cancel or change my plan later?',
      a: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time directly through your billing settings. Downgrades take effect at the end of the current billing cycle.',
    },
    {
      q: 'Do you offer a self-hosted or on-premise version?',
      a: 'Yes. For large enterprise organizations requiring internal storage or custom security audits, we offer ActionScope Enterprise which can be deployed in your own VPC or S3-compliant environments.',
    },
  ]

  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section className="w-full bg-black py-16 border-b border-zinc-900/60 font-sans">
      <div className="mx-auto max-w-4xl px-4 md:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="flex items-center justify-center gap-2 text-zinc-400">
            <HelpCircle className="h-4 w-4" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 font-bold">
              COMMON QUESTIONS
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-heading">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={idx}
                className="bg-zinc-950/20 border border-zinc-900/60 rounded-lg overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-heading text-sm font-semibold text-white hover:text-purple-300 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-zinc-500 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-zinc-500 shrink-0" />
                  )}
                </button>

                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-2 text-xs text-zinc-400 leading-relaxed font-sans border-t border-zinc-900/40">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
