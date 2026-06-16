export type RunStatus = 'queued' | 'running' | 'success' | 'failed' | 'cancelled'

export function mapGithubStatus(status: string, conclusion: string | null | undefined): RunStatus {
  if (!status) return 'queued'
  const s = status.toLowerCase()
  const c = conclusion?.toLowerCase()
  if (s === 'completed') {
    if (c === 'success') return 'success'
    if (c === 'failure' || c === 'failed') return 'failed'
    if (c === 'cancelled' || c === 'canceled') return 'cancelled'
    return 'success'
  }
  if (s === 'in_progress') return 'running'
  if (s === 'queued' || s === 'requested' || s === 'waiting') return 'queued'
  if (['success', 'failed', 'running', 'queued', 'cancelled'].includes(s)) {
    return s as RunStatus
  }
  return 'queued'
}

export type TriggerEvent = 'push' | 'pull_request' | 'schedule' | 'manual'

export interface Commit {
  sha: string
  message: string
  author: string
  authorInitials: string
}

export interface Step {
  name: string
  status: RunStatus
  durationSec: number
  startedAt?: string
}

export interface Job {
  id: string
  github_job_id?: number
  name: string
  status: RunStatus
  durationSec: number
  dependsOn: string[]
  steps: Step[]
  log_key?: string | null
}

export interface WorkflowRun {
  id: string
  runNumber: number
  repoId: string
  repoName: string
  workflowName: string
  branch: string
  event: TriggerEvent
  status: RunStatus
  commit: Commit
  startedAt: string
  durationSec: number
  jobs: Job[]
}

export interface Repository {
  id: string
  name: string
  owner: string
  description: string
  private: boolean
  defaultBranch: string
  language: string
  workflowCount: number
  successRate: number
  lastRunStatus: RunStatus
  lastRunAt: string
}

export interface StatusConfig {
  label: string
  text: string
  dot: string
  badgeBg: string
  badgeText: string
  pulse: boolean
  gradient: string
  glow: string
}

export const STATUS_CONFIG: Record<RunStatus, StatusConfig> = {
  success: {
    label: 'Success',
    text: 'text-emerald-450',
    dot: 'bg-emerald-500',
    badgeBg: 'bg-emerald-950/40 border border-emerald-900/60',
    badgeText: 'text-emerald-400',
    pulse: false,
    gradient: 'bg-gradient-to-r from-emerald-500/80 to-emerald-400',
    glow: 'shadow-[0_0_14px_rgba(16,185,129,0.35)]',
  },
  failed: {
    label: 'Failed',
    text: 'text-rose-500',
    dot: 'bg-rose-500',
    badgeBg: 'bg-rose-950/40 border border-rose-900/60',
    badgeText: 'text-rose-400',
    pulse: false,
    gradient: 'bg-gradient-to-r from-rose-500/80 to-rose-400',
    glow: 'shadow-[0_0_14px_rgba(244,63,94,0.35)]',
  },
  running: {
    label: 'Running',
    text: 'text-purple-400',
    dot: 'bg-purple-500',
    badgeBg: 'bg-purple-950/40 border border-purple-900/60',
    badgeText: 'text-purple-300',
    pulse: true,
    gradient: 'bg-gradient-to-r from-purple-500/80 to-purple-400',
    glow: 'shadow-[0_0_16px_rgba(168,85,247,0.45)]',
  },
  queued: {
    label: 'Queued',
    text: 'text-amber-500',
    dot: 'bg-amber-500',
    badgeBg: 'bg-amber-950/40 border border-amber-900/60',
    badgeText: 'text-amber-450',
    pulse: true,
    gradient: 'bg-zinc-800',
    glow: '',
  },
  cancelled: {
    label: 'Cancelled',
    text: 'text-zinc-500',
    dot: 'bg-zinc-650',
    badgeBg: 'bg-zinc-900/60 border border-zinc-800',
    badgeText: 'text-zinc-400',
    pulse: false,
    gradient: 'bg-zinc-600',
    glow: '',
  },
}

export const EVENT_LABEL: Record<TriggerEvent, string> = {
  push: 'Push',
  pull_request: 'Pull Request',
  schedule: 'Scheduled',
  manual: 'Manual',
}

