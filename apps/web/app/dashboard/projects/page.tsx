'use client'

import React, { useState } from 'react'
import { DashboardHeader } from '../../../components/dashboard/dashboard-header'
import { RepoListPanel } from '../../../components/dashboard/repo-list-panel'
import { ConfigAppPanel } from '../../../components/dashboard/config-app-panel'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([
    { id: 'proj-1', name: 'ActionScope Core', description: 'Primary CI logs ingest engine and observability pipeline.', repos: ['ikeshav26/ActionScope'] },
    { id: 'proj-2', name: 'Web Analytics Dashboard', description: 'Next.js analytics charts and user tracking.', repos: [] }
  ])
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [newProjName, setNewProjName] = useState('')
  const [newProjDesc, setNewProjDesc] = useState('')

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProjName) return
    const newProj = {
      id: `proj-${Date.now()}`,
      name: newProjName,
      description: newProjDesc || 'No description provided.',
      repos: []
    }
    setProjects([...projects, newProj])
    setNewProjName('')
    setNewProjDesc('')
    setShowModal(false)
  }

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setProjects(projects.filter(p => p.id !== id))
    if (selectedProjectId === id) setSelectedProjectId(null)
  }

  const handleToggleRepo = (repoName: string) => {
    if (!selectedProjectId) return
    setProjects(projects.map(p => {
      if (p.id === selectedProjectId) {
        const isLinked = p.repos.includes(repoName)
        const updatedRepos = isLinked
          ? p.repos.filter(r => r !== repoName)
          : [...p.repos, repoName]
        return { ...p, repos: updatedRepos }
      }
      return p
    }))
  }

  const selectedProject = projects.find(p => p.id === selectedProjectId)

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col">
      {selectedProjectId === null ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-900/65 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white">Projects</h3>
              <p className="text-xs text-zinc-550 mt-1">Select or create a workspace project to monitor.</p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-white hover:bg-zinc-200 text-black text-xs font-bold px-4 py-2.5 rounded-sm transition-colors"
            >
              New Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className="border border-zinc-900 bg-[#0c0c0e]/95 p-5 rounded-lg hover:border-zinc-800 cursor-pointer transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-zinc-200">{proj.name}</h4>
                    <button
                      onClick={(e) => handleDeleteProject(proj.id, e)}
                      className="text-zinc-650 hover:text-white transition-colors"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-zinc-550 leading-relaxed">{proj.description}</p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-900/60 pt-4 text-xs font-mono">
                  <span className="text-zinc-550">SERVICES</span>
                  <span className="text-zinc-400 font-bold">{proj.repos.length} Linked</span>
                </div>
              </div>
            ))}
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4">
              <div className="bg-[#0c0c0e] border border-zinc-900 rounded-lg p-6 w-full max-w-md relative">
                <div className="absolute top-0 right-0 left-0 h-0.5 bg-gradient-to-r from-zinc-700 via-zinc-450 to-zinc-700"></div>
                <h4 className="font-sans text-sm font-bold text-white mb-4">Create New Project</h4>
                <form onSubmit={handleCreateProject} className="space-y-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">PROJECT NAME</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. My Next API"
                      value={newProjName}
                      onChange={(e) => setNewProjName(e.target.value)}
                      className="bg-zinc-950 border border-zinc-900 rounded p-2.5 text-xs focus:outline-none focus:border-zinc-750 text-white font-sans"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="font-mono text-[9px] uppercase tracking-wider text-zinc-550">DESCRIPTION</label>
                    <textarea
                      rows={3}
                      placeholder="Short description of the services."
                      value={newProjDesc}
                      onChange={(e) => setNewProjDesc(e.target.value)}
                      className="bg-zinc-950 border border-zinc-900 rounded p-2.5 text-xs focus:outline-none focus:border-zinc-750 text-white font-sans resize-none"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="border border-zinc-900 hover:bg-zinc-900/60 text-zinc-400 px-4 py-2 text-xs font-bold rounded-sm transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-white hover:bg-zinc-200 text-black px-4 py-2 text-xs font-bold rounded-sm transition-colors"
                    >
                      Create
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col space-y-6">
          <div className="flex items-center gap-2 text-xs text-zinc-550 border-b border-zinc-900/60 pb-3">
            <button onClick={() => setSelectedProjectId(null)} className="hover:text-white transition-colors">Projects</button>
            <span>/</span>
            <span className="text-zinc-200 font-bold">{selectedProject?.name}</span>
          </div>

          <DashboardHeader />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <RepoListPanel
                linkedRepos={selectedProject?.repos || []}
                onToggleRepo={handleToggleRepo}
              />
            </div>
            <div className="lg:col-span-5">
              <ConfigAppPanel />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
