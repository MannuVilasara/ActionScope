'use client'

import React from 'react'
import { Github, GraduationCap, ExternalLink } from 'lucide-react'

export const DevelopersTeam = () => {
  const team = [
    {
      name: 'Manpreet Singh',
      role: 'Co-Creator & Developer',
      image: '/Manpreet.jpg',
      education: 'B.Tech Computer Science & Engineering (Pre-Final Year)',
      github: 'mannnuvilasara',
      githubUrl: 'https://github.com/mannuvilasara',
    },
    {
      name: 'Keshav Gilhotra',
      role: 'Co-Creator & Developer',
      image: '/keshav.png',
      education: 'B.Tech Computer Science & Engineering (Pre-Final Year)',
      github: 'ikeshav26',
      githubUrl: 'https://github.com/ikeshav26',
    },
  ]

  return (
    <section className="w-full bg-black py-16 md:py-24 border-b border-zinc-900/60 font-sans">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          <div className="md:col-span-4 space-y-4 md:sticky md:top-24">
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold">
              MEET THE TEAM
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight font-heading">
              Our Team
            </h2>
            <p className="text-zinc-400 text-xs leading-relaxed font-sans">
              We are pre-final year Computer Science & Engineering students, experimenting with distributed task queues, telemetry pipelines, and clean user interfaces.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="space-y-4 group">

                <div className="aspect-square w-full bg-zinc-950 border border-zinc-900/80 rounded-lg overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Metadata */}
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-450 transition-colors font-heading">
                    {member.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium font-sans">
                    {member.role}
                  </p>

                  {/* Education / Sub-details */}
                  <div className="flex items-center gap-1.5 pt-2 text-[10px] text-zinc-550 font-mono uppercase tracking-wider">
                    <GraduationCap className="h-3.5 w-3.5 text-zinc-600" />
                    <span>Pre-Final Year CSE</span>
                  </div>

                  {/* GitHub Link */}
                  <div className="pt-2">
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 hover:text-white transition-colors duration-150"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>github.com/{member.github}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