export function getEventLabel(event: string): string {
  if (!event) return 'Push'
  const e = event.toLowerCase()
  if (e === 'push') return 'Push'
  if (e === 'pull_request') return 'Pull Request'
  if (e === 'schedule') return 'Scheduled'
  if (e === 'manual' || e === 'workflow_dispatch') return 'Manual'
  return event.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}

export function formatDuration(totalSec: number) {
  if (totalSec <= 0) return '—'
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}

export function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const sec = Math.round(diff / 1000)
  if (sec < 60) return `${sec}s ago`
  const min = Math.round(sec / 60)
  if (min < 60) return `${min}m ago`
  const hr = Math.round(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.round(hr / 24)
  return `${day}d ago`
}

const now = Date.now()
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString()

export const repositories: Repository[] = [
  {
    id: 'web-platform',
    name: 'web-platform',
    owner: 'forge-labs',
    description: 'Customer-facing Next.js application and marketing site.',
    private: true,
    defaultBranch: 'main',
    language: 'TypeScript',
    workflowCount: 4,
    successRate: 94,
    lastRunStatus: 'running',
    lastRunAt: minsAgo(2),
  },
  {
    id: 'api-gateway',
    name: 'api-gateway',
    owner: 'forge-labs',
    description: 'Edge API gateway with rate limiting and auth middleware.',
    private: true,
    defaultBranch: 'main',
    language: 'Go',
    workflowCount: 3,
    successRate: 88,
    lastRunStatus: 'failed',
    lastRunAt: minsAgo(14),
  },
  {
    id: 'design-system',
    name: 'design-system',
    owner: 'forge-labs',
    description: 'Shared component library, tokens, and Storybook.',
    private: false,
    defaultBranch: 'main',
    language: 'TypeScript',
    workflowCount: 5,
    successRate: 99,
    lastRunStatus: 'success',
    lastRunAt: minsAgo(38),
  },
  {
    id: 'data-pipeline',
    name: 'data-pipeline',
    owner: 'forge-labs',
    description: 'ETL jobs and scheduled analytics aggregations.',
    private: true,
    defaultBranch: 'main',
    language: 'Python',
    workflowCount: 6,
    successRate: 91,
    lastRunStatus: 'success',
    lastRunAt: minsAgo(72),
  },
  {
    id: 'mobile-app',
    name: 'mobile-app',
    owner: 'forge-labs',
    description: 'React Native client for iOS and Android.',
    private: true,
    defaultBranch: 'main',
    language: 'TypeScript',
    workflowCount: 4,
    successRate: 82,
    lastRunStatus: 'queued',
    lastRunAt: minsAgo(1),
  },
  {
    id: 'infra',
    name: 'infra',
    owner: 'forge-labs',
    description: 'Terraform modules and Kubernetes manifests.',
    private: true,
    defaultBranch: 'main',
    language: 'HCL',
    workflowCount: 2,
    successRate: 96,
    lastRunStatus: 'success',
    lastRunAt: minsAgo(120),
  },
]

function steps(names: string[], statuses: ('done' | 'run' | 'wait' | 'fail')[]) {
  const map = {
    done: 'success' as const,
    run: 'running' as const,
    wait: 'queued' as const,
    fail: 'failed' as const,
  }
  return names.map((name, i) => ({
    name,
    status: map[statuses[i] ?? 'wait'],
    durationSec: map[statuses[i] ?? 'wait'] === 'success' ? 8 + i * 11 : 0,
  }))
}

