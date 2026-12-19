import { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { ProjectDetailView } from '@/components/portfolio/project-detail-view'
import { PROJECTS } from '@/data/portfolio'

export function generateStaticParams() {
  return PROJECTS.map(project => ({ id: project.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = PROJECTS.find(p => p.id === id)
  if (!project) {
    return {
      title: '404 - Page Not Found',
    }
  }
  return {
    title: `${project.title} — Amitkumar Naidu`,
    description: project.summary,
  }
}

async function ProjectDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = PROJECTS.find(p => p.id === id)

  if (!project) {
    notFound()
  }

  return (
    <PortfolioStatusGuard>
      <ProjectDetailView project={project} />
    </PortfolioStatusGuard>
  )
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectDetailLoader params={params} />
    </Suspense>
  )
}

function ProjectDetailSkeleton() {
  return (
    <div className='min-h-screen bg-[#f6f4f0] font-ea-sans text-[#171412]'>
      <header className='mx-auto flex w-[min(calc(100%-32px),1440px)] items-center justify-between border-b border-[#171412]/15 py-5 sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)]'>
        <span className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase sm:text-3xl'>
          Naidu
        </span>
        <div className='h-8 w-28 animate-pulse rounded-full bg-[#efe9df]' />
      </header>
      <main className='mx-auto w-[min(calc(100%-32px),1440px)] space-y-10 py-12 sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)] lg:py-16'>
        <div className='space-y-4 border-b border-[#171412]/15 pb-10'>
          <div className='h-3 w-40 animate-pulse rounded bg-[#efe9df]' />
          <div className='h-12 w-2/3 max-w-2xl animate-pulse rounded bg-[#efe9df]' />
          <div className='h-4 w-1/2 max-w-xl animate-pulse rounded bg-[#efe9df]' />
        </div>
        <div className='aspect-[16/9] w-full animate-pulse rounded-[14px] border border-[#171412]/12 bg-[#efe9df]' />
      </main>
    </div>
  )
}
