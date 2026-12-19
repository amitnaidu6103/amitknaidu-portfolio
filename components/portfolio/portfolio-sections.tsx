'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { CredentialsContent } from '@/components/portfolio/credentials-section'
import { MultiDisciplinaryProfile } from '@/components/portfolio/multi-disciplinary-profile'
import { ProjectCard } from '@/components/portfolio/project-card'
import { TechIcon } from '@/components/portfolio/tech-icons'
import { trackPortfolioEvent } from '@/lib/analytics'

const ProjectDetailModal = dynamic(
  () => import('@/components/portfolio/project-detail-modal').then(m => m.ProjectDetailModal),
  { ssr: false }
)
import {
  CONTACT_INFO,
  EXPERIENCES,
  PROJECTS,
  SKILL_GROUPS,
} from '@/data/portfolio'
import type { ExperienceItem } from '@/data/portfolio'

const EASE = [0.16, 1, 0.3, 1] as const

// Matches the hero's .ea-wrap geometry (16px -> 24px -> 40px gutters, capped at 1440px and centered)
const CONTAINER =
  'mx-auto w-[min(calc(100%-32px),1440px)] sm:w-[min(calc(100%-48px),1440px)] lg:w-[min(calc(100%-80px),1440px)]'

const SectionHeader = ({
  index,
  eyebrow,
  title,
}: {
  index: string
  eyebrow: string
  title: string
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.55, ease: EASE }}
    className='mb-10 flex flex-col gap-3 border-b border-[#171412]/15 pb-6 md:mb-14 md:flex-row md:items-end md:justify-between'
  >
    <div>
      <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#77716e] uppercase'>
        <span className='text-[#ff4829]'>{index}</span> / {eyebrow}
      </p>
      <h2 className='font-ea-display mt-2 text-[clamp(1.65rem,5vw,3rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#171412] uppercase'>
        {title}
      </h2>
    </div>
    <span aria-hidden className='hidden h-[2px] w-14 bg-[#ff4829] md:block' />
  </motion.div>
)

const DESKTOP_QUERY = '(min-width: 1024px)'

function subscribeDesktopQuery(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktopQuery,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  )
}

