import type { Job } from '@/lib/runs-data'
import { StatusIcon } from './status-badge'
import { formatDuration, STATUS_CONFIG } from '@/lib/runs-data'
import { useNow } from '@/hooks/use-now'
import { cn } from '@/lib/utils'

export function JobSteps({ job }: { job: Job }) {
  const live = job.status === 'running' || job.status === 'queued'
  const now = useNow(live)

  let cumulative = 0
  const stepsWithTiming = job.steps.map(step => {
    let dur = step.durationSec
    if (step.status === 'running' && step.startedAt) {
      dur = Math.max(0, Math.floor((now - new Date(step.startedAt).getTime()) / 1000))
    }
    const offset = cumulative
    cumulative += dur
    return { ...step, offsetSec: offset, durSec: dur }
  })

  // Determine the scale for the waterfall graph
  // If cumulative is 0, we'll just fall back to 1 to prevent divide by zero
  const totalScale = Math.max(job.durationSec, cumulative, 1)

  return (
    <div className="rounded-xl border border-zinc-900/80 bg-[#0c0c0e]/60 backdrop-blur-xl shadow-2xl flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between border-b border-zinc-900/60 bg-zinc-950/40 px-5 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <StatusIcon status={job.status} className="h-5 w-5" />
          <h3 className="text-base font-semibold text-white tracking-tight">{job.name}</h3>
        </div>
        <span className="font-mono text-xs font-medium text-zinc-400 bg-zinc-900/50 px-2 py-1 rounded-md">
          {job.status === 'queued' ? 'queued' : formatDuration(job.durationSec)}
        </span>
      </div>
      
      <div className="p-5 overflow-y-auto min-h-[240px] relative">
        {/* Timeline Grid Background */}
        <div className="absolute top-12 bottom-5 right-5 left-[33%] md:left-[25%] pointer-events-none flex justify-between z-0 border-x border-white/[0.02]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-full w-px bg-white/[0.03]" />
          ))}
        </div>
        {stepsWithTiming.length === 0 ? (
           <div className="flex items-center justify-center h-32 text-xs text-zinc-600 font-mono">
             Waiting for step execution...
           </div>
        ) : (
          <div className="flex flex-col">
            <div className="flex text-xs font-mono text-zinc-500 mb-2 border-b border-zinc-900/50 pb-2">
              <div className="w-1/3 md:w-1/4 pr-4">Step</div>
              <div className="flex-1">Trace Timeline</div>
            </div>
            
            {stepsWithTiming.map((step, i) => {
              const cfg = STATUS_CONFIG[step.status]
              // Calculate width and ensure it's at least tiny so it's visible, but not overflowing
              let widthPct = (step.durSec / totalScale) * 100
              if (step.status !== 'queued' && widthPct < 0.5) widthPct = 0.5
              
              // Calculate left offset
              let leftPct = (step.offsetSec / totalScale) * 100
              if (leftPct + widthPct > 100) {
                widthPct = 100 - leftPct
              }

              return (
                <div key={i} className="flex items-center py-3 group hover:bg-zinc-900/30 border-b border-zinc-900/30 last:border-0 transition-colors z-10 relative">
                  <div className="w-1/3 md:w-1/4 flex items-center justify-between pr-5 shrink-0">
                    <div className="flex items-center gap-2.5 truncate pr-2">
                      <StatusIcon status={step.status} className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
                      <span className={cn(
                        "font-medium text-sm truncate transition-colors", 
                        step.status === 'queued' ? "text-zinc-500" : "text-zinc-200 group-hover:text-white"
                      )}>
                        {step.name}
                      </span>
                    </div>
                    <span className={cn("font-mono tabular-nums text-xs shrink-0 transition-colors", cfg?.text || "text-zinc-550")}>
                      {step.status === 'queued' ? '—' : formatDuration(step.durSec)}
                    </span>
                  </div>
                  
                  <div className="flex-1 h-full flex items-center relative pl-2">
                    <div className="relative h-3 w-full bg-zinc-900/40 rounded-full overflow-hidden shadow-inner">
                      {step.status !== 'queued' && (
                        <div 
                          className={cn("absolute top-0 bottom-0 rounded-full transition-all duration-500", cfg?.gradient, cfg?.glow)}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                        >
                          {/* Shimmer effect for running steps */}
                          {step.status === 'running' && (
                             <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
