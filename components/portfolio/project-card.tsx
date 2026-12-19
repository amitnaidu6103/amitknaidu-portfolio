'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import type { ProjectItem } from '@/data/portfolio'

const EASE = [0.16, 1, 0.3, 1] as const

export function ProjectCard({
  project,
  index,
  projectNumber,
  onSelect,
}: {
  project: ProjectItem
  index: number
  projectNumber?: number
  onSelect?: (id: string) => void
}) {
  const router = useRouter()
  const displayNumber = projectNumber ?? index + 1

  const warmProject = () => {
    router.prefetch(`/projects/${project.id}`)
    if (onSelect) {
      void import('@/components/portfolio/project-detail-modal')
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.05, ease: EASE }}
      onMouseEnter={warmProject}
      onFocus={warmProject}
      onClick={() => onSelect?.(project.id)}
      onKeyDown={event => {
        if (onSelect && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          onSelect(project.id)
        }
      }}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-label={onSelect ? `Open detailed view for ${project.title}` : undefined}
      className={`group flex flex-col justify-between rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 transition-all duration-300 sm:p-8 ${
        onSelect
          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[#171412]/45 hover:shadow-[0_22px_48px_-26px_rgba(23,20,18,0.28)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]'
          : ''
      }`}
    >
      <div>
        {/* Preview thumbnail */}
        {project.images[0] && (
          <div className='mb-5 overflow-hidden rounded-[8px] border border-[#171412]/10 bg-[#efe9df]'>
            <Image
              src={project.images[0].src}
              alt={project.images[0].alt}
              width={960}
              height={540}
              loading={index < 2 ? 'eager' : 'lazy'}
              unoptimized
              className='aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
            />
          </div>
        )}

        <div className='flex items-center justify-between gap-3'>
          <span className='font-ea-mono text-[11px] font-medium tracking-[0.2em] text-[#ff4829] uppercase'>
            {project.category}
          </span>
          <span className='font-ea-mono text-[11px] tracking-[0.18em] text-[#77716e]'>
            {String(displayNumber).padStart(2, '0')}
          </span>
        </div>

        <h3 className='font-ea-display mt-3 text-xl font-black tracking-[-0.02em] text-[#171412] break-words uppercase transition-colors group-hover:text-[#ff4829] sm:text-2xl'>
          {project.title}
        </h3>

        <p className='mt-3 text-[15px] leading-[1.6] font-light text-[#77716e]'>
          {project.summary}
        </p>

        <ul className='mt-5 space-y-2 text-[14px] leading-[1.6] text-[#171412]/85'>
          {project.highlights.map(line => (
            <li key={line} className='flex gap-2.5'>
              <span aria-hidden className='text-[#ff4829]'>/</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className='mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#171412]/10 pt-5'>
        <div className='flex flex-wrap gap-1.5'>
          {project.stack.slice(0, 4).map(tech => (
            <span
              key={tech}
              className='font-ea-mono rounded-full bg-[#efe9df] px-3 py-1 text-[10.5px] tracking-[0.08em] text-[#171412] uppercase'
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className='font-ea-mono rounded-full bg-[#efe9df]/60 px-2.5 py-1 text-[10.5px] text-[#77716e]'>
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <Link
          href={`/projects/${project.id}`}
          onClick={event => event.stopPropagation()}
          onKeyDown={event => event.stopPropagation()}
          aria-label={`View full details for ${project.title}`}
          className='inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
        >
          Details
          <span className='inline-grid h-7 w-7 place-items-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform duration-300 group-hover:scale-105'>
            <ArrowUpRightIcon className='h-3.5 w-3.5' strokeWidth={2} />
          </span>
        </Link>
      </div>
    </motion.article>
  )
}