function ExperienceCard({
  exp,
  index,
  total,
  progress,
  isDesktop,
  reduceMotion,
}: {
  exp: ExperienceItem
  index: number
  total: number
  progress: MotionValue<number>
  isDesktop: boolean
  reduceMotion: boolean | null
}) {
  const isLast = index === total - 1
  const targetScale = 1 - (total - 1 - index) * 0.032
  const rangeStart = index / total
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])
  const yShift = useTransform(progress, [rangeStart, 1], [0, -(total - 1 - index) * 6])
  const stickyActive = isDesktop

  return (
    <div
      className={isLast ? 'lg:sticky' : 'lg:sticky lg:mb-40 xl:mb-48'}
      style={
        stickyActive
          ? {
              top: `${24 + index * 48}px`,
              zIndex: index + 1,
            }
          : undefined
      }
    >
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.04, ease: EASE }}
        style={
          stickyActive && !reduceMotion
            ? {
                scale,
                y: yShift,
                transformOrigin: 'top center',
              }
            : undefined
        }
        className={`flex min-h-0 flex-col justify-between rounded-[14px] border border-[#171412]/16 shadow-[0_-12px_30px_-18px_rgba(23,20,18,0.18),0_20px_48px_-26px_rgba(23,20,18,0.26)] transition-colors lg:min-h-[420px] xl:min-h-[450px] ${
          index % 2 === 0 ? 'bg-[#fbf9f5]' : 'bg-[#efe9df]'
        }`}
      >
      {/* Top tab bar */}
      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-[#171412]/12 px-5 py-4 sm:px-8 lg:px-10'>
        <div className='flex min-w-0 items-center gap-2.5 sm:gap-3'>
          <span className='font-ea-mono shrink-0 text-[12px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span aria-hidden className='text-[#171412]/30'>/</span>
          <span className='font-ea-mono text-[11.5px] font-medium tracking-[0.14em] text-[#171412] uppercase sm:text-[12px] sm:tracking-[0.16em]'>
            {exp.company}
          </span>
        </div>
        <div className='flex flex-wrap items-center gap-3'>
          <span className='font-ea-mono hidden text-[11px] tracking-[0.15em] text-[#77716e] uppercase md:inline'>
            {exp.track}
          </span>
          <span className='font-ea-mono rounded-full bg-[#171412] px-3.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase sm:text-[11px]'>
            {exp.period}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className='grid gap-7 p-5 sm:p-8 md:grid-cols-12 md:gap-10 lg:gap-12 lg:p-12'>
        <div className='flex flex-col justify-between md:col-span-5'>
          <div>
            <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
              Role &amp; Organization
            </p>
            <h3 className='font-ea-display mt-3 text-[clamp(1.5rem,4.5vw,2.6rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#171412] break-words uppercase'>
              {exp.role}
            </h3>
            <p className='mt-4 text-[16px] font-medium text-[#171412] sm:text-[17px]'>
              {exp.company} <span className='text-[#ff4829]'>·</span>{' '}
              <span className='font-light text-[#77716e]'>{exp.location}</span>
            </p>
            <span aria-hidden className='mt-5 block h-[2px] w-12 bg-[#ff4829] sm:mt-6' />
          </div>

          <div className='mt-6 sm:mt-8'>
            <span className='font-ea-mono inline-block rounded-full border border-[#171412]/18 bg-[#f6f4f0] px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.12em] text-[#171412] uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.14em]'>
              {exp.track}
            </span>
          </div>
        </div>

        <div className='flex flex-col justify-between border-t border-[#171412]/10 pt-6 md:col-span-7 md:border-t-0 md:border-l md:pt-0 md:pl-10'>
          <div>
            <p className='font-ea-mono mb-4 text-[11px] font-medium tracking-[0.2em] text-[#77716e] uppercase sm:mb-5'>
              Key Contributions
            </p>
            <ul className='space-y-3.5 text-[15.5px] leading-[1.68] font-light text-[#171412]/90 sm:space-y-4 sm:text-[16.5px]'>
              {exp.highlights.map(point => (
                <li key={point} className='flex gap-3'>
                  <span aria-hidden className='mt-[10px] h-2 w-2 shrink-0 rounded-full bg-[#ff4829]' />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='mt-7 flex flex-wrap gap-2 border-t border-[#171412]/10 pt-5 sm:mt-8 sm:pt-6'>
            {exp.tags.map(tag => (
              <span
                key={tag}
                className={`font-ea-mono rounded-full px-3.5 py-1 text-[11px] tracking-[0.08em] text-[#171412] uppercase ${
                  index % 2 === 0 ? 'bg-[#efe9df]' : 'bg-[#fbf9f5]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
    </div>
  )
}

function InternshipStack() {
  const stackRef = useRef<HTMLDivElement>(null)
  const isDesktop = useIsDesktop()
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  })

  return (
    <div ref={stackRef} className='relative space-y-6 pb-4 lg:space-y-0 lg:pb-8'>
      {EXPERIENCES.map((exp, idx) => (
        <ExperienceCard
          key={`${exp.company}-${exp.role}`}
          exp={exp}
          index={idx}
          total={EXPERIENCES.length}
          progress={scrollYProgress}
          isDesktop={isDesktop}
          reduceMotion={reduceMotion}
        />
      ))}
    </div>
  )
}

export function PortfolioSections() {
  const router = useRouter()
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const reduceMotion = useReducedMotion()

  const featuredProjects = PROJECTS.slice(0, 4)

  useEffect(() => {
    const warmUp = () => {
      router.prefetch('/projects')
    }
    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (typeof win.requestIdleCallback === 'function' && typeof win.cancelIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(warmUp)
      return () => win.cancelIdleCallback?.(idleId)
    }
    const timer = window.setTimeout(warmUp, 400)
    return () => window.clearTimeout(timer)
  }, [router])

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      trackPortfolioEvent('contact_copy', { field })
      window.setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts
    }
  }

  return (
    <div className='bg-ea-page text-ea-ink font-ea-sans'>
      {/* 01 / MULTI-DISCIPLINARY FOCUS */}
      <section id='profile' className={`${CONTAINER} scroll-mt-6 overflow-x-clip border-t border-[#171412]/15 py-20 lg:py-28`}>
        <MultiDisciplinaryProfile />
      </section>

      {/* 02 / EXPERIENCE */}
      <section id='experience' className={`${CONTAINER} scroll-mt-6 border-t border-[#171412]/15 py-20 lg:py-28`}>
        <SectionHeader index='02' eyebrow='Experience' title='Internship Timeline' />
        <InternshipStack />
      </section>

      {/* 03 / SELECTED PROJECTS */}
      <section id='projects' className={`${CONTAINER} scroll-mt-6 border-t border-[#171412]/15 py-20 lg:py-28`}>
        <SectionHeader index='03' eyebrow='Selected Work' title='Projects & Systems' />

        <div className='grid gap-6 md:grid-cols-2'>
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={id => {
                setSelectedProjectId(id)
                trackPortfolioEvent('project_modal_open', { projectId: id, source: 'home' })
              }}
            />
          ))}
        </div>

        <div className='mt-10 flex flex-col items-center justify-center gap-4 border-t border-[#171412]/12 pt-8 text-center md:flex-row md:justify-between md:text-left'>
          <p className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e] uppercase'>
            Showing {String(featuredProjects.length).padStart(2, '0')} of {String(PROJECTS.length).padStart(2, '0')} Featured Systems
          </p>
          <InkButton label='Show All Projects' href='/projects' icon='right' />
        </div>
      </section>

      {/* 04 / TECHNICAL STACK */}
      <section id='skills' className={`${CONTAINER} scroll-mt-6 border-t border-[#171412]/15 py-20 lg:py-28`}>
        <SectionHeader index='04' eyebrow='Capabilities' title='Technical Stack' />

        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : idx * 0.04, ease: EASE }}
              className='flex flex-col rounded-[12px] border border-[#171412]/12 bg-[#efe9df] p-5 sm:p-7'
            >
              <p className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
                0{idx + 1} / Stack
              </p>
              <h3 className='font-ea-display mt-2 text-lg font-black tracking-[-0.02em] text-[#171412] uppercase'>
                {group.title}
              </h3>
              <ul className='mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3'>
                {group.items.map(item => (
                  <li
                    key={item.name}
                    className='group flex flex-col items-center justify-center gap-2 rounded-[8px] border border-[#171412]/10 bg-[#fbf9f5] px-2 py-3.5 text-center transition-colors hover:border-[#ff4829]/60'
                  >
                    <TechIcon
                      name={item.icon}
                      className='h-6 w-6 shrink-0 text-[#171412] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#ff4829]'
                    />
                    <span className='font-ea-mono text-[10.5px] leading-tight font-medium text-[#171412]'>
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 05 / CERTIFICATIONS & EDUCATION */}
      <section id='credentials' className={`${CONTAINER} scroll-mt-6 border-t border-[#171412]/15 py-20 lg:py-28`}>
        <SectionHeader index='05' eyebrow='Credentials' title='Certifications & Education' />
        <CredentialsContent />
      </section>

      {/* 06 / CONTACT & EDITORIAL INK FOOTER */}
      <footer id='contact' className='bg-[#171412] text-[#f6f4f0]'>
        <div
          className={`${CONTAINER} pt-14 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pt-20 lg:pb-[calc(5rem+env(safe-area-inset-bottom))]`}
        >
          <div className='grid gap-10 lg:grid-cols-12 lg:items-start'>
            {/* Left column: Availability, compact headline, and quick social icon pills */}
            <div className='lg:col-span-6'>
              <div className='flex items-center gap-3'>
                <span className='relative flex h-2.5 w-2.5'>
                  <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4829] opacity-60' />
                  <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff4829]' />
                </span>
                <p className='font-ea-mono text-[11px] font-medium tracking-[0.22em] text-[#f6f4f0]/65 uppercase'>
                  <span className='text-[#ff4829]'>06</span> / Let&apos;s Build Together
                </p>
              </div>

              <h2 className='font-ea-display mt-3.5 max-w-lg text-2xl leading-[1.06] font-black tracking-[-0.025em] uppercase sm:text-3xl lg:text-[2.25rem]'>
                Open for Cloud, DevOps &amp; Full Stack Roles.
              </h2>

              <p className='mt-4 max-w-md text-[15px] leading-[1.65] font-light text-[#f6f4f0]/75'>
                Based in {CONTACT_INFO.location}. Reach out for DevOps, Cloud Architecture,
                Java Spring Boot, or Next.js engineering opportunities.
              </p>

              {/* Social & quick action InkButtons matching portfolio style */}
              <div className='mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start'>
                <InkButton
                  label='LinkedIn'
                  href={CONTACT_INFO.linkedin}
                  icon='up-right'
                  leadingIcon={<TechIcon name='linkedin' className='h-4 w-4' />}
                  className='!border-[#f6f4f0]/40 !text-[#f6f4f0] before:!bg-[#ff4829] hover:!border-[#ff4829] hover:!text-[#f6f4f0]'
                />
                <InkButton
                  label='GitHub'
                  href={CONTACT_INFO.github}
                  icon='up-right'
                  leadingIcon={<TechIcon name='github' className='h-4 w-4' />}
                  className='!border-[#f6f4f0]/40 !text-[#f6f4f0] before:!bg-[#ff4829] hover:!border-[#ff4829] hover:!text-[#f6f4f0]'
                />
                <InkButton
                  label='Email Me'
                  href={`mailto:${CONTACT_INFO.email}`}
                  icon='right'
                  leadingIcon={<MailIcon className='h-4 w-4' />}
                  className='!border-[#f6f4f0]/40 !text-[#f6f4f0] before:!bg-[#ff4829] hover:!border-[#ff4829] hover:!text-[#f6f4f0]'
                />
              </div>
            </div>

            {/* Right column: Direct contact details card */}
            <div className='lg:col-span-6'>
              <div className='rounded-[12px] border border-[#f6f4f0]/15 bg-[#f6f4f0]/[0.04] p-5 sm:p-6'>
                <div className='flex items-center justify-between gap-4 border-b border-[#f6f4f0]/10 pb-4'>
                  <div className='flex min-w-0 items-center gap-3.5'>
                    <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4829]/15 text-[#ff4829]'>
                      <MailIcon className='h-4 w-4' />
                    </span>
                    <div className='min-w-0'>
                      <p className='font-ea-mono text-[10px] tracking-[0.2em] text-[#f6f4f0]/55 uppercase'>
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className='ea-link mt-0.5 inline-block break-all text-[14px] font-medium text-[#f6f4f0] sm:break-normal sm:text-[15px]'
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type='button'
                    onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                    aria-label='Copy email address'
                    className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f6f4f0]/20 text-[#f6f4f0]/80 transition-colors hover:border-[#ff4829] hover:text-[#ff4829]'
                  >
                    {copiedField === 'email' ? (
                      <CheckIcon className='h-4 w-4 text-[#ff4829]' />
                    ) : (
                      <CopyIcon className='h-4 w-4' />
                    )}
                  </button>
                </div>

                <div className='flex items-center justify-between gap-4 border-b border-[#f6f4f0]/10 py-4'>
                  <div className='flex items-center gap-3.5'>
                    <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4829]/15 text-[#ff4829]'>
                      <PhoneIcon className='h-4 w-4' />
                    </span>
                    <div>
                      <p className='font-ea-mono text-[10px] tracking-[0.2em] text-[#f6f4f0]/55 uppercase'>
                        Phone
                      </p>
                      <p className='mt-0.5 flex flex-wrap items-center gap-x-2 text-[14.5px] font-medium text-[#f6f4f0] sm:text-[15px]'>
                        <a href={`tel:${CONTACT_INFO.phones[0].replace(/\s+/g, '')}`} className='ea-link'>
                          {CONTACT_INFO.phones[0]}
                        </a>
                        <span className='text-[#ff4829]'>/</span>
                        <a href={`tel:${CONTACT_INFO.phones[1].replace(/\s+/g, '')}`} className='ea-link text-[#f6f4f0]/80'>
                          {CONTACT_INFO.phones[1]}
                        </a>
                      </p>
                    </div>
                  </div>
                  <button
                    type='button'
                    onClick={() => handleCopy(CONTACT_INFO.phones[0], 'phone')}
                    aria-label='Copy phone number'
                    className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f6f4f0]/20 text-[#f6f4f0]/80 transition-colors hover:border-[#ff4829] hover:text-[#ff4829]'
                  >
                    {copiedField === 'phone' ? (
                      <CheckIcon className='h-4 w-4 text-[#ff4829]' />
                    ) : (
                      <CopyIcon className='h-4 w-4' />
                    )}
                  </button>
                </div>

                <div className='flex items-center justify-between gap-4 pt-4'>
                  <div className='flex items-center gap-3.5'>
                    <span className='inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff4829]/15 text-[#ff4829]'>
                      <MapPinIcon className='h-4 w-4' />
                    </span>
                    <div>
                      <p className='font-ea-mono text-[10px] tracking-[0.2em] text-[#f6f4f0]/55 uppercase'>
                        Location &amp; Languages
                      </p>
                      <p className='mt-0.5 text-[14px] font-light text-[#f6f4f0]/85'>
                        {CONTACT_INFO.location} <span className='mx-1.5 text-[#ff4829]'>·</span>{' '}
                        {CONTACT_INFO.languages.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Navigation & Copyright */}
          <div className='mt-12 flex flex-col items-center justify-center gap-5 border-t border-[#f6f4f0]/12 pt-6 text-center md:flex-row md:justify-between md:text-left'>
            <nav aria-label='Footer navigation' className='font-ea-mono flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] tracking-[0.16em] text-[#f6f4f0]/65 uppercase md:justify-start'>
              <a href='#profile' className='transition-colors hover:text-[#ff4829]'>Profile</a>
              <a href='#experience' className='transition-colors hover:text-[#ff4829]'>Experience</a>
              <a href='#projects' className='transition-colors hover:text-[#ff4829]'>Projects</a>
              <a href='#skills' className='transition-colors hover:text-[#ff4829]'>Stack</a>
              <a href='#credentials' className='transition-colors hover:text-[#ff4829]'>Credentials</a>
              <Link href='/projects' className='inline-flex items-center gap-1 text-[#f6f4f0] transition-colors hover:text-[#ff4829]'>
                All Projects
                <ArrowUpRightIcon className='h-3 w-3 text-[#ff4829]' />
              </Link>
            </nav>

            <InkButton
              label='Back to top'
              href='#top'
              icon='up'
              className='!border-[#f6f4f0]/40 !text-[#f6f4f0] before:!bg-[#ff4829] hover:!border-[#ff4829] hover:!text-[#f6f4f0]'
            />
          </div>

          <div className='font-ea-mono mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#f6f4f0]/10 pt-5 text-[11px] tracking-[0.16em] text-[#f6f4f0]/45 uppercase'>
            <span>© 2026 {CONTACT_INFO.fullName}</span>
            <span>{CONTACT_INFO.location} · AWS Certified Solutions Architect</span>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        projects={PROJECTS}
        selectedId={selectedProjectId}
        onSelect={setSelectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />
    </div>
  )
}
