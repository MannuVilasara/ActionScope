import type { Metadata } from 'next'
import React from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { DevelopersHero } from '@/components/developers/developers-hero'
import { DevelopersTeam } from '@/components/developers/developers-team'
import { DevelopersTechstack } from '@/components/developers/developers-techstack'
import { DevelopersMission } from '@/components/developers/developers-mission'

export const metadata: Metadata = {
    title: 'Developers - ActionScope',
    description: 'Meet the developers behind ActionScope: Keshav Gilhotra and Manpreet Singh, pre-final year B.Tech CSE students.',
}

const DevelopersPage = () => {
    return (
        <div className="bg-black text-white min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-1 flex flex-col pt-16">
                <DevelopersHero />
                <DevelopersTeam />
                <DevelopersTechstack />
                <DevelopersMission />
            </main>
            <Footer />
        </div>
    )
}

export default DevelopersPage