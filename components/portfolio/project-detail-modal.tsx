'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react'
import { TechIcon } from '@/components/portfolio/tech-icons'
import type { ProjectItem } from '@/data/portfolio'

const EASE = [0.16, 1, 0.3, 1] as const

interface ProjectDetailModalProps {
  projects: ProjectItem[]
  selectedId: string | null
  onSelect: (id: string) => void
  onClose: () => void
}

export function ProjectDetailModal({
  projects,
  selectedId,
  onSelect,
  onClose,
}: ProjectDetailModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const [imageSelection, setImageSelection] = useState<{ projectId: string | null; index: number }>({
    projectId: null,
    index: 0,
  })
  const reduceMotion = useReducedMotion()

  const activeIndex = selectedId ? projects.findIndex(p => p.id === selectedId) : -1
  const project = activeIndex >= 0 ? projects[activeIndex] : null

  useEffect(() => {
    if (project?.id) {
      overlayRef.current?.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [project?.id])
  const activeImageIndex =
    project && imageSelection.projectId === project.id ? imageSelection.index : 0
  const setActiveImageIndex = (updater: number | ((prev: number) => number)) => {
    if (!project) return
    const current = imageSelection.projectId === project.id ? imageSelection.index : 0
    const next = typeof updater === 'function' ? updater(current) : updater
    setImageSelection({ projectId: project.id, index: next })
  }

  const prevProject =
    activeIndex >= 0 ? projects[(activeIndex - 1 + projects.length) % projects.length] : null
  const nextProject =
    activeIndex >= 0 ? projects[(activeIndex + 1) % projects.length] : null

  // Keyboard navigation: Escape closes, Left/Right switches projects
  useEffect(() => {
    if (!project) return

    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && prevProject) onSelect(prevProject.id)
      if (event.key === 'ArrowRight' && nextProject) onSelect(nextProject.id)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.documentElement.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, prevProject, nextProject, onSelect, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={overlayRef}
          key='project-detail-backdrop'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className='fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#171412]/75 p-3 backdrop-blur-sm sm:p-6 lg:p-10'
          onClick={onClose}
        >
          <motion.div
            key='project-detail-sheet'
            role='dialog'
            aria-modal='true'
            aria-labelledby='project-detail-title'
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.985 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={event => event.stopPropagation()}
            className='relative my-auto w-full max-w-[1180px] overflow-hidden rounded-[16px] border border-[#171412]/20 bg-[#f6f4f0] font-ea-sans text-[#171412] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.55)]'
          >
            {/* Sticky Top Bar */}
            <div className='sticky top-0 z-20 border-b border-[#171412]/15 bg-[#f6f4f0]/95 backdrop-blur-md'>
              <div className='flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8'>
                <div className='flex items-center gap-3'>
                  <span className='font-ea-mono rounded-full bg-[#171412] px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#f6f4f0] uppercase'>
                    <span className='mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff4829] align-middle' />
                    {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <span className='font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#ff4829] uppercase'>
                    {project.category}
                  </span>
                </div>

                <button
                  type='button'
                  onClick={onClose}
                  aria-label='Close project details'
                  className='inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform hover:scale-105'
                >
                  <XIcon className='h-4 w-4' />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <AnimatePresence mode='wait'>
              <motion.div
                key={project.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
                className='space-y-10 p-5 sm:p-8 lg:p-10'
              >
                {/* Header & Summary */}
                <div className='grid gap-6 border-b border-[#171412]/12 pb-8 lg:grid-cols-12 lg:items-end'>
                  <div className='lg:col-span-8'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                      {project.roleContext}
                    </p>
                    <h2
                      id='project-detail-title'
                      className='font-ea-display mt-2 text-2xl leading-[0.98] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-4xl lg:text-[2.6rem]'
                    >
                      {project.title}
                    </h2>
                  </div>
                  <p className='text-[15px] leading-[1.65] font-light text-[#171412]/85 lg:col-span-4'>
                    {project.summary}
                  </p>
                </div>

                {/* Focus Shift Image Gallery */}
                <div>
                  <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                      <span className='text-[#ff4829]'>Visuals</span> / Focus-Shift Gallery
                    </p>
                    <div className='flex items-center gap-2'>
                      <button
                        type='button'
                        aria-label='Previous visual'
                        onClick={() =>
                          setActiveImageIndex(
                            prev => (prev - 1 + project.images.length) % project.images.length
                          )
                        }
                        className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/30 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                      >
                        <ChevronLeftIcon className='h-4 w-4' />
                      </button>
                      <span className='font-ea-mono text-[11px] tracking-[0.14em] text-[#77716e]'>
                        0{activeImageIndex + 1} / 0{project.images.length}
                      </span>
                      <button
                        type='button'
                        aria-label='Next visual'
                        onClick={() =>
                          setActiveImageIndex(prev => (prev + 1) % project.images.length)
                        }
                        className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/30 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                      >
                        <ChevronRightIcon className='h-4 w-4' />
                      </button>
                    </div>
                  </div>

                  {/* Primary Focused Frame with Blur -> Sharp Focus Shift */}
                  <div className='relative overflow-hidden rounded-[12px] border border-[#171412]/15 bg-[#efe9df]'>
                    <div className='relative aspect-[16/9] w-full overflow-hidden'>
                      <AnimatePresence mode='wait'>
                        <motion.div
                          key={project.images[activeImageIndex].src}
                          initial={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0.25, scale: 1.04, filter: 'blur(12px)' }
                          }
                          animate={
                            reduceMotion
                              ? { opacity: 1 }
                              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
                          }
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0.2, scale: 0.96, filter: 'blur(10px)' }
                          }
                          transition={{ duration: 0.5, ease: EASE }}
                          className='h-full w-full'
                        >
                          <Image
                            src={project.images[activeImageIndex].src}
                            alt={project.images[activeImageIndex].alt}
                            width={960}
                            height={540}
                            unoptimized
                            className='h-full w-full object-cover'
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#171412]/12 bg-[#fbf9f5] px-5 py-3'>
                      <span className='font-ea-mono text-[11px] font-medium tracking-[0.16em] text-[#ff4829] uppercase'>
                        {project.images[activeImageIndex].label}
                      </span>
                      <p className='text-[13.5px] font-light text-[#171412]/80'>
                        {project.images[activeImageIndex].caption}
                      </p>
                    </div>
                  </div>

                  {/* Focus-Shift Thumbnail Strip (inactive slides softly defocused & scaled down) */}
                  <div className='mt-3 grid grid-cols-3 gap-3'>
                    {project.images.map((img, idx) => {
                      const focused = idx === activeImageIndex
                      return (
                        <button
                          key={img.src}
                          type='button'
                          onClick={() => setActiveImageIndex(idx)}
                          className='group relative overflow-hidden rounded-[10px] border border-[#171412]/15 bg-[#efe9df] text-left'
                        >
                          <motion.div
                            animate={
                              reduceMotion
                                ? undefined
                                : {
                                    scale: focused ? 1 : 0.95,
                                    opacity: focused ? 1 : 0.55,
                                    filter: focused ? 'blur(0px)' : 'blur(2px)',
                                  }
                            }
                            transition={{ duration: 0.4, ease: EASE }}
                            className='aspect-[16/9] w-full overflow-hidden'
                          >
                            <Image
                              src={img.src}
                              alt={img.alt}
                              width={960}
                              height={540}
                              unoptimized
                              className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
                            />
                          </motion.div>
                          <div className='flex items-center justify-between bg-[#fbf9f5] px-3 py-2'>
                            <span className='font-ea-mono truncate text-[10px] font-medium tracking-[0.12em] text-[#171412] uppercase'>
                              0{idx + 1} · {img.label}
                            </span>
                            {focused && (
                              <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                            )}
                          </div>
                          {focused && (
                            <motion.span
                              layoutId={`project-focus-ring-${project.id}`}
                              transition={{ duration: 0.35, ease: EASE }}
                              className='pointer-events-none absolute inset-0 rounded-[10px] ring-2 ring-[#ff4829] ring-inset'
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Problem vs Solution */}
                <div className='grid gap-6 md:grid-cols-2'>
                  <div className='rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-6 sm:p-7'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                      01 / The Problem
                    </p>
                    <h3 className='font-ea-display mt-2 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      Engineering Challenge
                    </h3>
                    <p className='mt-3 text-[15px] leading-[1.7] font-light text-[#171412]/90'>
                      {project.problem}
                    </p>
                  </div>

                  <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-7'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                      02 / The Solutions
                    </p>
                    <h3 className='font-ea-display mt-2 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      How It Was Solved
                    </h3>
                    <ul className='mt-3 space-y-2.5 text-[14.5px] leading-[1.65] font-light text-[#171412]/90'>
                      {project.solution.map(step => (
                        <li key={step} className='flex gap-2.5'>
                          <span aria-hidden className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Project Architecture + Tech Stack */}
                <div className='grid gap-6 lg:grid-cols-12'>
                  <div className='rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-7 lg:col-span-7'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                      03 / Project Architecture
                    </p>
                    <h3 className='font-ea-display mt-2 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      System Layers &amp; Flow
                    </h3>
                    <div className='mt-4 divide-y divide-[#171412]/10'>
                      {project.architecture.map(node => (
                        <div key={node.layer} className='grid gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4'>
                          <span className='font-ea-mono text-[11px] font-medium tracking-[0.14em] text-[#ff4829] uppercase sm:col-span-4'>
                            {node.layer}
                          </span>
                          <div className='sm:col-span-8'>
                            <p className='text-[14.5px] font-semibold text-[#171412]'>{node.component}</p>
                            <p className='mt-0.5 text-[13.5px] font-light text-[#77716e]'>{node.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className='rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-6 sm:p-7 lg:col-span-5'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                      04 / Tech Stacks Used
                    </p>
                    <h3 className='font-ea-display mt-2 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase'>
                      Tools &amp; Technologies
                    </h3>
                    <ul className='mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2'>
                      {project.techStack.map(tech => (
                        <li
                          key={tech.name}
                          className='flex flex-col items-center justify-center gap-2 rounded-[8px] border border-[#171412]/10 bg-[#fbf9f5] px-2.5 py-3.5 text-center'
                        >
                          <TechIcon name={tech.icon} className='h-5 w-5 text-[#171412]' />
                          <span className='font-ea-mono text-[10.5px] font-medium text-[#171412]'>
                            {tech.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Switcher Footer */}
                <div className='flex flex-wrap items-center justify-between gap-4 border-t border-[#171412]/15 pt-6'>
                  {prevProject ? (
                    <button
                      type='button'
                      onClick={() => onSelect(prevProject.id)}
                      className='ea-cta'
                    >
                      <span className='ea-cta-label'>Prev: {prevProject.shortLabel}</span>
                      <span aria-hidden className='ea-cta-mark'>
                        <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                        <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                      </span>
                    </button>
                  ) : <span />}

                  <Link
                    href={`/projects/${project.id}`}
                    onClick={onClose}
                    className='font-ea-mono inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
                  >
                    Open Full Page
                    <ArrowUpRightIcon className='h-3.5 w-3.5 text-[#ff4829]' />
                  </Link>

                  {nextProject && (
                    <button
                      type='button'
                      onClick={() => onSelect(nextProject.id)}
                      className='ea-cta'
                    >
                      <span className='ea-cta-label'>Next: {nextProject.shortLabel}</span>
                      <span aria-hidden className='ea-cta-mark'>
                        <ArrowRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                        <ArrowRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                      </span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
