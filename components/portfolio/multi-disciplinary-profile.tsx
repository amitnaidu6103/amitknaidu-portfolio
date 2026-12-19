'use client'

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { ManifestoNetwork } from '@/components/portfolio/ManifestoNetwork'
import { ServicesMarquee } from '@/components/portfolio/services-marquee'
import { FOCUS_SLIDES } from '@/data/profile'
import type { FocusRoleSlide, NetworkFocusKey } from '@/data/profile'

const EASE = [0.16, 1, 0.3, 1] as const

function PillarArtIcon({
  art,
  active,
}: {
  art: FocusRoleSlide['pillarArt']
  active: boolean
}) {
  const accent = '#FF4829'
  const ink = '#171412'

  switch (art) {
    case 'cloud':
      return (
        <svg viewBox='0 0 64 48' aria-hidden className='h-11 w-14 shrink-0 overflow-visible'>
          <path
            d='M16 36 H48 C53 36 56 32 56 27 C56 22 52 18 47 18 C45 10 38 6 30 6 C23 6 17 10 15 16 C11 16 7 20 7 25 C7 31 11 36 16 36 Z'
            fill='#FBF9F5'
            stroke={active ? accent : ink}
            strokeWidth='1.3'
          />
          <line x1='15' y1='25' x2='27' y2='25' stroke={ink} strokeOpacity='0.28' strokeWidth='1' strokeDasharray='2 2' />
          <line x1='18' y1='29' x2='34' y2='29' stroke={ink} strokeOpacity='0.28' strokeWidth='1' strokeDasharray='2 2' />
          <circle cx='44' cy='25' r='3.5' fill={accent} fillOpacity='0.22' stroke={accent} strokeWidth='1.1' />
        </svg>
      )
    case 'automation':
      return (
        <svg viewBox='0 0 64 48' aria-hidden className='h-11 w-14 shrink-0 overflow-visible'>
          <circle cx='32' cy='19' r='9' fill='#FBF9F5' stroke={active ? accent : ink} strokeWidth='1.25' />
          <circle cx='32' cy='19' r='3.5' fill={accent} />
          <path d='M32 6 V9 M32 29 V32 M19 19 H22 M42 19 H45 M23 10 L25 12 M39 26 L41 28 M41 10 L39 12 M25 26 L23 28' stroke={ink} strokeWidth='1.3' strokeLinecap='round' />
          <rect x='10' y='31' width='44' height='9' rx='4.5' fill='#EFE9DF' stroke={ink} strokeWidth='1.2' />
          <circle cx='20' cy='35.5' r='1.7' fill={ink} />
          <circle cx='32' cy='35.5' r='1.7' fill={accent} />
          <circle cx='44' cy='35.5' r='1.7' fill={ink} />
        </svg>
      )
    case 'software':
      return (
        <svg viewBox='0 0 64 48' aria-hidden className='h-11 w-14 shrink-0 overflow-visible'>
          <polygon points='32,27 52,36 32,44 12,36' fill='#D7D0C6' stroke={ink} strokeWidth='1.15' />
          <polygon points='32,21 52,30 32,38 12,30' fill='#EFE9DF' stroke={ink} strokeWidth='1.15' />
          <polygon points='32,14 52,23 32,31 12,23' fill='#FBF9F5' stroke={active ? accent : ink} strokeWidth='1.25' />
          <rect x='21' y='5' width='22' height='13' rx='2' fill='#FBF9F5' stroke={ink} strokeWidth='1.2' />
          <text x='32' y='14.5' textAnchor='middle' fontFamily='var(--font-ibm-plex-mono), monospace' fontSize='8.5' fontWeight='500' fill={accent}>
            {'</>'}
          </text>
        </svg>
      )
    case 'systems':
      return (
        <svg viewBox='0 0 64 48' aria-hidden className='h-11 w-14 shrink-0 overflow-visible'>
          <ellipse cx='32' cy='24' rx='24' ry='10' fill='none' stroke={ink} strokeOpacity='0.35' strokeWidth='1.1' transform='rotate(-22 32 24)' />
          <ellipse cx='32' cy='24' rx='24' ry='10' fill='none' stroke={accent} strokeOpacity='0.65' strokeWidth='1.1' transform='rotate(22 32 24)' />
          <polygon points='32,14 41,19 32,24 23,19' fill='#FBF9F5' stroke={ink} strokeWidth='1.2' />
          <polygon points='23,19 32,24 32,34 23,29' fill='#EFE9DF' stroke={ink} strokeWidth='1.2' />
          <polygon points='32,24 41,19 41,29 32,34' fill={accent} fillOpacity='0.85' stroke={ink} strokeWidth='1.2' />
          <circle cx='14' cy='15' r='2.3' fill={ink} />
          <circle cx='50' cy='31' r='2.3' fill={accent} />
        </svg>
      )
  }
}

