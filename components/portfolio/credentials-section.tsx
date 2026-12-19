'use client'

import { useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'
import { AwardIcon, CheckCircle2Icon, GraduationCapIcon } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION } from '@/data/portfolio'
import type { CertificationItem } from '@/data/portfolio'

const EASE = [0.16, 1, 0.3, 1] as const

function GlowCertCard({
  cert,
  index,
  selected,
  onSelect,
  reduceMotion,
}: {
  cert: CertificationItem
  index: number
  selected: boolean
  onSelect: () => void
  reduceMotion: boolean | null
}) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const glowBorder = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(255, 72, 41, 0.75), rgba(23, 20, 18, 0.14) 70%)`
  const innerSheen = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(255, 72, 41, 0.08), transparent 70%)`

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.04, ease: EASE }}
      className='h-full'
    >
      <motion.button
        type='button'
        onClick={onSelect}
        onPointerMove={handlePointerMove}
        aria-pressed={selected}
        whileHover={reduceMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.28, ease: EASE }}
        className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] p-[1.5px] text-left transition-shadow duration-300 ${
          selected
            ? 'shadow-[0_0_32px_-6px_rgba(255,72,41,0.5)]'
            : 'hover:shadow-[0_0_28px_-6px_rgba(255,72,41,0.4)]'
        }`}
      >
        {/* Animated cursor-following glowing border layer */}
        <motion.span
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-[12px] transition-opacity duration-300 ${
            selected ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
          }`}
          style={{ background: selected ? '#ff4829' : glowBorder }}
        />

        {/* Card interior */}
        <div className='relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[10.5px] bg-[#fbf9f5] p-5'>
          {/* Subtle surface sheen following cursor */}
          <motion.span
            aria-hidden
            className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
            style={{ background: innerSheen }}
          />

          <div className='relative z-10'>
            <div className='flex items-center justify-between gap-2'>
              <span className='font-ea-mono inline-flex items-center gap-1.5 rounded-full bg-[#171412] px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase'>
                <span className='h-1.5 w-1.5 rounded-full bg-[#ff4829]' />
                {cert.badge}
              </span>

              {/* Rotating dashed seal ring on hover */}
              <div className='relative flex h-8 w-8 items-center justify-center'>
                <span
                  aria-hidden
                  className={`absolute inset-0 rounded-full border border-dashed transition-transform duration-700 ${
                    selected
                      ? 'rotate-90 border-[#ff4829]'
                      : 'border-[#171412]/25 group-hover:rotate-90 group-hover:border-[#ff4829]'
                  }`}
                />
                <AwardIcon
                  className={`h-4 w-4 transition-colors duration-300 ${
                    selected ? 'text-[#ff4829]' : 'text-[#171412]/70 group-hover:text-[#ff4829]'
                  }`}
                />
              </div>
            </div>

            <p className='font-ea-mono mt-3 text-[10.5px] tracking-[0.14em] text-[#77716e] uppercase'>
              {cert.issuer} · {cert.level}
            </p>
            <h3 className='mt-1.5 text-[15.5px] leading-[1.4] font-semibold text-[#171412] transition-colors group-hover:text-[#ff4829]'>
              {cert.name}
            </h3>
          </div>

          <div className='relative z-10 mt-4'>
            <div className='flex flex-wrap gap-1.5'>
              {cert.focus.map(topic => (
                <span
                  key={topic}
                  className='font-ea-mono rounded-full border border-[#171412]/10 bg-[#efe9df]/80 px-2.5 py-0.5 text-[10px] text-[#171412]/85'
                >
                  {topic}
                </span>
              ))}
            </div>

            {/* Expanding vermilion bottom glow bar */}
            <div className='mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[#171412]/10'>
              <span
                className={`block h-full origin-left rounded-full bg-[#ff4829] transition-transform duration-500 ease-out ${
                  selected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  )
}

export function CredentialsContent() {
  const [selectedCertName, setSelectedCertName] = useState<string>(CERTIFICATIONS[0].name)
  const [activeEduIndex, setActiveEduIndex] = useState<number>(0)
  const reduceMotion = useReducedMotion()

  const selectedCert =
    CERTIFICATIONS.find(cert => cert.name === selectedCertName) ?? CERTIFICATIONS[0]

  return (
    <div className='grid gap-12 lg:grid-cols-12'>
      {/* Left: Interactive Glowing Certifications */}
      <div className='lg:col-span-7'>
        <div className='mb-5 flex items-center justify-between gap-3'>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
            Industry Certifications ({String(CERTIFICATIONS.length).padStart(2, '0')})
          </p>
        </div>

        <div className='grid gap-3.5 sm:grid-cols-2'>
          {CERTIFICATIONS.map((cert, idx) => (
            <GlowCertCard
              key={cert.name}
              cert={cert}
              index={idx}
              selected={selectedCert?.name === cert.name}
              onSelect={() => setSelectedCertName(cert.name)}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        {/* Active Credential Spotlight Footer */}
        <AnimatePresence mode='wait'>
          {selectedCert && (
            <motion.div
              key={selectedCert.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
              className='mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#171412]/15 bg-[#efe9df] px-5 py-3.5'
            >
              <div className='flex items-center gap-2.5'>
                <CheckCircle2Icon className='h-4 w-4 shrink-0 text-[#ff4829]' />
                <span className='text-[13.5px] font-medium text-[#171412]'>
                  {selectedCert.name}
                </span>
              </div>
              <span className='font-ea-mono text-[10.5px] tracking-[0.14em] text-[#77716e] uppercase'>
                {selectedCert.issuer} · {selectedCert.level}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Interactive Academic Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
        className='lg:col-span-5'
      >
        <div className='mb-5 flex items-center justify-between gap-3'>
          <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
            Academic Timeline
          </p>
          <span className='font-ea-mono inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.14em] text-[#ff4829] uppercase'>
            <GraduationCapIcon className='h-3.5 w-3.5' />
            Hover or Click
          </span>
        </div>

        <div className='relative rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-5 sm:p-6'>
          {/* Vertical timeline rail */}
          <span
            aria-hidden
            className='absolute top-9 bottom-9 left-[29px] w-[1.5px] bg-[#171412]/15 sm:left-[33px]'
          />

          <div className='space-y-3'>
            {EDUCATION.map((edu, idx) => {
              const active = idx === activeEduIndex
              return (
                <motion.button
                  key={edu.degree}
                  type='button'
                  onClick={() => setActiveEduIndex(idx)}
                  onMouseEnter={() => setActiveEduIndex(idx)}
                  whileHover={reduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`group relative flex w-full gap-4 rounded-[10px] border p-4 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#ff4829]/60 bg-[#fbf9f5] shadow-[0_0_26px_-8px_rgba(255,72,41,0.45)]'
                      : 'border-transparent bg-transparent hover:border-[#171412]/15 hover:bg-[#fbf9f5]/70'
                  }`}
                >
                  {/* Timeline node */}
                  <div className='relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center'>
                    {active && !reduceMotion && (
                      <span
                        aria-hidden
                        className='absolute inset-0 animate-ping rounded-full bg-[#ff4829]/45'
                      />
                    )}
                    <span
                      className={`h-2.5 w-2.5 rounded-full border-2 transition-colors ${
                        active
                          ? 'border-[#ff4829] bg-[#ff4829]'
                          : 'border-[#171412]/40 bg-[#efe9df] group-hover:border-[#ff4829]'
                      }`}
                    />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center justify-between gap-2'>
                      <span className='font-ea-mono text-[11px] font-medium tracking-[0.18em] text-[#ff4829] uppercase'>
                        {edu.year} · {edu.stage}
                      </span>
                      <span
                        className={`font-ea-mono rounded-full px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.12em] uppercase transition-colors ${
                          active
                            ? 'bg-[#171412] text-[#f6f4f0]'
                            : 'bg-[#171412]/8 text-[#171412]'
                        }`}
                      >
                        {edu.score}
                      </span>
                    </div>

                    <h3 className='mt-1.5 text-[16px] font-semibold text-[#171412]'>
                      {edu.degree}
                    </h3>
                    <p className='mt-1 text-[13.5px] font-light text-[#77716e]'>
                      {edu.institution}
                    </p>

                    {/* Animated score progress bar */}
                    <div className='mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#171412]/10'>
                      <motion.div
                        initial={false}
                        animate={{ width: `${edu.scorePct}%` }}
                        transition={{ duration: 0.65, ease: EASE }}
                        className={`h-full rounded-full transition-colors ${
                          active ? 'bg-[#ff4829]' : 'bg-[#171412]/35'
                        }`}
                      />
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
