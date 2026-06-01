'use client'

import React from 'react'

export const Footer = () => {
  return (
    <footer className="w-full px-4 py-12 md:px-8 border-t border-zinc-900 bg-black text-zinc-500 font-mono text-xs">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <svg
            width="18"
            height="18"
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
          </svg>
          <span className="font-bold text-white tracking-wider">ActionScope</span>
        </div>

        {/* Info / Links */}
        <div className="flex flex-wrap justify-center items-center gap-6">
          <a
            href="https://github.com/MannuVilasara/ActionScope"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <span className="text-zinc-800">/</span>
          {/* Monochrome status check */}
          <div className="flex items-center gap-2 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-white animate-pulse"></span>
            <span>System Operational</span>
          </div>
          <span className="text-zinc-800">/</span>
          <a href="#terms" className="hover:text-white transition-colors duration-200">
            Terms of Service
          </a>
          <span className="text-zinc-800">/</span>
          <a href="#privacy" className="hover:text-white transition-colors duration-200">
            Privacy Policy
          </a>
        </div>

        {/* Copyright */}
        <div className="text-zinc-600 text-center md:text-right">
          &copy; {new Date().getFullYear()} ActionScope. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