function standardJobs(statuses: Partial<Record<string, Job['status']>>): Job[] {
  const s = (id: string, fallback: Job['status']) => statuses[id] ?? fallback
  return [
    {
      id: 'setup',
      name: 'Setup & Install',
      status: s('setup', 'success'),
      durationSec: 42,
      dependsOn: [],
      steps: steps(
        ['Checkout', 'Setup Node', 'Restore cache', 'Install deps'],
        ['done', 'done', 'done', 'done'],
      ),
    },
    {
      id: 'lint',
      name: 'Lint & Typecheck',
      status: s('lint', 'success'),
      durationSec: 56,
      dependsOn: ['setup'],
      steps: steps(['ESLint', 'Prettier', 'tsc --noEmit'], ['done', 'done', 'done']),
    },
    {
      id: 'build',
      name: 'Build',
      status: s('build', 'success'),
      durationSec: 124,
      dependsOn: ['setup'],
      steps: steps(['Compile', 'Bundle', 'Optimize assets'], ['done', 'done', 'done']),
    },
    {
      id: 'unit',
      name: 'Unit Tests',
      status: s('unit', 'success'),
      durationSec: 88,
      dependsOn: ['build'],
      steps: steps(['Jest', 'Coverage report'], ['done', 'done']),
    },
    {
      id: 'e2e',
      name: 'E2E Tests',
      status: s('e2e', 'success'),
      durationSec: 162,
      dependsOn: ['build'],
      steps: steps(['Start server', 'Playwright', 'Upload traces'], ['done', 'done', 'done']),
    },
    {
      id: 'deploy',
      name: 'Deploy Preview',
      status: s('deploy', 'success'),
      durationSec: 47,
      dependsOn: ['unit', 'e2e'],
      steps: steps(['Build image', 'Push', 'Deploy'], ['done', 'done', 'done']),
    },
  ]
}

export const workflowRuns: WorkflowRun[] = [
  {
    id: 'run-4821',
    runNumber: 4821,
    repoId: 'web-platform',
    repoName: 'web-platform',
    workflowName: 'CI',
    branch: 'feat/checkout-redesign',
    event: 'pull_request',
    status: 'running',
    commit: {
      sha: 'a3f9c12',
      message: 'Refine checkout summary layout and totals',
      author: 'Mira Chen',
      authorInitials: 'MC',
    },
    startedAt: minsAgo(2),
    durationSec: 138,
    jobs: standardJobs({
      unit: 'running',
      e2e: 'queued',
      deploy: 'queued',
    }),
  },
  {
    id: 'run-4820',
    runNumber: 4820,
    repoId: 'api-gateway',
    repoName: 'api-gateway',
    workflowName: 'CI',
    branch: 'main',
    event: 'push',
    status: 'failed',
    commit: {
      sha: 'b71e08d',
      message: 'Add per-route rate limit overrides',
      author: 'Dev Patel',
      authorInitials: 'DP',
    },
    startedAt: minsAgo(14),
    durationSec: 96,
    jobs: standardJobs({
      e2e: 'failed',
      deploy: 'cancelled',
    }),
  },
  {
    id: 'run-4819',
    runNumber: 4819,
    repoId: 'design-system',
    repoName: 'design-system',
    workflowName: 'Release',
    branch: 'main',
    event: 'push',
    status: 'success',
    commit: {
      sha: 'c0d4471',
      message: 'Bump button radius tokens to v3 scale',
      author: 'Sara Lopez',
      authorInitials: 'SL',
    },
    startedAt: minsAgo(38),
    durationSec: 211,
    jobs: standardJobs({}),
  },
  {
    id: 'run-4818',
    runNumber: 4818,
    repoId: 'mobile-app',
    repoName: 'mobile-app',
    workflowName: 'CI',
    branch: 'fix/android-keyboard',
    event: 'pull_request',
    status: 'queued',
    commit: {
      sha: 'd92aa6f',
      message: 'Prevent keyboard from covering input on Android',
      author: 'Tom Becker',
      authorInitials: 'TB',
    },
    startedAt: minsAgo(1),
    durationSec: 0,
    jobs: standardJobs({
      setup: 'queued',
      lint: 'queued',
      build: 'queued',
      unit: 'queued',
      e2e: 'queued',
      deploy: 'queued',
    }),
  },
  {
    id: 'run-4817',
    runNumber: 4817,
    repoId: 'data-pipeline',
    repoName: 'data-pipeline',
    workflowName: 'Nightly',
    branch: 'main',
    event: 'schedule',
    status: 'success',
    commit: {
      sha: 'e1c7b30',
      message: 'Partition events table by ingest day',
      author: 'Mira Chen',
      authorInitials: 'MC',
    },
    startedAt: minsAgo(72),
    durationSec: 540,
    jobs: standardJobs({}),
  },
  {
    id: 'run-4816',
    runNumber: 4816,
    repoId: 'web-platform',
    repoName: 'web-platform',
    workflowName: 'CI',
    branch: 'main',
    event: 'push',
    status: 'success',
    commit: {
      sha: 'f48d9a1',
      message: 'Cache pricing query for 60s',
      author: 'Dev Patel',
      authorInitials: 'DP',
    },
    startedAt: minsAgo(96),
    durationSec: 187,
    jobs: standardJobs({}),
  },
  {
    id: 'run-4815',
    runNumber: 4815,
    repoId: 'infra',
    repoName: 'infra',
    workflowName: 'Plan & Apply',
    branch: 'main',
    event: 'manual',
    status: 'success',
    commit: {
      sha: 'aa01f6c',
      message: 'Scale prod worker pool to 12 nodes',
      author: 'Sara Lopez',
      authorInitials: 'SL',
    },
    startedAt: minsAgo(120),
    durationSec: 73,
    jobs: standardJobs({}),
  },
  {
    id: 'run-4814',
    runNumber: 4814,
    repoId: 'mobile-app',
    repoName: 'mobile-app',
    workflowName: 'CI',
    branch: 'main',
    event: 'push',
    status: 'failed',
    commit: {
      sha: 'bc55e29',
      message: 'Migrate navigation to typed routes',
      author: 'Tom Becker',
      authorInitials: 'TB',
    },
    startedAt: minsAgo(150),
    durationSec: 142,
    jobs: standardJobs({ unit: 'failed', e2e: 'cancelled', deploy: 'cancelled' }),
  },
]

