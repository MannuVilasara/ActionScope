'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useUserStore } from '../store/useUserStore'

export const Navbar = () => {
  const { user, isAuthenticated, clearUser } = useUserStore()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;'
    clearUser()
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    fetch(`${baseUrl}/api/v1/auth/logout`, { credentials: 'include' })
      .finally(() => {
        window.location.reload()
      })
  }

  const showUser = mounted && isAuthenticated && user

  const leftRoutes = [
    { label: 'Product', href: '/#features' },
    { label: 'Developers', href: '/#architecture' },
    { label: 'Solutions', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Company', href: '/#about' }
  ]

  return (
    <header className="sticky top-0 z-50 w-full flex flex-col">
      {/* Top Banner: Render style green-teal-purple gradient */}
      <div className="w-full bg-gradient-to-r from-[#170535] via-[#0b543e] to-[#66e2a7] py-2.5 px-4 flex items-center justify-center gap-3 text-center text-white border-b border-zinc-900/40 select-none">
        <span className="font-sans text-[11px] font-semibold tracking-wide">
          Join us for ActionScope's summer release event in SF
        </span>
        <a
          href="#event"
          className="inline-flex items-center gap-1 bg-black hover:bg-zinc-900 text-white font-sans text-[10px] font-bold px-3 py-1 rounded transition-colors duration-200"
        >
          Get your ticket
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="ml-0.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </a>
      </div>

      {/* Main Navbar */}
      <div className="w-full bg-[#0a0a0c]/95 border-b border-zinc-900/60 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center justify-between">
          
          {/* Left Side: Logo & Navigation */}
          <div className="flex items-center gap-10">
            {/* Brand Logo */}
            <Link href="/">
              <div className="flex items-center gap-2 group cursor-pointer">
                {/* Folded ribbon/connector circle SVG */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white group-hover:rotate-3 transition-transform duration-200"
                >
                  <circle cx="7" cy="12" r="5" />
                  <circle cx="17" cy="12" r="5" className="opacity-90" />
                  <path d="M7 7h10v10H7z" className="opacity-95" />
                </svg>
                <span className="font-sans text-[17px] font-black tracking-tight text-white">
                  ActionScope
                </span>
              </div>
            </Link>

            {/* Left Nav routes (Desktop Only) */}
            <nav className="hidden md:flex items-center gap-6">
              {leftRoutes.map((route, idx) => (
                <Link
                  key={idx}
                  href={route.href}
                  className="font-sans text-[13px] font-medium text-zinc-400 hover:text-white transition-colors duration-150"
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Side: Contact, Auth status & CTA */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/#contact"
              className="font-sans text-[13px] font-medium text-zinc-400 hover:text-white transition-colors duration-150"
            >
              Contact
            </Link>

            {showUser ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 rounded bg-zinc-900/40 border border-zinc-850 py-1 pl-1 pr-3">
                  {user.avatar_url && (
                    <img
                      src={user.avatar_url}
                      alt={user.username}
                      className="h-5 w-5 rounded-full border border-zinc-800 bg-zinc-950"
                    />
                  )}
                  <span className="font-mono text-[10px] text-zinc-300">{user.username}</span>
                </div>
                <Link
                  href="/dashboard"
                  className="bg-white hover:bg-zinc-200 text-black text-xs font-bold px-4 py-2 rounded transition-colors duration-200 shadow-sm"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="font-sans text-[13px] font-medium text-zinc-400 hover:text-white transition-colors duration-150"
                >
                  Log out
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="bg-white hover:bg-zinc-200 text-black text-xs font-bold px-4 py-2 rounded transition-colors duration-200 shadow-sm"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Hamburger Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <line x1="18" y1="6" x2="6" y2="18" />
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-[#0a0a0c] border-b border-zinc-900 py-6 px-6 flex flex-col space-y-4">
          {leftRoutes.map((route, idx) => (
            <Link
              key={idx}
              href={route.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-sans text-sm font-medium text-zinc-400 hover:text-white transition-colors py-1"
            >
              {route.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="font-sans text-sm font-medium text-zinc-400 hover:text-white transition-colors py-1"
          >
            Contact
          </Link>

          <hr className="border-zinc-900 my-2" />

          {showUser ? (
            <div className="flex flex-col space-y-3 pt-2">
              <div className="flex items-center gap-2 rounded bg-zinc-900/30 border border-zinc-850 py-1.5 px-3 self-start">
                {user.avatar_url && (
                  <img
                    src={user.avatar_url}
                    alt={user.username}
                    className="h-5 w-5 rounded-full border border-zinc-800"
                  />
                )}
                <span className="font-mono text-xs text-zinc-300">{user.username}</span>
              </div>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-white hover:bg-zinc-200 text-black text-xs font-bold py-2.5 rounded text-center transition-colors"
              >
                Dashboard
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleLogout()
                }}
                className="text-left font-sans text-sm font-medium text-zinc-400 hover:text-white transition-colors py-1"
              >
                Log out
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-white hover:bg-zinc-200 text-black text-xs font-bold py-2.5 rounded text-center transition-colors shadow-sm"
            >
              Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
