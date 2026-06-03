import type { Metadata } from 'next'
import React from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PricingCards } from '@/components/pricing/pricing-cards'
import { PricingTable } from '@/components/pricing/pricing-table'
import { PricingFaq } from '@/components/pricing/pricing-faq'

export const metadata: Metadata = {
  title: 'Pricing - ActionScope',
  description: 'Clean and transparent plans that scale with your GitHub Actions observability requirements.',
}

const PricingPage = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col pt-16">
        <PricingCards />
        <PricingTable />
        <PricingFaq />
      </main>
      <Footer />
    </div>
  )
}

export default PricingPage