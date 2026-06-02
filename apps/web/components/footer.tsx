'use client'

import React from 'react'
import Link from 'next/link'

export const Footer = () => {
  return (
    <footer className="w-full bg-black text-zinc-500 font-sans border-t border-zinc-900/60 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Upper Footer: Multi-column Links */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-zinc-900/60 mb-10">
          
          {/* Column 1: Brand & Info (Spans 2 columns on medium & up) */}
          <div className="col-span-2 flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
              </svg>
              <span className="font-sans text-sm font-black text-white tracking-tight uppercase">
                ActionScope
              </span>
            </div>
            
            <p className="text-xs text-zinc-450 leading-relaxed max-w-xs font-sans">
              High definition observability for continuous integration. Trace runs, analyze logs, and optimize developer pipelines instantly.
            </p>

            {/* Live Indicator */}
            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                System Operational
              </span>
            </div>
          </div>

          {/* Column 2: Features */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300">
              Features
            </h5>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <Link href="#features" className="hover:text-white transition-colors duration-250">
                  Live Log Pipes
                </Link>
              </li>
              <li>
                <Link href="#features" className="hover:text-white transition-colors duration-250">
                  DAG Parser
                </Link>
              </li>
              <li>
                <Link href="#features" className="hover:text-white transition-colors duration-250">
                  AI Diagnosis
                </Link>
              </li>
              <li>
                <Link href="#features" className="hover:text-white transition-colors duration-250">
                  Queue Telemetry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300">
              Resources
            </h5>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <Link href="#docs" className="hover:text-white transition-colors duration-250">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#solutions" className="hover:text-white transition-colors duration-250">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="#developers" className="hover:text-white transition-colors duration-250">
                  Developers
                </Link>
              </li>
              <li>
                <Link href="#dashboard" className="hover:text-white transition-colors duration-250">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300">
              Company
            </h5>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <Link href="#about" className="hover:text-white transition-colors duration-250">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition-colors duration-250">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/MannuVilasara/ActionScope"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-250"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-white transition-colors duration-250">
                  Pricing Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300">
              Legal
            </h5>
            <ul className="space-y-2 font-sans text-xs">
              <li>
                <Link href="#privacy" className="hover:text-white transition-colors duration-250">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#terms" className="hover:text-white transition-colors duration-250">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#security" className="hover:text-white transition-colors duration-250">
                  Security Info
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Footer: Meta, Copyright & Versioning */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-[11px] text-zinc-550 font-sans">
            &copy; {new Date().getFullYear()} ActionScope Inc. High-performance CI orchestration.
          </span>

          <div className="flex items-center gap-3 font-mono text-[9px] text-zinc-500 uppercase tracking-widest bg-zinc-950 px-3 py-1 rounded border border-zinc-900/60">
            <span>v4.2.0-stable</span>
            <span className="text-zinc-800">•</span>
            {/* Globe Icon */}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span className="text-zinc-800">•</span>
            {/* Terminal Icon */}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-600">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </div>
        </div>

      </div>
    </footer>
  )
}
