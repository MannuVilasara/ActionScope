'use client'

import React from 'react'
import Link from 'next/link'
import { AuthCard } from '../../components/auth-card'

export default function AuthPage() {
    return (
        <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col justify-between p-6 md:p-12 selection:bg-white selection:text-black bg-grid-pattern">
            
            {/* Corner Ambient Glows (Homepage Theme) */}
            <div className="absolute top-[10%] left-[10%] w-[35%] h-[35%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none z-0" />
            <div className="absolute bottom-[10%] right-[10%] w-[35%] h-[35%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none z-0" />

            {/* Top Header Row / Mini-Navbar Brand */}
            <div className="w-full flex items-center justify-between z-10 border-b border-zinc-900/40 pb-4 max-w-7xl mx-auto">
                <Link href="/">
                    <div className="flex items-center gap-2 group cursor-pointer">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="text-white group-hover:rotate-3 transition-transform duration-200"
                        >
                            <circle cx="7" cy="12" r="5" />
                            <circle cx="17" cy="12" r="5" className="opacity-90" />
                            <path d="M7 7h10v10H7z" className="opacity-95" />
                        </svg>
                        <span className="font-sans text-sm font-black tracking-tight text-white">
                            ActionScope
                        </span>
                    </div>
                </Link>

                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-white font-mono text-[10px] uppercase tracking-widest transition-colors duration-200"
                >
                    <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                    <span>Back to Home</span>
                </Link>
            </div>

            {/* Centered Login Card */}
            <AuthCard />

            {/* Footer Legal Disclaimers */}
            <div className="w-full text-center z-10 font-mono text-[9px] text-zinc-650 uppercase tracking-wider max-w-7xl mx-auto border-t border-zinc-900/40 pt-4">
                By signing in, you agree to our{' '}
                <a
                    href="#terms"
                    className="underline text-zinc-550 hover:text-white transition-colors duration-200"
                >
                    Terms
                </a>{' '}
                and{' '}
                <a
                    href="#privacy"
                    className="underline text-zinc-550 hover:text-white transition-colors duration-200"
                >
                    Privacy Policy
                </a>
                .
            </div>
        </div>
    )
}
