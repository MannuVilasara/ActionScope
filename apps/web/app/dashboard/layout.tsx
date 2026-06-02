'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useUserStore } from '../../store/useUserStore'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, clearUser } = useUserStore()
  const router = useRouter()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/auth')
    }
  }, [mounted, isAuthenticated, router])

  const handleLogout = () => {
    document.cookie = 'token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;'
    clearUser()
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'
    fetch(`${baseUrl}/api/v1/auth/logout`, { credentials: 'include' })
      .finally(() => {
        window.location.reload()
      })
  }

  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono text-xs">
        [ LOADING_SESSION... ]
      </div>
    )
  }

  const sidebarCategories = [
    {
      items: [
        { id: 'projects', label: 'Projects', href: '/dashboard/projects', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
          </svg>
        )},
        { id: 'runs', label: 'Workflow Runs', href: '/dashboard/runs', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        )},
        { id: 'observability', label: 'Observability', href: '/dashboard/observability', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M12 6v6l4 2" />
          </svg>
        )},
        { id: 'webhooks', label: 'Webhooks', href: '/dashboard/webhooks', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><path d="M18 9v6" /><path d="M9 6h6" />
          </svg>
        )}
      ]
    },
    {
      title: 'WORKSPACE',
      items: [
        { id: 'billing', label: 'Billing', href: '/dashboard/billing', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        )},
        { id: 'settings', label: 'Settings', href: '/dashboard/settings', icon: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        )}
      ]
    }
  ]

  const bottomLinks = [
    { label: 'Changelog', href: '#changelog' },
    { label: 'Invite a friend', href: '#invite' },
    { label: 'Contact support', href: '#support' },
    { label: 'ActionScope Status', href: '#status' }
  ]

  return (
    <div className="min-h-screen bg-black text-white flex font-sans antialiased overflow-hidden">
      <aside className="w-[260px] bg-[#09090b] border-r border-zinc-900 flex flex-col justify-between shrink-0 h-screen sticky top-0 select-none">
        <div className="flex flex-col overflow-y-auto">
          <div className="px-6 py-5 flex items-center justify-between border-b border-zinc-900/60">
            <Link href="/" className="flex items-center gap-2 group">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                <circle cx="7" cy="12" r="5" />
                <circle cx="17" cy="12" r="5" className="opacity-90" />
                <path d="M7 7h10v10H7z" className="opacity-95" />
              </svg>
              <span className="text-[14px] font-black tracking-tight text-white uppercase font-sans">
                ActionScope
              </span>
            </Link>
          </div>

          <nav className="p-3.5 space-y-5">
            {sidebarCategories.map((cat, idx) => (
              <div key={idx} className="space-y-1">
                {cat.title && (
                  <h4 className="px-2.5 font-mono text-[9px] font-bold uppercase tracking-widest text-zinc-600 mb-1.5">
                    {cat.title}
                  </h4>
                )}
                <div className="space-y-0.5">
                  {cat.items.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-sm text-[13px] font-medium transition-colors ${isActive
                            ? 'bg-[#3b0764] text-white font-semibold'
                            : 'text-zinc-400 hover:bg-zinc-900/50 hover:text-white'
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {item.icon}
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col border-t border-zinc-900 bg-[#070709] p-3.5">
          <div className="space-y-1 pb-3 border-b border-zinc-900/60 mb-3">
            {bottomLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="block px-2.5 py-1 text-[11px] text-zinc-550 hover:text-zinc-300 transition-colors font-sans"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between px-2.5">
            <div className="flex items-center gap-2">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={user.username}
                  className="h-6 w-6 rounded-full border border-zinc-800 bg-zinc-950"
                />
              ) : (
                <div className="h-6 w-6 rounded-full bg-zinc-850 flex items-center justify-center text-[10px] font-bold text-zinc-300 border border-zinc-800">
                  U
                </div>
              )}
              <span className="font-mono text-[10px] text-zinc-450 max-w-[100px] truncate">
                {user?.username || 'developer'}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="text-[10px] font-sans text-zinc-500 hover:text-white transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 bg-black overflow-y-auto h-screen flex flex-col">
        {children}
      </main>
    </div>
  )
}
