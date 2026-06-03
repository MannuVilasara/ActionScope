import type { Metadata } from 'next'
import React from 'react'
import { SolutionsClient } from './solutions-client'

export const metadata: Metadata = {
  title: 'Solutions - ActionScope',
  description: 'Real-time workflow telemetry, log parsing, and caching diagnostics solutions for modern tech stacks.',
}

const SolutionsPage = () => {
  return <SolutionsClient />
}

export default SolutionsPage