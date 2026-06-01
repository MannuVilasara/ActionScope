'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useUserStore } from '../store/useUserStore'

export const Navbar = () => {
  const { user, isAuthenticated, clearUser } = useUserStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(false)
    setMounted(true)
  }, [])

  const handleLogout = () => {
    // Clear cookie
    document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;'
    // Clear store
    clearUser()
    // Call backend logout
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    fetch(`${baseUrl}/api/v1/auth/logout`, { credentials: 'include' })
      .finally(() => {
        window.location.reload()
      })
  }

  const showUser = mounted && isAuthenticated && user

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4 md:px-8">
      <div className="mx-auto max-w-7xl flex items-center justify-between rounded-full border border-zinc-800 bg-black/60 px-6 py-3 backdrop-blur-md">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="4" />
            <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
            <line x1="19.07" y1="4.93" x2="14.83" y2="9.17" />
            <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
            <line x1="9.17" y1="14.83" x2="4.93" y2="19.07" />
          </svg>
          <span className="font-mono text-base font-bold tracking-wider text-white">
            ActionScope
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-400">
          <a
            href="#features"
            className="rounded-full px-4 py-1.5 hover:text-white transition-colors duration-200"
          >
            Features
          </a>
          <span className="text-zinc-800">/</span>
          <a
            href="#architecture"
            className="rounded-full px-4 py-1.5 hover:text-white transition-colors duration-200"
          >
            Architecture
          </a>
          <span className="text-zinc-800">/</span>
          <a
            href="#pricing"
            className="rounded-full px-4 py-1.5 hover:text-white transition-colors duration-200"
          >
            Pricing
          </a>
          <span className="text-zinc-800">/</span>
          <a
            href="#docs"
            className="rounded-full px-4 py-1.5 hover:text-white transition-colors duration-200"
          >
            Docs
          </a>
        </nav>

        {/* GitHub Auth CTA / User Profile */}
        <div>
          {showUser ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {user.avatar_url && (
                  <img
                    src={user.avatar_url}
                    alt={user.username}
                    className="h-6 w-6 rounded-full border border-zinc-700 bg-zinc-950"
                  />
                )}
                <span className="font-mono text-xs text-zinc-300">{user.username}</span>
              </div>
              <span className="text-zinc-800">/</span>
              <button
                onClick={handleLogout}
                className="font-mono text-xs text-zinc-400 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                Log out
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-1.5 font-mono text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:bg-white hover:text-black transition-all duration-200"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="current-color"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>Log in</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
