'use client'

import React, { useState } from 'react'
import { useUserStore } from '../../store/useUserStore'
import { toast } from 'sonner'

export const ConfigAppPanel = () => {
  const { user } = useUserStore()
  const [copied, setCopied] = useState(false)
  const [checking, setChecking] = useState(false)

  const isConfigured = user && user.github_installation_id !== null
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'

  const handleCopy = () => {
    navigator.clipboard.writeText('npm install -g @actionscope/cli && actionscope login')
    setCopied(true)
    toast.success('CLI command copied to clipboard')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleConfigure = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (!user) {
      toast.error('You must be logged in to configure GitHub')
      return
    }

    setChecking(true)
    try {
      const res = await fetch(`${baseUrl}/api/v1/repositories`, {
        method: 'GET',
        credentials: 'include',
      })

      if (!res.ok) {
        throw new Error('Failed to retrieve repositories')
      }

      const repos = await res.json()
      const repoCount = repos ? repos.length : 0

      if (user.plan === 'free' && repoCount >= 5) {
        toast.error('Free limit exceeded. Add billing to continue.', {
          description: 'You have reached the maximum of 5 repositories allowed on the free plan.',
        })
        return
      }

      toast.success('Redirecting to GitHub App configuration...')
      window.open('https://github.com/apps/actionscope-local/installations/new', '_blank', 'noopener,noreferrer')
    } catch (err) {
      console.error(err)
      toast.error('Failed to verify repository limit. Please try again.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="w-full flex flex-col space-y-6">
      {isConfigured ? (
        <>
          {/* GitHub Connected Card */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 backdrop-blur-sm">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
              [ GitHub App Status ]
            </span>
            <h3 className="mt-3 text-lg font-bold text-white font-mono uppercase">
              App Connected Successfully
            </h3>
            <p className="mt-2 text-xs text-zinc-400 font-mono leading-relaxed">
              ActionScope is linked to your GitHub account (ID: {user.github_installation_id}). We are receiving real-time webhook payloads for all active repositories.
            </p>
          </div>

          {/* CLI Instructions Card (similar to Vercel plugin copy-box in screenshot) */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 backdrop-blur-sm">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
              [ ActionScope CLI Tool ]
            </span>
            <h3 className="mt-3 text-lg font-bold text-white font-mono uppercase">
              Install Developer CLI
            </h3>
            <p className="mt-2 text-xs text-zinc-400 font-mono leading-relaxed">
              Trigger repository runs, stream logs, and check CI pipeline health directly from your local terminal.
            </p>

            <div className="mt-6 rounded-lg border border-zinc-900 bg-black p-4 relative font-mono text-xs text-white">
              <div className="flex items-center justify-between text-[10px] text-zinc-500 border-b border-zinc-900 pb-2 mb-3 uppercase tracking-wider">
                <span>Bash / Zsh Console</span>
                <button
                  onClick={handleCopy}
                  className="hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {copied ? '[ Copied! ]' : '[ Copy ]'}
                </button>
              </div>
              <div className="text-zinc-300">
                <span className="text-zinc-600">$</span> npm install -g @actionscope/cli
                <br />
                <span className="text-zinc-600">$</span> actionscope login
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Configuration Prompt Card */
        <div className="rounded-xl border border-white bg-zinc-950 p-6 shadow-lg shadow-white/5 relative">
          <div className="absolute -top-3 right-6 rounded-full border border-white bg-white px-3 py-0.5 font-mono text-[9px] font-bold uppercase text-black">
            Action Required
          </div>

          <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
            [ Integration Missing ]
          </span>
          <h3 className="mt-3 text-lg font-bold text-white font-mono uppercase">
            Configure GitHub App
          </h3>
          <p className="mt-2 text-xs text-zinc-400 font-mono leading-relaxed">
            ActionScope needs access to list your repositories and capture workflow webhook events. Click below to install and authorize the app on your account.
          </p>

          <div className="mt-6">
            <button
              onClick={handleConfigure}
              disabled={checking}
              className="block w-full rounded-lg bg-white py-3 text-center font-mono text-xs font-bold text-black hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {checking ? 'Checking limits...' : 'Configure ActionScope'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
