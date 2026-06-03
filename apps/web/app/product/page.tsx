import type { Metadata } from 'next'
import React from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductIngestFlow } from '@/components/product/product-ingest-flow'
import { ProductPipelineDag } from '@/components/product/product-pipeline-dag'
import { ProductPillars } from '@/components/product/product-pillars'
import { ProductCta } from '@/components/product/product-cta'

export const metadata: Metadata = {
  title: 'ActionScope Product - GitHub Actions Observability & Telemetry',
  description: 'Uncover CI bottlenecks, visualize workflow job dependencies, and stream logs in real-time with ActionScope.',
}

const ProductPage = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col pt-16">
        <ProductIngestFlow />
        <ProductPipelineDag />
        <ProductPillars />
        <ProductCta />
      </main>
      <Footer />
    </div>
  )
}

export default ProductPage