'use client'

import React, { useState, useEffect } from 'react'
import { useUserStore } from '../../store/useUserStore'
import { toast } from 'sonner'

interface Repository {
  id: string
  github_repo_id: number
  user_id: string
  name: string
  full_name: string
  description: string | null
  is_private: boolean
  url: string
  synced_at: string
}

interface RepoListPanelProps {
  linkedRepos?: string[]
  onToggleRepo?: (repoName: string) => void
}

export const RepoListPanel = ({ linkedRepos = [], onToggleRepo }: RepoListPanelProps) => {
  const { user } = useUserStore()
  const [repos, setRepos] = useState<Repository[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080'

  const fetchRepos = async () => {
    try {
      const res = await fetch(`${baseUrl}/api/v1/repositories`, {
        method: 'GET',
        credentials: 'include',
      })
      if (res.ok) {
        const data = await res.json()
        setRepos(data || [])
      }
    } catch (err) {
      console.error('Failed to load repositories:', err)
    }
  }

  useEffect(() => {
    fetchRepos()
  }, [])

  const handleSync = async () => {
    setLoading(true)
    setError(null)
    const toastId = toast.loading('Syncing repositories from GitHub...')
    try {
      const res = await fetch(`${baseUrl}/api/v1/github/repositories/sync`, {
        method: 'POST',
        credentials: 'include',
      })

      if (res.status === 402) {
        const data = await res.json()
        const errMsg = data.error || 'Repository limit exceeded. Please upgrade your plan.'
        setError(errMsg)
        toast.error(errMsg, { id: toastId })
        setLoading(false)
        return
      }

      if (res.status === 400) {
        const data = await res.json()
        const errMsg = data.error || 'Please configure the GitHub App first.'
        setError(errMsg)
        toast.error(errMsg, { id: toastId })
        setLoading(false)
        return
      }

      if (!res.ok) {
        throw new Error('Sync failed')
      }

      await fetchRepos()
      toast.success('Repositories synced successfully!', { id: toastId })
    } catch (err) {
      console.error('Sync failed:', err)
      const errMsg = 'An error occurred while syncing repositories. Please check connection.'
      setError(errMsg)
      toast.error(errMsg, { id: toastId })
    } finally {
      setLoading(false)
    }
  }

  const filteredRepos = repos.filter((r) =>
    r.full_name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="w-full flex flex-col space-y-6">
      {/* Import Panel Container */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-6 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold text-white font-mono uppercase tracking-wider">
            Import Git Repository
          </h2>

          <button
            onClick={handleSync}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 font-mono text-xs font-bold text-black hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 animate-spin rounded-full border border-black border-t-transparent"></span>
                Syncing...
              </span>
            ) : (
              'Sync Repositories'
            )}
          </button>
        </div>

        {/* Limit Warning/Error Banner */}
        {error && (
          <div className="mb-6 rounded-lg border border-white bg-zinc-950 p-4 font-mono text-xs text-white flex flex-col gap-2">
            <div className="flex items-center gap-2 font-bold uppercase tracking-wider">
              <span>[ LIMIT_EXCEEDED // EXCEPTION ]</span>
            </div>
            <p className="text-zinc-400">{error}</p>
            {error.includes('limit') && (
              <a
                href="#pricing"
                className="mt-1 underline hover:text-zinc-300 transition-colors font-bold w-fit"
              >
                Upgrade to Pro plan {'->'}
              </a>
            )}
          </div>
        )}

        {/* User context & Search row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
          {/* User selector mock */}
          <div className="flex items-center gap-2 rounded-lg border border-zinc-850 bg-black px-4 py-2 text-zinc-300 font-mono text-xs max-w-xs">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-zinc-500"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span>{user?.username || 'github_user'}</span>
          </div>

          {/* Search box */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search repositories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-black px-4 py-2 font-mono text-xs text-white placeholder-zinc-600 focus:border-zinc-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Repositories list */}
        {filteredRepos.length > 0 ? (
          <div className="border border-zinc-850 rounded-lg overflow-hidden bg-black divide-y divide-zinc-900">
            {filteredRepos.map((repo) => (
              <div
                key={repo.github_repo_id}
                className="flex items-center justify-between p-4 hover:bg-zinc-950/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {/* Repo logo */}
                  <div className="flex h-8 w-8 items-center justify-center rounded border border-zinc-900 bg-zinc-950 text-zinc-400">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">
                        {repo.name}
                      </span>
                      <span className="rounded border border-zinc-850 bg-zinc-950 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500">
                        {repo.is_private ? 'Private' : 'Public'}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-600">
                      {repo.full_name}
                    </span>
                  </div>
                </div>

                <div>
                  {(() => {
                    const isLinked = linkedRepos.includes(repo.full_name)
                    return (
                      <button
                        onClick={() => onToggleRepo?.(repo.full_name)}
                        className={`rounded border px-4 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                          isLinked
                            ? 'border-purple-500 bg-[#3b0764] text-white hover:bg-purple-800'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-white hover:text-white'
                        }`}
                      >
                        {isLinked ? 'Observing' : 'Observe'}
                      </button>
                    )
                  })()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-zinc-850 rounded-lg p-12 text-center bg-black font-mono text-xs text-zinc-500">
            {loading ? (
              <span>Syncing with GitHub...</span>
            ) : (
              <span>No repositories found. Click "Sync Repositories" to sync your list from GitHub.</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
