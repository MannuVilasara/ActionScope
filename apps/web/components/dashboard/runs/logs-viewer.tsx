'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import { ArrowDownToLine, Terminal, Loader2, ChevronDown, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Job } from '@/lib/runs-data'
import { parseLogs, type LogNode, type LogGroupNode, type LogLineNode } from '@/lib/log-parser'

// A simple global cache so flipping between jobs doesn't re-download logs
const logCache = new Map<string, string>()

export function LogsViewer({ job }: { job: Job }) {
  const [rawText, setRawText] = useState(() => logCache.get(job.id) || '')
  const [isStreaming, setIsStreaming] = useState(false)
  const [autoScroll, setAutoScroll] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  const parsedNodes = useMemo(() => parseLogs(rawText), [rawText])

  // Auto-scroll logic
  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [rawText, autoScroll])

  // React to Job Selection Changes
  useEffect(() => {
    let isActive = true

    // 1. If job has no log_key, don't try to fetch logs yet
    if (!job.log_key) {
      if (job.status === 'success' || job.status === 'failed') {
        setRawText("Waiting for logs to be archived...")
      } else {
        setRawText("Waiting for job to complete to generate logs...")
      }
      setIsStreaming(false)
      return
    }

    // 2. Cache Hit! (If we've already downloaded it during this session)
    if (logCache.has(job.id)) {
      setRawText(logCache.get(job.id)!)
      setIsStreaming(false)
      return
    }

    // 3. Cache Miss - Fetch and Stream!
    const fetchAndStreamLogs = async () => {
      setIsStreaming(true)
      setRawText("Connecting to log stream...\n")
      
      try {
        let streamContent = "Connecting to log stream...\n"
  
        const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
        const response = await fetch(`${baseURL}/api/v1/jobs/${job.github_job_id}/logs`, {
          "credentials": "include"
        })

        if (!isActive) return

        if(!response.ok){
          throw new Error(`Failed to fetch signedURL: ${response.statusText}`)
        }

        const data = await response.json()
        const presignedURL = data.url
        if(!presignedURL){
          throw new Error(`Failed to fetch signedURL: ${response.statusText}`)
        }

        const logResponse = await fetch(presignedURL)
        if (!isActive) return

        if(!logResponse.ok){
          throw new Error(`Failed to fetch logs: ${logResponse.statusText}`)
        }

        const reader = logResponse.body?.getReader()
        if(!reader){
          throw new Error(`Failed to get reader: ${logResponse.statusText}`)
        }

        const decoder = new TextDecoder("utf-8")
        
        while (true){
          const { done, value } = await reader.read()
          if(done || !isActive) break
          
          const textChunk = decoder.decode(value, {stream: true})
          
          // Cinematic streaming animation: only play once per session
          const hasAnimated = typeof sessionStorage !== 'undefined' && sessionStorage.getItem(`animated_${job.id}`)
          const shouldAnimate = !hasAnimated

          const chunkSize = textChunk.length
          const numFrames = shouldAnimate ? 30 : 1 // 30 frames if animating, instant if not
          const charsPerFrame = Math.max(1, Math.ceil(chunkSize / numFrames))
          
          for (let i = 0; i < chunkSize; i += charsPerFrame) {
            if (!isActive) break
            const batch = textChunk.slice(i, i + charsPerFrame)
            streamContent += batch
            setRawText(streamContent)
            if (shouldAnimate) {
              await new Promise(r => setTimeout(r, 15)) // ~450ms total animation per chunk
            }
          }
        }

        if (isActive) {
          setIsStreaming(false)
          logCache.set(job.id, streamContent)
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(`animated_${job.id}`, 'true')
          }
        }

      } catch (err) {
        if (!isActive) return
        console.error("Failed to stream logs", err)
        setRawText((prev) => prev + "\n[Error] Failed to load logs.")
        setIsStreaming(false)
      }
    }

    fetchAndStreamLogs()

    return () => {
      isActive = false
    }
  }, [job.id, job.status, job.log_key, job.github_job_id])

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-zinc-900 bg-black/60 shadow-xl">
      <div className="flex items-center gap-3 border-b border-zinc-900 bg-[#0c0c0e]/95 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className={cn("p-1.5 rounded-md", isStreaming ? "bg-purple-500/20 text-purple-400" : "bg-zinc-800 text-zinc-400")}>
            {isStreaming ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Terminal className="w-3.5 h-3.5" />}
          </div>
          <span className="text-sm font-medium text-zinc-200">
            {isStreaming ? 'Streaming live' : `Run logs: ${job.name}`}
          </span>
        </div>
        
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className={cn(
            'flex h-7 ml-auto items-center gap-1.5 rounded border px-2 text-xs transition-colors cursor-pointer',
            autoScroll
              ? 'border-purple-900/60 bg-[#3b0764]/20 text-purple-200'
              : 'border-zinc-900 text-zinc-500 hover:text-white hover:bg-zinc-800',
          )}
          title="Toggle auto-scroll"
        >
          <ArrowDownToLine className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Auto-scroll</span>
        </button>
      </div>

      <div
        ref={scrollRef}
        className="h-[500px] overflow-y-auto font-mono text-[13px] leading-6 bg-[#0c0c0e] selection:bg-purple-500/30"
      >
        <div className="flex flex-col py-2">
          {parsedNodes.map(node => 
            node.type === 'group' ? (
              <LogGroupRenderer key={node.id} group={node} />
            ) : (
              <LogLineRenderer key={node.id} node={node} />
            )
          )}
          {isStreaming && rawText && (
            <div className="flex py-1">
              <div className="w-24 sm:w-32 shrink-0 border-r border-zinc-800/50"></div>
              <span className="inline-block w-2 h-4 ml-4 bg-purple-500/80 animate-pulse align-middle" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function LogLineRenderer({ node, depth = 0 }: { node: LogLineNode, depth?: number }) {
  return (
    <div className={cn("flex hover:bg-zinc-900/40 transition-colors", 
      node.type === 'error' && "text-red-400 bg-red-950/20 hover:bg-red-950/30",
      node.type === 'warning' && "text-yellow-400 bg-yellow-950/20 hover:bg-yellow-950/30",
      node.type === 'line' && "text-zinc-300"
    )}>
      <div className="w-24 sm:w-32 shrink-0 text-zinc-600 select-none pr-3 sm:pr-4 text-right border-r border-zinc-800/50">
        {node.timestamp ? new Date(node.timestamp).toISOString().substring(11, 23) : ''}
      </div>
      <div 
        className="flex-1 whitespace-pre-wrap break-all pl-3 sm:pl-4"
        style={{ paddingLeft: `${(depth * 16) + 12}px` }}
        dangerouslySetInnerHTML={{ __html: node.html }} 
      />
    </div>
  )
}

function LogGroupRenderer({ group, depth = 0 }: { group: LogGroupNode, depth?: number }) {
  const [isOpen, setIsOpen] = useState(!group.isClosed)
  
  return (
    <div className="flex flex-col">
      <div 
        className="flex cursor-pointer hover:bg-zinc-800/60 bg-zinc-900/40 items-center select-none transition-colors border-y border-zinc-800/30"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="w-24 sm:w-32 shrink-0 text-zinc-500 pr-3 sm:pr-4 text-right border-r border-zinc-800/50">
          {group.timestamp ? new Date(group.timestamp).toISOString().substring(11, 23) : ''}
        </div>
        <div 
          className="flex-1 font-semibold text-zinc-200 flex items-center gap-1.5 py-0.5"
          style={{ paddingLeft: `${(depth * 16) + 12}px` }}
        >
          {isOpen ? <ChevronDown className="w-4 h-4 text-zinc-400" /> : <ChevronRight className="w-4 h-4 text-zinc-400" />}
          <span dangerouslySetInnerHTML={{ __html: group.titleHtml }} />
        </div>
      </div>
      
      {isOpen && (
        <div className="flex flex-col">
          {group.children.map(child => 
            child.type === 'group' ? (
              <LogGroupRenderer key={child.id} group={child} depth={depth + 1} />
            ) : (
              <LogLineRenderer key={child.id} node={child} depth={depth + 1} />
            )
          )}
        </div>
      )}
    </div>
  )
}
