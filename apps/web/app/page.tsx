import React from 'react'
import { Navbar } from '../components/navbar'
import { Hero } from '../components/hero'
import { Features } from '../components/features'
import { HowItWorks } from '../components/how-it-works'
import { Pricing } from '../components/pricing'
import { Footer } from '../components/footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black antialiased">
      <Navbar />
      <main className="flex flex-col items-center w-full">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}