export function getRepository(id: string) {
  return repositories.find((r) => r.id === id)
}

export function getRun(id: string) {
  return workflowRuns.find((r) => r.id === id)
}

export function getRunsForRepo(repoId: string) {
  return workflowRuns.filter((r) => r.repoId === repoId)
}

export const baseLogLines: { ts: number; level: 'info' | 'warn' | 'error' | 'success'; text: string }[] = [
  { ts: 0, level: 'info', text: 'Requested labels: ubuntu-latest' },
  { ts: 1, level: 'info', text: 'Job is about to start running on the hosted runner' },
  { ts: 2, level: 'info', text: 'Current runner version: 2.319.1' },
  { ts: 3, level: 'info', text: '==> Checkout repository' },
  { ts: 4, level: 'info', text: 'Syncing repository: forge-labs/web-platform' },
  { ts: 5, level: 'success', text: 'Checkout complete (1.8s)' },
  { ts: 6, level: 'info', text: '==> Setup Node.js 20.x' },
  { ts: 7, level: 'info', text: 'Resolved node version 20.17.0' },
  { ts: 8, level: 'info', text: '==> Restore cache for node_modules' },
  { ts: 9, level: 'success', text: 'Cache hit: node-modules-7f3a1c9 (412 MB)' },
  { ts: 10, level: 'info', text: '==> Install dependencies' },
  { ts: 11, level: 'info', text: '$ pnpm install --frozen-lockfile' },
  { ts: 12, level: 'info', text: 'Lockfile is up to date, resolution step is skipped' },
  { ts: 13, level: 'success', text: 'Done in 6.2s using pnpm 9.7.0' },
  { ts: 14, level: 'info', text: '==> Build' },
  { ts: 15, level: 'info', text: '$ next build' },
  { ts: 16, level: 'info', text: '▲ Next.js 16.0.1' },
  { ts: 17, level: 'info', text: 'Creating an optimized production build ...' },
  { ts: 18, level: 'warn', text: 'Large page data detected on /dashboard (243 kB)' },
  { ts: 19, level: 'success', text: 'Compiled successfully in 41.7s' },
  { ts: 20, level: 'info', text: '==> Unit tests' },
  { ts: 21, level: 'info', text: '$ vitest run --coverage' },
  { ts: 22, level: 'info', text: 'RUN  v2.1.1  /home/runner/work/web-platform' },
  { ts: 23, level: 'success', text: '✓ src/lib/format.test.ts (12 tests) 84ms' },
  { ts: 24, level: 'success', text: '✓ src/components/cart.test.tsx (9 tests) 211ms' },
  { ts: 25, level: 'info', text: 'Coverage: 91.4% statements, 87.2% branches' },
]
