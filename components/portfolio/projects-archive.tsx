'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeftIcon } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { MobileNavDrawer } from '@/components/portfolio/mobile-nav-drawer'
import { ProjectCard } from '@/components/portfolio/project-card'
import { CONTACT_INFO, PROJECTS } from '@/data/portfolio'
import type { ProjectItem } from '@/data/portfolio'
import { trackPortfolioEvent } from '@/lib/analytics'

const ProjectDetailModal = dynamic(
  () => import('@/components/portfolio/project-detail-modal').then(m => m.ProjectDetailModal),
  { ssr: false }
)

const EASE = [0.16, 1, 0.3, 1] as const

const CONTAINER =
  'mx-auto w-[min(calc(100%-32px),1440px)] sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)]'

const PROJECT_CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Cloud & DevOps',
  'Full Stack',
  'IoT & Data',
]

export function ProjectsArchive() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectItem['category']>('All')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter(project => project.category === activeCategory)

  return (
    <div className='min-h-dvh bg-[#f6f4f0] font-ea-sans text-[#171412]'>
      {/* Editorial Header */}
      <header className={`${CONTAINER} flex flex-wrap items-center justify-between gap-4 border-b border-[#171412]/15 py-5`}>
        <Link
          href='/'
          className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase sm:text-3xl'
        >
          Naidu
        </Link>

        <nav aria-label='Projects navigation' className='hidden flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium tracking-[0.06em] uppercase md:flex'>
          <Link href='/#profile' className='ea-link text-[#171412]'>
            Profile
          </Link>
          <Link href='/#experience' className='ea-link text-[#171412]'>
            Experience
          </Link>
          <span
            aria-current='page'
            className='inline-flex items-center gap-2 text-[#ff4829]'
          >
            <span aria-hidden className='h-1.5 w-1.5 rounded-full bg-[#ff4829]' />
            Projects
          </span>
          <Link href='/#credentials' className='ea-link text-[#171412]'>
            Credentials
          </Link>
        </nav>

        <div className='hidden md:block'>
          <InkButton label='Contact' href='/#contact' icon='up-right' />
        </div>

        <MobileNavDrawer
          brandName='Naidu'
          brandHref='/'
          items={[
            { label: 'Profile', href: '/#profile' },
            { label: 'Experience', href: '/#experience' },
            { label: 'Projects', href: '/projects', active: true },
            { label: 'Credentials', href: '/#credentials' },
          ]}
          cta={{ label: 'Contact', href: '/#contact' }}
        />
      </header>

      {/* Archive Hero + Filters */}
      <main className={`${CONTAINER} py-14 lg:py-20`}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className='mb-10 border-b border-[#171412]/15 pb-8 md:mb-12'
        >
          <Link
            href='/#projects'
            className='font-ea-mono inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase transition-colors hover:text-[#ff4829]'
          >
            <ArrowLeftIcon className='h-3.5 w-3.5' />
            Back to Portfolio
          </Link>

          <div className='mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
                <span className='text-[#ff4829]'>03</span> / Complete Archive
              </p>
              <h1 className='font-ea-display mt-2 text-4xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-5xl lg:text-6xl'>
                All Projects &amp; Systems
              </h1>
            </div>
            <p className='max-w-md text-[15px] leading-[1.6] font-light text-[#77716e]'>
              Click any project card to inspect its architecture, visual plates, problem statement, solutions, and tech stack.
            </p>
          </div>
        </motion.div>

        {/* Category Filters (styled to match the navbar Contact button) */}
        <div className='mb-10 flex flex-wrap items-center gap-2.5'>
          {PROJECT_CATEGORIES.map(category => {
            const selected = activeCategory === category
            return (
              <button
                key={category}
                type='button'
                onClick={() => {
                  setActiveCategory(category)
                  trackPortfolioEvent('projects_filter_select', { category })
                }}
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  selected
                    ? 'border-[#171412] bg-[#171412] text-[#f6f4f0]'
                    : 'border-[#171412]/40 bg-transparent text-[#171412] hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                }`}
              >
                <span
                  aria-hidden
                  className={`h-2 w-2 rounded-full ${
                    selected ? 'bg-[#ff4829]' : 'bg-[#ff4829]/80'
                  }`}
                />
                {category}
              </button>
            )
          })}
          <span className='font-ea-mono ml-auto text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
            Showing {String(visibleProjects.length).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>

        {/* All Projects Grid */}
        <div className='grid gap-6 md:grid-cols-2'>
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              projectNumber={PROJECTS.findIndex(p => p.id === project.id) + 1}
              onSelect={id => {
                setSelectedProjectId(id)
                trackPortfolioEvent('project_modal_open', { projectId: id, source: 'archive' })
              }}
            />
          ))}
        </div>
      </main>

      {/* Detailed View Modal (switches cleanly across visible filtered projects) */}
      <ProjectDetailModal
        projects={visibleProjects}
        selectedId={selectedProjectId}
        onSelect={setSelectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />

      {/* Footer */}
      <footer className='mt-10 border-t border-[#171412]/15 bg-[#171412] text-[#f6f4f0]'>
        <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-4 pt-8 pb-[calc(3.5rem+env(safe-area-inset-bottom))] font-ea-mono text-[11px] tracking-[0.16em] text-[#f6f4f0]/65 uppercase sm:pb-[calc(2.5rem+env(safe-area-inset-bottom))]`}>
          <span>© 2026 {CONTACT_INFO.fullName}</span>
          <Link href='/' className='text-[#f6f4f0] transition-colors hover:text-[#ff4829]'>
            ← Return Home
          </Link>
        </div>
      </footer>
    </div>
  )
}
