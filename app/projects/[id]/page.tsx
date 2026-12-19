import { Suspense } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { ProjectDetailView } from '@/components/portfolio/project-detail-view'
import { JsonLd } from '@/components/seo/json-ld'
import { CONTACT_INFO, PROJECTS } from '@/data/portfolio'
import { SITE_URL } from '@/lib/site'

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

  const canonicalPath = `/projects/${project.id}`
  const rasterPreview = project.images.find(img => /\.(webp|png|jpe?g)$/i.test(img.src))?.src
  const ogImages = rasterPreview ? [{ url: rasterPreview, alt: project.title }] : undefined

  return {
    title: `${project.title} — Amitkumar Naidu`,
    description: project.summary,
    keywords: [project.title, project.category, ...project.stack, CONTACT_INFO.fullName],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${project.title} — Case Study | Amitkumar Naidu`,
      description: project.summary,
      url: `${SITE_URL}${canonicalPath}`,
      type: 'article',
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Amitkumar Naidu`,
      description: project.summary,
      ...(rasterPreview ? { images: [rasterPreview] } : {}),
    },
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

  const canonicalUrl = `${SITE_URL}/projects/${project.id}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        name: project.title,
        description: project.overview ?? project.summary,
        url: canonicalUrl,
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
        programmingLanguage: project.stack,
        author: {
          '@type': 'Person',
          name: CONTACT_INFO.fullName,
          url: SITE_URL,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonicalUrl },
        ],
      },
    ],
  }

  return (
    <PortfolioStatusGuard>
      <JsonLd data={jsonLd} />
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
