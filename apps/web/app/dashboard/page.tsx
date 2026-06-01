'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUserStore } from '../../store/useUserStore'
import { Navbar } from '../../components/navbar'
import { Footer } from '../../components/footer'
import { DashboardHeader } from '../../components/dashboard/dashboard-header'
import { RepoListPanel } from '../../components/dashboard/repo-list-panel'
import { ConfigAppPanel } from '../../components/dashboard/config-app-panel'

export default function DashboardPage() {
  const { isAuthenticated } = useUserStore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/auth')
    }
  }, [mounted, isAuthenticated, router])

  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono text-xs">
        [ LOADING_SESSION... ]
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black antialiased flex flex-col justify-between">
      <div>
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 w-full">
          <DashboardHeader />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <RepoListPanel />
            </div>
            <div className="lg:col-span-5">
              <ConfigAppPanel />
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
