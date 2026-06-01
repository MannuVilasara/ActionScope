'use client'

import React from 'react'
import Link from 'next/link'
import { AuthCard } from '../../components/auth-card'

export default function AuthPage() {
    return (
        <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col justify-between p-6 md:p-12 selection:bg-white selection:text-black">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-80  z-0"
                style={{ backgroundImage: 'url("/background-auth.webp")' }}
            />

            {/* Top Header Row / Back Link */}
            <div className="w-full flex items-center justify-between z-10">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors duration-200"
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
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
            <div className="w-full text-center z-10 font-mono text-[9px] text-zinc-600 uppercase tracking-wider">
                By signing in, you agree to our{' '}
                <a
                    href="#terms"
                    className="underline text-zinc-500 hover:text-white transition-colors duration-200"
                >
                    Terms
                </a>{' '}
                and{' '}
                <a
                    href="#privacy"
                    className="underline text-zinc-500 hover:text-white transition-colors duration-200"
                >
                    Privacy Policy
                </a>
                .
            </div>
        </div>
    )
}
