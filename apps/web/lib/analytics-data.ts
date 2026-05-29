import { repositories } from './mock-data'

const DAYS = 14

function seeded(i: number, base: number, spread: number) {
  // deterministic pseudo-random for stable SSR/CSR rendering
  const x = Math.sin(i * 12.9898) * 43758.5453
  const frac = x - Math.floor(x)
  return Math.round(base + frac * spread)
}

export const buildVolume = Array.from({ length: DAYS }).map((_, i) => {
  const day = new Date()
  day.setDate(day.getDate() - (DAYS - 1 - i))
  const total = seeded(i, 28, 26)
  const failed = seeded(i + 100, 2, 6)
  return {
    date: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    success: total - failed,
    failed,
  }
})

export const durationTrend = Array.from({ length: DAYS }).map((_, i) => {
  const day = new Date()
  day.setDate(day.getDate() - (DAYS - 1 - i))
  return {
    date: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    avg: seeded(i + 50, 150, 90), // seconds
    p95: seeded(i + 75, 260, 120),
  }
})

export const repoSuccess = repositories.map((r) => ({
  name: r.name,
  successRate: r.successRate,
}))

export const totals = {
  totalRuns: buildVolume.reduce((a, d) => a + d.success + d.failed, 0),
  failedRuns: buildVolume.reduce((a, d) => a + d.failed, 0),
  avgDuration: Math.round(durationTrend.reduce((a, d) => a + d.avg, 0) / DAYS),
}

export const successRate = Math.round(
  ((totals.totalRuns - totals.failedRuns) / totals.totalRuns) * 100,
)
