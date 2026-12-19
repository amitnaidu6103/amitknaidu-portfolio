'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react'
import { TechIcon } from '@/components/portfolio/tech-icons'
import { useBodyScrollLock } from '@/lib/use-scroll-lock'
import type { ProjectItem } from '@/data/portfolio'

const noopSubscribe = () => () => {}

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
  const scrollBodyRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedRef = useRef<HTMLElement | null>(null)

  const [imageSelection, setImageSelection] = useState<{ projectId: string | null; index: number }>({
    projectId: null,
    index: 0,
  })
  const reduceMotion = useReducedMotion()
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)

  const activeIndex = selectedId ? projects.findIndex(p => p.id === selectedId) : -1
  const project = activeIndex >= 0 ? projects[activeIndex] : null
  const isOpen = Boolean(project)

  useEffect(() => {
    if (project?.id) {
      scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'auto' })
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

  const onSelectRef = useRef(onSelect)
  const onCloseRef = useRef(onClose)
  const prevProjectRef = useRef(prevProject)
  const nextProjectRef = useRef(nextProject)

  useEffect(() => {
    onSelectRef.current = onSelect
    onCloseRef.current = onClose
    prevProjectRef.current = prevProject
    nextProjectRef.current = nextProject
  })

  // Lock background page scroll cleanly without re-running across Prev/Next project switches
  useBodyScrollLock(isOpen)

  // Manage keyboard shortcuts & dialog focus without re-binding when project switches
  useEffect(() => {
    if (!isOpen) return

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    }, 20)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
      } else if (event.key === 'ArrowLeft' && prevProjectRef.current) {
        onSelectRef.current(prevProjectRef.current.id)
      } else if (event.key === 'ArrowRight' && nextProjectRef.current) {
        onSelectRef.current(nextProjectRef.current.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocusedRef.current?.focus({ preventScroll: true })
      previouslyFocusedRef.current = null
    }
  }, [isOpen])

  if (!isClient) return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key='project-detail-backdrop'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className='fixed inset-0 z-[100] flex items-start justify-center overflow-hidden bg-[#171412]/82 p-2.5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:p-6 sm:pt-8 lg:p-10'
          onClick={() => onCloseRef.current()}
        >
          <motion.div
            key='project-detail-sheet'
            role='dialog'
            aria-modal='true'
            aria-labelledby='project-detail-title'
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
            onClick={event => event.stopPropagation()}
            className='relative flex max-h-[calc(100dvh-1.5rem-env(safe-area-inset-bottom))] w-full max-w-[1180px] flex-col overflow-hidden rounded-[16px] border border-[#171412]/20 bg-[#f6f4f0] font-ea-sans text-[#171412] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.55)] sm:max-h-[calc(100dvh-4rem-env(safe-area-inset-bottom))] lg:max-h-[calc(100dvh-5rem)]'
          >
            {/* Pinned Top Header (always accessible while scrolling modal body) */}
            <div className='shrink-0 border-b border-[#171412]/15 bg-[#f6f4f0]'>
              <div className='flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4'>
                <div className='flex min-w-0 items-center gap-2.5 sm:gap-3'>
                  <span className='font-ea-mono shrink-0 rounded-full bg-[#171412] px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#f6f4f0] uppercase'>
                    <span className='mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff4829] align-middle' />
                    {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <span className='font-ea-mono truncate text-[10.5px] font-medium tracking-[0.16em] text-[#ff4829] uppercase sm:text-[11px] sm:tracking-[0.18em]'>
                    {project.category}
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type='button'
                  onClick={() => onCloseRef.current()}
                  aria-label='Close project details'
                  className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171412]'
                >
                  <XIcon className='h-4 w-4' />
                </button>
              </div>
            </div>

            {/* Dedicated Internal Scrollable Body */}
            <div
              ref={scrollBodyRef}
              className='flex-1 overflow-y-auto overscroll-contain touch-pan-y'
              style={{ WebkitOverflowScrolling: 'touch' }}
            >
              <AnimatePresence mode='wait'>
                <motion.div
                  key={project.id}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE }}
                  className='space-y-8 p-4 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:space-y-10 sm:p-8 lg:p-10'
                >
                {/* Header & Summary */}
                <div className='grid gap-6 border-b border-[#171412]/12 pb-8 lg:grid-cols-12 lg:items-end'>
                  <div className='min-w-0 lg:col-span-8'>
                    <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                      {project.roleContext}
                    </p>
                    <h2
                      id='project-detail-title'
                      className='font-ea-display mt-2 text-[clamp(1.5rem,5vw,2.6rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#171412] break-words uppercase'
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

                  {/* Primary Focused Frame with Crisp Focus-Shift */}
                  {(() => {
                    const activeSlide = project.images[activeImageIndex] ?? project.images[0]
                    if (!activeSlide) return null
                    return (
                      <div className='relative overflow-hidden rounded-[12px] border border-[#171412]/15 bg-[#efe9df]'>
                        <div className='relative aspect-[16/9] w-full overflow-hidden bg-[#f6f4f0]'>
                          <AnimatePresence mode='wait'>
                            <motion.div
                              key={activeSlide.src}
                              initial={
                                reduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, scale: 0.985 }
                              }
                              animate={{ opacity: 1, scale: 1 }}
                              exit={
                                reduceMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, scale: 0.99 }
                              }
                              transition={{ duration: reduceMotion ? 0 : 0.28, ease: EASE }}
                              className='h-full w-full'
                            >
                              <Image
                                src={activeSlide.src}
                                alt={activeSlide.alt}
                                width={960}
                                height={540}
                                unoptimized
                                className='h-full w-full object-contain'
                              />
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#171412]/12 bg-[#fbf9f5] px-4 py-3 sm:px-5'>
                          <span className='font-ea-mono text-[11px] font-medium tracking-[0.16em] text-[#ff4829] uppercase'>
                            {activeSlide.label}
                          </span>
                          <p className='text-[13.5px] font-light text-[#171412]/80'>
                            {activeSlide.caption}
                          </p>
                        </div>
                      </div>
                    )
                  })()}

                  {/* Crisp Thumbnail Strip (no blur filters, readable on mobile & desktop) */}
                  <div className='mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
                    {project.images.map((img, idx) => {
                      const focused = idx === activeImageIndex
                      return (
                        <button
                          key={img.src}
                          type='button'
                          onClick={() => setActiveImageIndex(idx)}
                          aria-current={focused ? 'true' : undefined}
                          className={`group relative flex flex-col overflow-hidden rounded-[10px] border bg-[#efe9df] text-left transition-all duration-300 hover:-translate-y-0.5 ${
                            focused
                              ? 'border-[#ff4829] shadow-[0_10px_24px_-14px_rgba(255,72,41,0.38)]'
                              : 'border-[#171412]/15 hover:border-[#171412]/45'
                          }`}
                        >
                          <div className='aspect-[16/9] w-full overflow-hidden bg-[#f6f4f0]'>
                            <Image
                              src={img.src}
                              alt={img.alt}
                              width={960}
                              height={540}
                              unoptimized
                              className={`h-full w-full object-cover transition-transform duration-300 ${
                                focused ? 'scale-[1.02]' : 'group-hover:scale-[1.03]'
                              }`}
                            />
                          </div>
                          <div className='flex w-full items-center justify-between gap-2 border-t border-[#171412]/10 bg-[#fbf9f5] px-2.5 py-2 sm:px-3'>
                            <span className='font-ea-mono truncate text-[10px] font-medium tracking-[0.1em] text-[#171412] uppercase sm:tracking-[0.12em]'>
                              0{idx + 1} · {img.label}
                            </span>
                            {focused && (
                              <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                            )}
                          </div>
                          {focused && (
                            <span className='pointer-events-none absolute inset-0 rounded-[10px] ring-2 ring-[#ff4829] ring-inset' />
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

                {/* Bottom Switcher Footer: centered on mobile (<768px), split on desktop */}
                <div className='flex flex-col items-center justify-center gap-4 border-t border-[#171412]/15 pt-6 md:flex-row md:justify-between'>
                  {prevProject ? (
                    <button
                      type='button'
                      onClick={() => onSelectRef.current(prevProject.id)}
                      className='ea-cta'
                    >
                      <span className='ea-cta-label'>Prev: {prevProject.shortLabel}</span>
                      <span aria-hidden className='ea-cta-mark'>
                        <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                        <ArrowLeftIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                      </span>
                    </button>
                  ) : <span className='hidden md:block' />}

                  <Link
                    href={`/projects/${project.id}`}
                    onClick={() => onCloseRef.current()}
                    className='font-ea-mono inline-flex min-h-10 items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
                  >
                    Open Full Page
                    <ArrowUpRightIcon className='h-3.5 w-3.5 text-[#ff4829]' />
                  </Link>

                  {nextProject && (
                    <button
                      type='button'
                      onClick={() => onSelectRef.current(nextProject.id)}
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
