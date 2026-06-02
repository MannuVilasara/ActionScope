'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ArrowDownToLine } from 'lucide-react'
import type { LogLine } from '@/hooks/use-simulated-run'
import { cn } from '@/lib/utils'

const LEVEL_STYLE: Record<LogLine['level'], string> = {
  info: 'text-zinc-300',
  warn: 'text-amber-400',
  error: 'text-rose-500',
  success: 'text-emerald-450',
}

export function LogsViewer({ logs, streaming }: { logs: LogLine[]; streaming: boolean }) {
  const [query, setQuery] = useState('')
  const [autoScroll, setAutoScroll] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (query ? logs.filter((l) => l.text.toLowerCase().includes(query.toLowerCase())) : logs),
    [logs, query],
  )

  useEffect(() => {
    if (autoScroll && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [filtered.length, autoScroll])

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-zinc-900 bg-black/60">
      <div className="flex items-center gap-3 border-b border-zinc-900 bg-[#0c0c0e]/95 px-3 py-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex h-2 w-2 rounded-full',
              streaming ? 'bg-purple-500 animate-pulse' : 'bg-zinc-650',
            )}
          />
          <span className="text-xs font-medium text-zinc-300">
            {streaming ? 'Streaming live' : 'Run logs'}
          </span>
        </div>
        <div className="relative ml-auto w-40 sm:w-56">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-550" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search logs…"
            className="h-7 w-full rounded border border-zinc-900 bg-black pl-8 pr-2 text-xs text-white outline-none placeholder:text-zinc-600 focus:border-zinc-700"
          />
        </div>
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className={cn(
            'flex h-7 items-center gap-1.5 rounded border px-2 text-xs transition-colors cursor-pointer',
            autoScroll
              ? 'border-purple-900/60 bg-[#3b0764]/20 text-purple-200'
              : 'border-zinc-900 text-zinc-500 hover:text-white',
          )}
          title="Toggle auto-scroll"
        >
          <ArrowDownToLine className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Auto-scroll</span>
        </button>
      </div>

      <div
        ref={scrollRef}
        className="h-[420px] overflow-y-auto px-1 py-2 font-mono text-xs leading-relaxed"
      >
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-zinc-550">No matching log lines.</p>
        ) : (
          filtered.map((line) => (
            <div
              key={line.id}
              className="group flex gap-3 px-3 py-0.5 hover:bg-zinc-900/20"
            >
              <span className="w-8 shrink-0 select-none text-right text-zinc-600 tabular-nums">
                {line.id + 1}
              </span>
              <span className={cn('whitespace-pre-wrap break-all', LEVEL_STYLE[line.level])}>
                {line.text}
              </span>
            </div>
          ))
        )}
        {streaming && (
          <div className="flex gap-3 px-3 py-0.5 animate-pulse">
            <span className="w-8 shrink-0 text-right text-zinc-600 tabular-nums">
              {filtered.length + 1}
            </span>
            <span className="h-4 w-2 bg-purple-500/70" aria-label="streaming" />
          </div>
        )}
      </div>
    </div>
  )
}
