'use client'

import React, { useState } from 'react'
import { toast } from 'sonner'

export default function SettingsPage() {
  const [tokens, setTokens] = useState([
    { id: 'tok-1', name: 'Keshav\'s MacBook Pro', token: 'as_tok_4e9b...f3c9', created: '2026-05-18' },
    { id: 'tok-2', name: 'Production Daemon', token: 'as_tok_1a0c...e77d', created: '2026-06-01' }
  ])
  const [tokenName, setTokenName] = useState('')
  const [generatedToken, setGeneratedToken] = useState<string | null>(null)

  const [slackUrl, setSlackUrl] = useState('https://hooks.slack.com/services/t000/b000/xxxx')
  const [discordUrl, setDiscordUrl] = useState('')
  const [notifyOnFail, setNotifyOnFail] = useState(true)

  const handleGenerateToken = (e: React.FormEvent) => {
    e.preventDefault()
    if (!tokenName) return

    const randomHex = Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
    const tokenVal = `as_tok_${randomHex}`
    const displayToken = `${tokenVal.slice(0, 11)}...${tokenVal.slice(-4)}`

    setTokens([
      ...tokens,
      { id: `tok-${Date.now()}`, name: tokenName, token: displayToken, created: new Date().toISOString().split('T')[0] }
    ])
    setGeneratedToken(tokenVal)
    setTokenName('')
    toast.success('CLI Token generated successfully!')
  }

  const handleDeleteToken = (id: string) => {
    setTokens(tokens.filter(t => t.id !== id))
    toast.success('Token revoked')
  }

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Notification preferences updated')
  }

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-8 bg-black bg-grid-pattern min-h-screen">
      <div className="border-b border-zinc-900 pb-6">
        <h1 className="text-xl font-bold text-white font-sans">Workspace Settings</h1>
        <p className="text-xs text-zinc-550 mt-1">Configure CLI credentials, external webhooks, and account status.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-450 font-bold">Personal Access Tokens</h3>
              <p className="text-xs text-zinc-500 mt-1">Generate tokens to authenticate via the ActionScope CLI tool.</p>
            </div>

            {generatedToken && (
              <div className="border border-purple-900 bg-[#3b0764]/10 p-4 rounded text-xs font-mono text-white relative">
                <div className="absolute top-0 right-0 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
                <div className="flex items-center justify-between text-[10px] text-purple-400 mb-2 uppercase font-bold">
                  <span>New Token Generated - Copy this value now</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedToken)
                      toast.success('Token copied to clipboard')
                    }}
                    className="underline hover:text-white"
                  >
                    Copy Token
                  </button>
                </div>
                <div className="bg-black/60 p-2.5 rounded border border-purple-950/40 select-all font-semibold break-all text-purple-200">
                  {generatedToken}
                </div>
              </div>
            )}

            <form onSubmit={handleGenerateToken} className="flex items-center gap-3">
              <input
                type="text"
                required
                placeholder="Token label (e.g. CI Daemon)"
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
                className="flex-1 bg-black border border-zinc-900 rounded p-2.5 text-xs text-zinc-300 focus:outline-none focus:border-zinc-700"
              />
              <button
                type="submit"
                className="bg-white hover:bg-zinc-200 text-black font-mono text-xs font-bold px-4 py-2.5 rounded-sm transition-colors cursor-pointer"
              >
                Generate Token
              </button>
            </form>

            <div className="border border-zinc-900 bg-zinc-950/20 rounded divide-y divide-zinc-900/60 font-mono text-xs">
              {tokens.map((tok) => (
                <div key={tok.id} className="flex items-center justify-between p-3.5">
                  <div className="space-y-0.5">
                    <span className="font-bold text-zinc-250 block">{tok.name}</span>
                    <span className="text-[10px] text-zinc-550 mr-4">{tok.token}</span>
                    <span className="text-[9px] text-zinc-600">Created: {tok.created}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteToken(tok.id)}
                    className="text-zinc-650 hover:text-rose-500 transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-rose-500 font-bold">Danger Zone</h3>
              <p className="text-xs text-zinc-500 mt-1">Irreversible administrative actions for this workspace.</p>
            </div>
            <div className="border border-rose-950/40 bg-rose-950/5 p-4 rounded flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-zinc-200 block">Delete workspace account</span>
                <span className="text-[10px] text-zinc-550">Disconnect all repositories and wipe diagnostic telemetry logs.</span>
              </div>
              <button
                onClick={() => {
                  const check = window.confirm('Are you sure you want to permanently delete your ActionScope account?')
                  if (check) toast.error('Account deletion is not enabled in demo mode.')
                }}
                className="border border-rose-900 hover:bg-rose-950/20 text-rose-500 px-4 py-2 text-xs font-bold font-mono rounded-sm transition-colors cursor-pointer"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 border border-zinc-900 bg-[#0c0c0e]/95 p-6 rounded-lg space-y-6">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-450 font-bold">Notification Targets</h3>
            <p className="text-xs text-zinc-500 mt-1">Configure Slack and Discord event alerts for pipeline runs.</p>
          </div>

          <form onSubmit={handleSaveNotifications} className="space-y-4">
            <div className="flex flex-col space-y-1.5">
              <label className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Slack Webhook URL</label>
              <input
                type="text"
                placeholder="e.g. https://hooks.slack.com/services/..."
                value={slackUrl}
                onChange={(e) => setSlackUrl(e.target.value)}
                className="bg-black border border-zinc-900 rounded p-2.5 text-xs text-zinc-300 focus:outline-none"
              />
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">Discord Webhook URL</label>
              <input
                type="text"
                placeholder="e.g. https://discord.com/api/webhooks/..."
                value={discordUrl}
                onChange={(e) => setDiscordUrl(e.target.value)}
                className="bg-black border border-zinc-900 rounded p-2.5 text-xs text-zinc-300 focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-3.5 text-xs text-zinc-450 cursor-pointer py-1 select-none">
              <input
                type="checkbox"
                checked={notifyOnFail}
                onChange={(e) => setNotifyOnFail(e.target.checked)}
                className="accent-purple-650 rounded bg-zinc-950 border-zinc-900"
              />
              <span>Only trigger alerts on pipeline failure events</span>
            </label>

            <button
              type="submit"
              className="w-full bg-white hover:bg-zinc-200 text-black font-mono text-xs font-bold py-2.5 rounded-sm transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
