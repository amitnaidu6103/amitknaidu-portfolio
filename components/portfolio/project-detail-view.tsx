'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ExpandIcon,
  FolderGit2Icon,
  GlobeIcon,
  LightbulbIcon,
} from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { ArchitectureDiagramFrame } from '@/components/portfolio/architecture-diagram-frame'
import { MobileNavDrawer } from '@/components/portfolio/mobile-nav-drawer'
import { ProjectCard } from '@/components/portfolio/project-card'
import {
  GroupedTechStack,
  ImplementationPillars,
  ProjectPipelineVisual,
} from '@/components/portfolio/project-case-study-visuals'
import { ProjectGallery } from '@/components/portfolio/project-gallery'
import type { ProjectGalleryItem } from '@/components/portfolio/project-gallery'
import { CONTACT_INFO, PROJECTS } from '@/data/portfolio'
import type { ProjectItem } from '@/data/portfolio'

const CONTAINER =
  'mx-auto w-[min(calc(100%-32px),1440px)] sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)]'

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className='mb-6 border-b border-[#171412]/12 pb-4'>
      <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
        <span className='text-[#ff4829]'>{index}</span> / {title}
      </p>
    </div>
  )
}

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const projectIndex = PROJECTS.findIndex(p => p.id === project.id)
  const projectNumber = String(projectIndex + 1).padStart(2, '0')
  const totalProjects = String(PROJECTS.length).padStart(2, '0')

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  const relatedProjects = [
    ...PROJECTS.filter(p => p.id !== project.id && p.category === project.category),
    ...PROJECTS.filter(p => p.id !== project.id && p.category !== project.category),
  ].slice(0, 2)

  const overviewText = project.overview ?? project.summary
  const objectives = project.objectives ?? project.solution
  const learnings = project.features ?? project.highlights
  const workflowSteps =
    project.workflow ??
    project.architecture.map((layer, idx) => ({
      step: String(idx + 1).padStart(2, '0'),
      title: layer.component,
      detail: layer.detail,
    }))

  const coverImage = project.images[0]
  const architectureImage = project.images[1] ?? project.images[0]
  const architectureSlideIdx = project.images[1] ? 1 : 0

  const galleryItems: ProjectGalleryItem[] = [
    ...project.images.map((img, idx) => ({
      ...img,
      kind:
        idx === 0
          ? 'Overview Illustration'
          : idx === 1
            ? 'Architecture Illustration'
            : 'Infrastructure Illustration',
    })),
    ...(project.workflowImage
      ? [
          {
            ...project.workflowImage,
            kind: 'Workflow / Pipeline Illustration',
          },
        ]
      : []),
  ]
  const workflowSlideIdx = project.workflowImage ? galleryItems.length - 1 : 0

  return (
    <div className='min-h-dvh bg-[#f6f4f0] font-ea-sans text-[#171412]'>
      {/* Top Site Navigation */}
      <header className={`${CONTAINER} flex flex-wrap items-center justify-between gap-4 border-b border-[#171412]/15 py-5`}>
        <Link
          href='/'
          className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase sm:text-3xl'
        >
          Naidu
        </Link>

        <nav
          aria-label='Primary navigation'
          className='hidden flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium tracking-[0.06em] uppercase md:flex'
        >
          <Link href='/#profile' className='ea-link text-[#171412]'>
            Profile
          </Link>
          <Link href='/#experience' className='ea-link text-[#171412]'>
            Experience
          </Link>
          <Link
            href='/projects'
            aria-current='page'
            className='inline-flex items-center gap-2 text-[#ff4829]'
          >
            <span aria-hidden className='h-1.5 w-1.5 rounded-full bg-[#ff4829]' />
            Projects
          </Link>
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

      <main className={`${CONTAINER} space-y-12 py-10 pb-16 sm:py-12 lg:space-y-20 lg:py-16 lg:pb-20`}>
        {/* A. PROJECT HEADER */}
        <section aria-labelledby='case-study-title' className='space-y-6 border-b border-[#171412]/15 pb-10'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <Link
              href='/projects'
              className='font-ea-mono inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase transition-colors hover:text-[#ff4829]'
            >
              <ArrowLeftIcon className='h-3.5 w-3.5' />
              Back to All Projects
            </Link>

            <div className='flex flex-wrap items-center gap-3'>
              <span className='font-ea-mono rounded-full bg-[#171412] px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#f6f4f0] uppercase'>
                <span className='mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff4829] align-middle' />
                {projectNumber} / {totalProjects}
              </span>
              <span className='font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#ff4829] uppercase'>
                {project.category}
              </span>
            </div>
          </div>

          <div className='max-w-4xl min-w-0'>
            <h1
              id='case-study-title'
              className='font-ea-display text-[clamp(1.65rem,6vw,3.5rem)] leading-[1] font-black tracking-[-0.03em] text-[#171412] break-words uppercase'
            >
              {project.title}
            </h1>
            <p className='mt-4 max-w-2xl text-[16px] leading-[1.65] font-light text-[#171412]/85 sm:text-[17px]'>
              {project.summary}
            </p>
          </div>

          {/* Technology Badges + GitHub & Live Demo Links */}
          <div className='flex flex-col gap-5 pt-2 lg:flex-row lg:items-center lg:justify-between'>
            <ul aria-label='Project technologies' className='flex flex-wrap gap-2'>
              {project.stack.map(tech => (
                <li
                  key={tech}
                  className='font-ea-mono rounded-full border border-[#171412]/12 bg-[#efe9df] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-[#171412] uppercase'
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className='flex flex-wrap items-center gap-3'>
              {project.githubUrl ? (
                <InkButton label='GitHub Repo' href={project.githubUrl} icon='up-right' />
              ) : (
                <span
                  title='Repository link not published in workspace yet'
                  className='font-ea-mono inline-flex items-center gap-2 rounded-full border border-[#171412]/20 bg-[#fbf9f5] px-4 py-2 text-[11px] tracking-[0.1em] text-[#77716e] uppercase'
                >
                  <FolderGit2Icon className='h-3.5 w-3.5 text-[#ff4829]' />
                  GitHub · Placeholder
                </span>
              )}

              {project.liveUrl ? (
                <InkButton label='Live Demo' href={project.liveUrl} icon='up-right' />
              ) : (
                <span
                  title='Live deployment URL not available'
                  className='font-ea-mono inline-flex items-center gap-2 rounded-full border border-[#171412]/20 bg-[#fbf9f5] px-4 py-2 text-[11px] tracking-[0.1em] text-[#77716e] uppercase'
                >
                  <GlobeIcon className='h-3.5 w-3.5 text-[#ff4829]' />
                  Live Demo · Unavailable
                </span>
              )}
            </div>
          </div>
        </section>

        {/* B. PROJECT HERO */}
        <section aria-label='Project hero and metadata' className='space-y-8'>
          {coverImage && (
            <div className='overflow-hidden rounded-[14px] border border-[#171412]/15 bg-[#efe9df]'>
              <button
                type='button'
                onClick={() => setLightboxIndex(0)}
                aria-label={`Inspect hero plate for ${project.title}`}
                className='group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden text-left'
              >
                <Image
                  src={coverImage.src}
                  alt={coverImage.alt}
                  width={960}
                  height={540}
                  loading='eager'
                  priority
                  unoptimized
                  className='h-full w-full bg-[#f6f4f0] object-contain transition-transform duration-500 group-hover:scale-[1.015]'
                />
                <span className='font-ea-mono pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#171412]/85 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                  <ExpandIcon className='h-3.5 w-3.5 text-[#ff4829]' />
                  Inspect Preview
                </span>
              </button>
            </div>
          )}

          <div className='grid gap-6 rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8 lg:grid-cols-12'>
            <div className='lg:col-span-7'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Executive Summary
              </p>
              <p className='mt-2.5 text-[15.5px] leading-[1.7] font-light text-[#171412]/90'>
                {overviewText}
              </p>
            </div>

            <dl className='grid grid-cols-2 gap-4 border-t border-[#171412]/10 pt-5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'>
              <div>
                <dt className='font-ea-mono text-[10px] tracking-[0.18em] text-[#77716e] uppercase'>
                  Role / Track
                </dt>
                <dd className='mt-1 text-[13.5px] font-semibold text-[#171412]'>
                  {project.roleContext}
                </dd>
              </div>
              <div>
                <dt className='font-ea-mono text-[10px] tracking-[0.18em] text-[#77716e] uppercase'>
                  Category
                </dt>
                <dd className='mt-1 text-[13.5px] font-semibold text-[#171412]'>
                  {project.category}
                </dd>
              </div>
              <div>
                <dt className='font-ea-mono text-[10px] tracking-[0.18em] text-[#77716e] uppercase'>
                  Case Study
                </dt>
                <dd className='font-ea-mono mt-1 text-[13.5px] font-semibold text-[#171412]'>
                  #{projectNumber} of {totalProjects}
                </dd>
              </div>
              <div>
                <dt className='font-ea-mono text-[10px] tracking-[0.18em] text-[#77716e] uppercase'>
                  Services Used
                </dt>
                <dd className='font-ea-mono mt-1 text-[13.5px] font-semibold text-[#171412]'>
                  {String(project.techStack.length).padStart(2, '0')} Core Tools
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* C. PROJECT OVERVIEW */}
        <section aria-labelledby='overview-heading'>
          <SectionLabel index='01' title='Project Overview' />
          <h2 id='overview-heading' className='font-ea-display mb-6 text-2xl font-black tracking-[-0.025em] text-[#171412] uppercase sm:text-3xl'>
            Problem, Objectives &amp; Solution
          </h2>

          <div className='grid gap-6 lg:grid-cols-3'>
            <div className='rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-6'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Problem Statement
              </p>
              <p className='mt-3 text-[14.5px] leading-[1.7] font-light text-[#171412]/90'>
                {project.problem}
              </p>
            </div>

            <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Project Objectives
              </p>
              <ul className='mt-3 space-y-2.5'>
                {objectives.map((item, idx) => (
                  <li key={item} className='flex gap-2.5 text-[14px] leading-[1.6] font-light text-[#171412]/90'>
                    <span className='font-ea-mono shrink-0 text-[11px] font-semibold text-[#ff4829]'>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Solution Overview
              </p>
              <ul className='mt-3 space-y-2.5'>
                {project.solution.map(step => (
                  <li key={step} className='flex gap-2.5 text-[14px] leading-[1.6] font-light text-[#171412]/90'>
                    <span aria-hidden className='mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* D. ARCHITECTURE */}
        <section aria-labelledby='architecture-heading' className='space-y-6'>
          <SectionLabel index='02' title='System Architecture' />
          <div className='flex flex-wrap items-end justify-between gap-4'>
            <h2 id='architecture-heading' className='font-ea-display text-2xl font-black tracking-[-0.025em] text-[#171412] uppercase sm:text-3xl'>
              Architecture Diagram &amp; Data Flow
            </h2>
            <span className='font-ea-mono rounded-full border border-[#171412]/15 bg-[#efe9df] px-3 py-1 text-[10px] tracking-[0.14em] text-[#77716e] uppercase'>
              Full-Width Blueprint · Downloadable SVG / PNG
            </span>
          </div>

          {architectureImage && (
            <ArchitectureDiagramFrame
              src={architectureImage.src}
              svgSrc={project.architectureSvg}
              alt={architectureImage.alt}
              caption={architectureImage.caption}
              projectId={project.id}
              projectTitle={project.title}
              onExpand={() => setLightboxIndex(architectureSlideIdx)}
            />
          )}

          {/* Request & Data Flow Explanation */}
          <div className='rounded-[12px] border border-[#171412]/12 bg-[#efe9df]/70 p-6'>
            <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
              Request &amp; Data Flow Sequence
            </p>
            <div className='mt-4 grid gap-3 md:grid-cols-4'>
              {project.architecture.map((node, idx) => (
                <div key={node.layer} className='relative rounded-[10px] border border-[#171412]/10 bg-[#fbf9f5] p-4'>
                  <div className='flex items-center justify-between gap-2'>
                    <span className='font-ea-mono text-[10px] font-semibold tracking-[0.14em] text-[#ff4829] uppercase'>
                      {node.layer}
                    </span>
                    {idx < project.architecture.length - 1 && (
                      <ArrowRightIcon className='hidden h-3.5 w-3.5 text-[#ff4829] md:block' aria-hidden />
                    )}
                  </div>
                  <p className='mt-2 text-[14.5px] font-semibold text-[#171412]'>
                    {node.component}
                  </p>
                  <p className='mt-1 text-[13px] leading-[1.55] font-light text-[#77716e]'>
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. TECHNOLOGY STACK */}
        <section aria-labelledby='stack-heading'>
          <SectionLabel index='03' title='Technology Stack' />
          <h2 id='stack-heading' className='font-ea-display mb-6 text-2xl font-black tracking-[-0.025em] text-[#171412] uppercase sm:text-3xl'>
            Grouped Services &amp; Tools
          </h2>
          <GroupedTechStack project={project} />
        </section>

        {/* F. IMPLEMENTATION */}
        <section aria-labelledby='implementation-heading' className='space-y-6'>
          <SectionLabel index='04' title='Implementation' />
          <h2 id='implementation-heading' className='font-ea-display text-2xl font-black tracking-[-0.025em] text-[#171412] uppercase sm:text-3xl'>
            Development, Infrastructure &amp; Deployment
          </h2>
          {project.workflowImage && (
            <div className='overflow-hidden rounded-[12px] border border-[#171412]/12 bg-[#efe9df]'>
              <button
                type='button'
                onClick={() => setLightboxIndex(workflowSlideIdx)}
                aria-label={`Inspect workflow plate for ${project.title}`}
                className='group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#f6f4f0] text-left'
              >
                <Image
                  src={project.workflowImage.src}
                  alt={project.workflowImage.alt}
                  width={1200}
                  height={675}
                  loading='lazy'
                  unoptimized
                  className='h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]'
                />
                <span className='font-ea-mono pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#171412]/85 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                  <ExpandIcon className='h-3 w-3 text-[#ff4829]' />
                  Inspect Flow
                </span>
              </button>
              <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#171412]/10 bg-[#f6f4f0] px-4 py-2.5'>
                <span className='font-ea-mono text-[10.5px] font-medium tracking-[0.14em] text-[#ff4829] uppercase'>
                  {project.workflowImage.label}
                </span>
                <p className='text-[13px] font-light text-[#171412]/80'>
                  {project.workflowImage.caption}
                </p>
              </div>
            </div>
          )}
          <ImplementationPillars project={project} />
          <ProjectPipelineVisual steps={workflowSteps} />
        </section>

        {/* G. VISUAL GALLERY */}
        <section aria-label='Project visual gallery'>
          <SectionLabel index='05' title='Visual Gallery' />
          <ProjectGallery
            items={galleryItems}
            eyebrow='Expandable 16:9 Plates'
            title='System & Infrastructure Visuals'
            notice={
              project.isPlaceholderVisuals
                ? 'Plates below are project-specific architectural illustrations created from documented specifications; live deployment screenshots are not present in workspace files.'
                : 'Click any plate or thumbnail to open the fullscreen lightbox viewer.'
            }
            lightboxIndex={lightboxIndex}
            onLightboxChange={setLightboxIndex}
          />
        </section>

        {/* H. ENGINEERING INSIGHTS */}
        <section aria-labelledby='insights-heading'>
          <SectionLabel index='06' title='Engineering Insights' />
          <h2 id='insights-heading' className='font-ea-display mb-6 text-2xl font-black tracking-[-0.025em] text-[#171412] uppercase sm:text-3xl'>
            Challenges, Solutions &amp; Key Learnings
          </h2>

          <div className='grid gap-6 lg:grid-cols-3'>
            <div className='rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-6'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Technical Challenges
              </p>
              <p className='mt-3 text-[14.5px] leading-[1.7] font-light text-[#171412]/90'>
                {project.problem}
              </p>
            </div>

            <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6'>
              <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                Solutions Implemented
              </p>
              <ul className='mt-3 space-y-2.5'>
                {project.solution.map(step => (
                  <li key={step} className='flex gap-2.5 text-[14px] leading-[1.6] font-light text-[#171412]/90'>
                    <span aria-hidden className='mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='rounded-[12px] border border-[#171412]/12 bg-[#171412] p-6 text-[#f6f4f0]'>
              <div className='flex items-center justify-between gap-2'>
                <p className='font-ea-mono text-[10.5px] font-semibold tracking-[0.18em] text-[#ff4829] uppercase'>
                  Key Learnings
                </p>
                <LightbulbIcon className='h-4 w-4 text-[#ff4829]' aria-hidden />
              </div>
              <ul className='mt-3 space-y-2.5'>
                {learnings.map(item => (
                  <li key={item} className='flex gap-2.5 text-[14px] leading-[1.6] font-light text-[#f6f4f0]/90'>
                    <span aria-hidden className='text-[#ff4829]'>/</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section aria-labelledby='related-heading' className='border-t border-[#171412]/15 pt-10'>
          <div className='mb-8 flex flex-wrap items-end justify-between gap-4'>
            <div>
              <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
                <span className='text-[#ff4829]'>07</span> / Continue Exploring
              </p>
              <h2 id='related-heading' className='font-ea-display mt-2 text-2xl font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-3xl'>
                Related Case Studies
              </h2>
            </div>
            <InkButton label='Back to All Projects' href='/projects' icon='right' />
          </div>

          <div className='grid gap-6 md:grid-cols-2'>
            {relatedProjects.map((rel, idx) => (
              <ProjectCard
                key={rel.id}
                project={rel}
                index={idx}
                projectNumber={PROJECTS.findIndex(p => p.id === rel.id) + 1}
              />
            ))}
          </div>
        </section>

        {/* I. CASE STUDY PAGINATION FOOTER */}
        <nav
          aria-label='Project case study navigation'
          className='flex flex-wrap items-center justify-between gap-4 border-t border-[#171412]/15 pt-8'
        >
          <Link href={`/projects/${prevProject.id}`} className='ea-cta'>
            <span className='ea-cta-label'>Prev: {prevProject.shortLabel}</span>
            <span aria-hidden className='ea-cta-mark'>
              <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
              <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
            </span>
          </Link>

          <Link
            href='/projects'
            className='font-ea-mono inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
          >
            <ArrowLeftIcon className='h-3.5 w-3.5' />
            Back to All Projects
          </Link>

          <InkButton
            label={`Next: ${nextProject.shortLabel}`}
            href={`/projects/${nextProject.id}`}
            icon='right'
          />
        </nav>
      </main>

      {/* Site Footer */}
      <footer className='mt-8 border-t border-[#171412]/15 bg-[#171412] text-[#f6f4f0]'>
        <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-4 pt-8 pb-[calc(3.5rem+env(safe-area-inset-bottom))] font-ea-mono text-[11px] tracking-[0.16em] text-[#f6f4f0]/65 uppercase sm:pb-[calc(2.5rem+env(safe-area-inset-bottom))]`}>
          <span>© 2026 {CONTACT_INFO.fullName}</span>
          <Link href='/projects' className='inline-flex items-center gap-1.5 text-[#f6f4f0] transition-colors hover:text-[#ff4829]'>
            Back to All Projects
            <ArrowUpRightIcon className='h-3.5 w-3.5 text-[#ff4829]' />
          </Link>
        </div>
      </footer>
    </div>
  )
}
