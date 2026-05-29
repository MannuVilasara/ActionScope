'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ArrowDownToLine } from 'lucide-react'
import type { LogLine } from '@/hooks/use-simulated-run'
import { cn } from '@/lib/utils'

const LEVEL_STYLE: Record<LogLine['level'], string> = {
  info: 'text-foreground/80',
  warn: 'text-warning',
  error: 'text-destructive',
  success: 'text-success',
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
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-[oklch(0.13_0_0)]">
      <div className="flex items-center gap-3 border-b border-border bg-card px-3 py-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex h-2 w-2 rounded-full',
              streaming ? 'bg-running animate-pulse-status' : 'bg-muted-foreground',
            )}
          />
          <span className="text-xs font-medium">
            {streaming ? 'Streaming live' : 'Run logs'}
          </span>
        </div>
        <div className="relative ml-auto w-40 sm:w-56">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search logs…"
            className="h-7 w-full rounded border border-input bg-background pl-8 pr-2 text-xs outline-none placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <button
          onClick={() => setAutoScroll((v) => !v)}
          className={cn(
            'flex h-7 items-center gap-1.5 rounded border px-2 text-xs transition-colors',
            autoScroll
              ? 'border-ring/40 bg-accent text-foreground'
              : 'border-border text-muted-foreground hover:text-foreground',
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
          <p className="px-3 py-8 text-center text-muted-foreground">No matching log lines.</p>
        ) : (
          filtered.map((line) => (
            <div
              key={line.id}
              className="group flex gap-3 px-3 py-0.5 hover:bg-accent/40"
            >
              <span className="w-8 shrink-0 select-none text-right text-muted-foreground/50 tabular-nums">
                {line.id + 1}
              </span>
              <span className={cn('whitespace-pre-wrap break-all', LEVEL_STYLE[line.level])}>
                {line.text}
              </span>
            </div>
          ))
        )}
        {streaming && (
          <div className="flex gap-3 px-3 py-0.5">
            <span className="w-8 shrink-0 text-right text-muted-foreground/50 tabular-nums">
              {filtered.length + 1}
            </span>
            <span className="h-4 w-2 animate-pulse-status bg-foreground/70" aria-label="streaming" />
          </div>
        )}
      </div>
    </div>
  )
}