function OrbitalEcosystemVisual({
  callouts,
  reduceMotion,
  isInView,
}: {
  callouts: [string, string, string, string]
  reduceMotion: boolean | null
  isInView: boolean
}) {
  const shouldSpin = reduceMotion === false && isInView

  return (
    <svg
      viewBox='0 0 290 220'
      role='img'
      aria-label='Interactive engineering capabilities orbital graphic'
      className='mx-auto h-auto w-full max-w-[290px] overflow-visible select-none'
    >
      {/* Subtle floor glow ellipses */}
      <ellipse cx='106' cy='188' rx='66' ry='16' fill='none' stroke='#FF4829' strokeOpacity='0.35' strokeWidth='1' strokeDasharray='2 4' />
      <ellipse cx='106' cy='188' rx='36' ry='9' fill='#FF4829' fillOpacity='0.14' />

      {/* Outer orbital shell */}
      <circle cx='106' cy='104' r='64' fill='#FBF9F5' fillOpacity='0.45' stroke='#171412' strokeOpacity='0.28' strokeWidth='1.1' />
      <ellipse cx='106' cy='104' rx='64' ry='22' fill='none' stroke='#171412' strokeOpacity='0.22' strokeWidth='1' strokeDasharray='2 3' />

      <motion.g
        style={{ transformOrigin: '106px 104px' }}
        animate={shouldSpin ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
      >
        <ellipse cx='106' cy='104' rx='62' ry='26' fill='none' stroke='#171412' strokeOpacity='0.25' strokeWidth='1' transform='rotate(-26 106 104)' />
        <ellipse cx='106' cy='104' rx='62' ry='26' fill='none' stroke='#FF4829' strokeOpacity='0.45' strokeWidth='1' transform='rotate(28 106 104)' />
        <circle cx='66' cy='54' r='4.2' fill='#FF4829' />
        <circle cx='158' cy='96' r='3.5' fill='#FF4829' />
        <circle cx='102' cy='146' r='4' fill='#FF4829' />
      </motion.g>

      {/* Center coral cloud core */}
      <path
        d='M88 113 H124 C129 113 132 109 132 105 C132 101 129 98 125 97 C123 90 116 86 108 86 C102 86 96 89 94 94 C91 93 88 94 86 96 C82 99 81 104 83 108 C83 111 85 113 88 113 Z'
        fill='#FBF9F5'
        stroke='#FF4829'
        strokeWidth='1.65'
      />

      {/* Callout leader lines & right technical labels */}
      {[
        { label: callouts[0], x: 148, y: 52, ly: 48, dotY: 48, accent: false },
        { label: callouts[1], x: 162, y: 84, ly: 80, dotY: 80, accent: true },
        { label: callouts[2], x: 162, y: 122, ly: 118, dotY: 118, accent: false },
        { label: callouts[3], x: 148, y: 154, ly: 150, dotY: 150, accent: false },
      ].map(item => (
        <g key={item.label}>
          <circle cx={item.x - 16} cy={item.dotY} r='2.6' fill={item.accent ? '#FF4829' : '#171412'} />
          <line x1={item.x - 12} y1={item.ly} x2='184' y2={item.ly} stroke='#171412' strokeOpacity='0.45' strokeWidth='1' />
          <text
            x='188'
            y={item.y - 1}
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8'
            fontWeight='500'
            letterSpacing='0.1em'
            fill='#171412'
          >
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function MultiDisciplinaryProfile() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { once: false, amount: 0.08 })

  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredNode, setHoveredNode] = useState<NetworkFocusKey | null>(null)

  const activeSlide = FOCUS_SLIDES[activeIndex] ?? FOCUS_SLIDES[0]

  const handlePrev = () => {
    setActiveIndex(prev => (prev - 1 + FOCUS_SLIDES.length) % FOCUS_SLIDES.length)
  }

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % FOCUS_SLIDES.length)
  }

  const handleNodeHover = (nodeId: NetworkFocusKey | null) => {
    setHoveredNode(nodeId)
    if (!nodeId) return
    const matched = FOCUS_SLIDES.findIndex(s => s.linkedNodes.includes(nodeId))
    if (matched >= 0) setActiveIndex(matched)
  }

  const activeNetworkPayload = hoveredNode
    ? { number: activeSlide.number, linkedNodes: [hoveredNode] as NetworkFocusKey[] }
    : { number: activeSlide.number, linkedNodes: activeSlide.linkedNodes }

  return (
    <div ref={sectionRef} className='bg-[#F6F4F0] text-[#171412]'>
      {/* 01 / PROFILE — Multi-Disciplinary Focus Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
        className='mb-8 flex flex-col gap-3 border-b border-[#171412]/15 pb-5 md:mb-10 md:flex-row md:items-end md:justify-between'
      >
        <div>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716E] uppercase'>
            <span className='text-[#FF4829]'>01</span> / Profile
          </p>
          <h2 className='font-ea-display mt-2 text-[clamp(1.65rem,5vw,3rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#171412] uppercase'>
            Multi-Disciplinary Focus
          </h2>
        </div>
        <span aria-hidden className='hidden h-[2px] w-14 bg-[#FF4829] md:block' />
      </motion.div>

      {/* Primary Asymmetric Bento Grid matching User Wireframe + Editorial Visual */}
      <div className='grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6'>
        {/* LEFT COLUMN (col-span-5): Manifesto Visual Panel + 4 Pillar Role Switcher Cards */}
        <div className='flex flex-col gap-4 lg:col-span-5'>
          {/* Top-Left Panel: Manifesto Headline + Ink Swoosh + Isometric Cloud Network */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
            className='rounded-[12px] border border-[#171412]/18 bg-[#efe9df]/70 p-5 sm:p-6'
          >
            <div className='text-center'>
              <p className='font-ea-display text-[17px] leading-[1.08] font-black tracking-[-0.02em] text-[#171412] uppercase sm:text-[19px]'>
                I DON&apos;T JUST WRITE CODE.
              </p>
              <p className='font-ea-display mt-0.5 text-[17px] leading-[1.08] font-black tracking-[-0.02em] text-[#FF4829] uppercase sm:text-[19px]'>
                I BUILD THE SYSTEMS BEHIND IT.
              </p>
              <svg viewBox='0 0 240 12' aria-hidden className='mx-auto mt-1.5 h-2.5 w-48 overflow-visible'>
                <path
                  d='M6 7 C 64 2, 168 2, 234 7 C 168 6, 82 7, 26 10'
                  fill='none'
                  stroke='#171412'
                  strokeWidth='1.1'
                  strokeLinecap='round'
                />
              </svg>
            </div>

            <div className='mx-auto mt-3 max-w-[355px]'>
              <ManifestoNetwork
                activePrinciple={activeNetworkPayload}
                onNodeHover={handleNodeHover}
                reduceMotion={reduceMotion}
                isInView={isInView}
              />
            </div>
          </motion.div>

          {/* Bottom-Left 2x2 Pillar Cards (Click to switch active role in Right Panel) */}
          <div className='grid auto-rows-fr grid-cols-1 gap-3.5 sm:grid-cols-2'>
            {FOCUS_SLIDES.map((slide, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type='button'
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={selected}
                  className={`group flex h-full items-center gap-3 rounded-[10px] border px-4 py-4 text-left transition-all duration-300 ${
                    selected
                      ? 'border-[#171412] bg-[#fbf9f5] shadow-[0_12px_28px_-18px_rgba(23,20,18,0.35)]'
                      : 'border-[#171412]/18 bg-[#efe9df]/65 hover:border-[#171412]/50 hover:bg-[#fbf9f5]/85'
                  }`}
                >
                  <PillarArtIcon art={slide.pillarArt} active={selected} />

                  <div className='min-w-0 flex-1'>
                    <p className='font-ea-display text-[13px] leading-[1.15] font-black tracking-[-0.015em] text-[#171412] uppercase'>
                      {slide.pillarTitle}
                    </p>
                    <p className='font-ea-mono mt-1 truncate text-[10px] tracking-[0.04em] text-[#77716E]'>
                      {slide.pillarSubtitle}
                    </p>
                    <span
                      aria-hidden
                      className={`mt-2 block h-[2px] origin-left rounded-full transition-all duration-300 ${
                        selected ? 'w-10 bg-[#FF4829]' : 'w-6 bg-[#FF4829]/60 group-hover:w-9 group-hover:bg-[#FF4829]'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (col-span-7): Large Interactive Role Showcase Card + Pagination Dots */}
        <div className='flex flex-col justify-between lg:col-span-7'>
          <div className='relative flex flex-1 flex-col justify-between overflow-hidden rounded-[12px] border border-[#171412]/18 bg-[#efe9df]/70 p-6 sm:p-8 lg:p-10'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
                className='relative z-10 flex flex-1 flex-col justify-between'
              >
                {/* Upper Multi-Zone Spread inside Right Showcase Box */}
                <div className='grid items-center gap-7 md:grid-cols-12 xl:gap-8'>
                  {/* Zone 1: Role Tag, Giant Coral Numeral & Engraved Ridge Horizon */}
                  <div className='relative flex flex-col justify-between md:col-span-5 xl:col-span-4'>
                    <div>
                      <p className='font-ea-mono text-[11px] leading-[1.35] font-medium tracking-[0.16em] text-[#171412] uppercase'>
                        {activeSlide.roleTitle}
                      </p>
                      <span aria-hidden className='mt-2.5 block h-[2px] w-10 bg-[#FF4829]' />
                    </div>

                    <div className='relative mt-5 min-h-[180px] select-none sm:min-h-[220px]'>
                      <span className='font-ea-display block text-[5rem] leading-[0.82] font-black tracking-[-0.04em] text-[#FF4829] italic sm:text-[5.75rem] xl:text-[6.25rem]'>
                        {activeSlide.number}
                      </span>

                      {/* Solar Disc & Engraved Geometric Mountain / Horizon Accent */}
                      <svg
                        viewBox='0 0 220 110'
                        aria-hidden
                        className='-mt-5 h-auto w-full max-w-[215px] overflow-visible'
                      >
                        <circle cx='164' cy='58' r='26' fill='#FF4829' fillOpacity='0.9' />
                        <path
                          d='M6 98 L46 68 L74 80 L114 34 L144 68 L166 56 L212 96'
                          fill='#EFE9DF'
                          stroke='#171412'
                          strokeWidth='1.15'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M114 34 L106 62 L119 74 L112 94 M46 68 L38 86 M144 68 L136 88'
                          fill='none'
                          stroke='#171412'
                          strokeOpacity='0.45'
                          strokeWidth='0.9'
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Zone 2: Statement Headline, Details & Tech Badges */}
                  <div className='md:col-span-7 xl:col-span-5'>
                    <h3 className='font-ea-display text-[1.75rem] leading-[0.96] font-black tracking-[-0.03em] text-[#171412] uppercase sm:text-[2.1rem] xl:text-[2.25rem]'>
                      <span className='block'>{activeSlide.headlineLine1}</span>
                      <span className='block'>{activeSlide.headlineLine2}</span>
                      <span className='block text-[#FF4829]'>{activeSlide.headlineAccent}</span>
                    </h3>

                    <p className='font-ea-sans mt-4 text-[14.5px] leading-[1.68] font-light text-[#171412]/80 sm:text-[15px]'>
                      {activeSlide.summary}
                    </p>

                    <div className='mt-5 flex flex-wrap gap-2'>
                      {activeSlide.badges.map(badge => (
                        <span
                          key={badge}
                          className='font-ea-mono rounded-full border border-[#171412]/16 bg-[#fbf9f5] px-3 py-1 text-[10.5px] font-medium tracking-[0.08em] text-[#171412] uppercase'
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Zone 3: Orbital Ecosystem Sphere */}
                  <div className='hidden xl:col-span-3 xl:block'>
                    <OrbitalEcosystemVisual
                      callouts={activeSlide.orbitalCallouts}
                      reduceMotion={reduceMotion}
                      isInView={isInView}
                    />
                  </div>
                </div>

                {/* Bottom Divider Bar inside Right Showcase Box: centered CTA below 768px, split on 768px+ */}
                <div className='mt-8 flex flex-col items-center justify-center gap-4 border-t border-[#171412]/14 pt-6 text-center md:flex-row md:justify-between md:text-left'>
                  <span className='font-ea-mono rounded-full border border-[#171412]/12 bg-[#fbf9f5] px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-[#FF4829] uppercase'>
                    Role {activeSlide.number} / 0{FOCUS_SLIDES.length}
                  </span>

                  <InkButton
                    label={activeSlide.ctaLabel}
                    href={activeSlide.ctaHref}
                    icon='right'
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4 Interactive Role Switcher Pagination Dots below Right Box */}
          <div className='mt-5 flex items-center justify-center gap-4'>
            <button
              type='button'
              onClick={handlePrev}
              aria-label='Previous role profile'
              className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#F6F4F0]'
            >
              <ChevronLeftIcon className='h-4 w-4' />
            </button>

            <div className='flex items-center gap-3' role='tablist' aria-label='Select role profile'>
              {FOCUS_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type='button'
                    role='tab'
                    aria-selected={selected}
                    aria-label={`View ${slide.roleTitle}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-3.5 w-3.5 rounded-full border transition-all duration-300 ${
                      selected
                        ? 'scale-110 border-[#FF4829] bg-[#FF4829]'
                        : 'border-[#171412]/40 bg-[#EFE9DF] hover:border-[#171412]'
                    }`}
                  />
                )
              })}
            </div>

            <button
              type='button'
              onClick={handleNext}
              aria-label='Next role profile'
              className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171412]/25 text-[#171412] transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#F6F4F0]'
            >
              <ChevronRightIcon className='h-4 w-4' />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Moving Horizontal Services Strip */}
      <ServicesMarquee />
    </div>
  )
}
