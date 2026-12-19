'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  InfoIcon,
  XIcon,
} from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const

export interface ProjectGalleryItem {
  src: string
  alt: string
  label: string
  caption: string
  kind?: string
}

interface ProjectGalleryProps {
  items: ProjectGalleryItem[]
  eyebrow?: string
  title?: string
  notice?: string
  /** Optional external control when another section (e.g. Hero/Architecture) opens the lightbox */
  lightboxIndex?: number | null
  onLightboxChange?: (index: number | null) => void
}

export function ProjectGallery({
  items,
  eyebrow = 'Visuals & Gallery',
  title = 'Architecture & Implementation Plates',
  notice,
  lightboxIndex: controlledIndex,
  onLightboxChange,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [internalLightboxIndex, setInternalLightboxIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()

  const isControlled = controlledIndex !== undefined
  const openIndex = isControlled ? controlledIndex : internalLightboxIndex

  const setOpenIndex = useCallback(
    (next: number | null) => {
      if (isControlled) {
        onLightboxChange?.(next)
      } else {
        setInternalLightboxIndex(next)
      }
    },
    [isControlled, onLightboxChange],
  )

  const stepLightbox = useCallback(
    (delta: number) => {
      if (openIndex === null || items.length === 0) return
      setOpenIndex((openIndex + delta + items.length) % items.length)
    },
    [openIndex, items.length, setOpenIndex],
  )

  useEffect(() => {
    if (openIndex === null) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
      if (event.key === 'ArrowLeft') stepLightbox(-1)
      if (event.key === 'ArrowRight') stepLightbox(1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [openIndex, setOpenIndex, stepLightbox])

  if (items.length === 0) return null

  const activeItem = items[activeIndex] ?? items[0]
  const lightboxItem = openIndex !== null ? items[openIndex] : null

  return (
    <div className='rounded-[14px] border border-[#171412]/15 bg-[#fbf9f5] p-6 sm:p-8'>
      {/* Gallery Header */}
      <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
        <div>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
            {eyebrow}
          </p>
          <h2 className='font-ea-display mt-1 text-xl font-black tracking-[-0.02em] text-[#171412] uppercase sm:text-2xl'>
            {title}
          </h2>
        </div>

        <div className='flex items-center gap-2'>
          <button
            type='button'
            aria-label='Previous visual'
            onClick={() => setActiveIndex(prev => (prev - 1 + items.length) % items.length)}
            className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/30 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
          >
            <ChevronLeftIcon className='h-4 w-4' />
          </button>
          <button
            type='button'
            aria-label='Next visual'
            onClick={() => setActiveIndex(prev => (prev + 1) % items.length)}
            className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/30 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
          >
            <ChevronRightIcon className='h-4 w-4' />
          </button>
          <button
            type='button'
            onClick={() => setOpenIndex(activeIndex)}
            aria-label='Open full-screen preview'
            className='font-ea-mono inline-flex h-8 items-center gap-1.5 rounded-full border border-[#171412]/30 bg-[#f6f4f0] px-3 text-[10px] font-medium tracking-[0.14em] text-[#171412] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0]'
          >
            <ExpandIcon className='h-3 w-3' />
            Lightbox
          </button>
        </div>
      </div>

      {notice && (
        <div className='mb-4 flex items-center gap-2.5 rounded-[8px] border border-[#171412]/12 bg-[#efe9df] px-4 py-2.5 text-[13px] text-[#171412]/85'>
          <InfoIcon className='h-4 w-4 shrink-0 text-[#ff4829]' />
          <span>{notice}</span>
        </div>
      )}

      {/* Primary Focus-Shift Preview (16:9, clickable for lightbox) */}
      <div className='overflow-hidden rounded-[12px] border border-[#171412]/15 bg-[#efe9df]'>
        <button
          type='button'
          onClick={() => setOpenIndex(activeIndex)}
          aria-label={`Inspect ${activeItem.label} in lightbox`}
          className='group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden text-left'
        >
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeItem.src}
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
                src={activeItem.src}
                alt={activeItem.alt}
                width={960}
                height={540}
                loading='lazy'
                unoptimized
                className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]'
              />
            </motion.div>
          </AnimatePresence>

          <span className='font-ea-mono pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#171412]/88 px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
            <ExpandIcon className='h-3 w-3 text-[#ff4829]' />
            Click to Expand
          </span>
        </button>

        <div className='flex flex-wrap items-center justify-between gap-2 border-t border-[#171412]/12 bg-[#fbf9f5] px-5 py-3'>
          <div className='flex items-center gap-2.5'>
            <span className='font-ea-mono text-[11px] font-medium tracking-[0.16em] text-[#ff4829] uppercase'>
              {activeItem.label}
            </span>
            {activeItem.kind && (
              <span className='font-ea-mono rounded-full border border-[#171412]/15 bg-[#efe9df] px-2.5 py-0.5 text-[9.5px] tracking-[0.12em] text-[#77716e] uppercase'>
                {activeItem.kind}
              </span>
            )}
          </div>
          <p className='text-[13.5px] font-light text-[#171412]/80'>
            {activeItem.caption}
          </p>
        </div>
      </div>

      {/* Responsive 16:9 Thumbnail Grid */}
      <div className='mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3'>
        {items.map((img, idx) => {
          const focused = idx === activeIndex
          return (
            <button
              key={`${img.src}-${idx}`}
              type='button'
              onClick={() => setActiveIndex(idx)}
              onDoubleClick={() => setOpenIndex(idx)}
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
                  loading='lazy'
                  unoptimized
                  className={`h-full w-full object-cover transition-transform duration-300 ${
                    focused ? 'scale-[1.02]' : 'group-hover:scale-[1.03]'
                  }`}
                />
              </div>
              <div className='flex w-full items-center justify-between gap-2 border-t border-[#171412]/10 bg-[#fbf9f5] px-2.5 py-2 sm:px-3'>
                <span className='font-ea-mono truncate text-[10px] font-medium tracking-[0.1em] text-[#171412] uppercase sm:tracking-[0.12em]'>
                  {String(idx + 1).padStart(2, '0')} · {img.label}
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

      {/* Clickable Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && openIndex !== null && (
          <motion.div
            key='project-gallery-lightbox'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenIndex(null)}
            role='dialog'
            aria-modal='true'
            aria-label={`Image preview: ${lightboxItem.label}`}
            className='fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-[#171412]/90 p-3 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-6 lg:p-8'
          >
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: EASE }}
              onClick={event => event.stopPropagation()}
              className='relative my-auto flex max-h-[calc(100dvh-2rem)] w-full max-w-[1160px] flex-col overflow-hidden rounded-[14px] border border-[#f6f4f0]/15 bg-[#f6f4f0] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)]'
            >
              {/* Lightbox Header (always visible) */}
              <div className='flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#171412]/12 bg-[#fbf9f5] px-4 py-3 sm:px-5 sm:py-3.5'>
                <div className='flex min-w-0 items-center gap-2.5 sm:gap-3'>
                  <span className='font-ea-mono shrink-0 rounded-full bg-[#171412] px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase sm:px-3'>
                    {String(openIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                  <span className='font-ea-mono truncate text-[10.5px] font-medium tracking-[0.14em] text-[#ff4829] uppercase sm:text-[11px] sm:tracking-[0.16em]'>
                    {lightboxItem.label}
                  </span>
                  {lightboxItem.kind && (
                    <span className='font-ea-mono hidden rounded-full border border-[#171412]/15 bg-[#efe9df] px-2.5 py-0.5 text-[9.5px] tracking-[0.12em] text-[#77716e] uppercase sm:inline-block'>
                      {lightboxItem.kind}
                    </span>
                  )}
                </div>

                <div className='flex shrink-0 items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => stepLightbox(-1)}
                    aria-label='Previous image in lightbox'
                    className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                  >
                    <ChevronLeftIcon className='h-4 w-4' />
                  </button>
                  <button
                    type='button'
                    onClick={() => stepLightbox(1)}
                    aria-label='Next image in lightbox'
                    className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
                  >
                    <ChevronRightIcon className='h-4 w-4' />
                  </button>
                  <button
                    type='button'
                    onClick={() => setOpenIndex(null)}
                    aria-label='Close image lightbox'
                    className='inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform hover:scale-105'
                  >
                    <XIcon className='h-4 w-4' />
                  </button>
                </div>
              </div>

              {/* Scrollable Image + Caption Body on tight mobile screens */}
              <div className='flex-1 overflow-y-auto overscroll-contain'>
                <div className='aspect-[16/9] max-h-[68dvh] w-full overflow-hidden bg-[#efe9df]'>
                  <Image
                    src={lightboxItem.src}
                    alt={lightboxItem.alt}
                    width={960}
                    height={540}
                    unoptimized
                    className='h-full w-full object-contain'
                  />
                </div>

                {/* Lightbox Caption Bar */}
                <div className='border-t border-[#171412]/12 bg-[#fbf9f5] px-4 py-3 sm:px-5 sm:py-3.5'>
                  <p className='text-[13.5px] leading-[1.55] font-light text-[#171412]/85 sm:text-[14px]'>
                    {lightboxItem.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
