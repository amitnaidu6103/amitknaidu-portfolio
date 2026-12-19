'use client'

import { motion, useReducedMotion } from 'motion/react'
import { TechIcon } from '@/components/portfolio/tech-icons'
import { PROFILE_SERVICES } from '@/data/profile'

const EASE = [0.16, 1, 0.3, 1] as const

export function ServicesMarquee() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.06, ease: EASE }}
      className='ea-marquee-section border-y border-[#171412]/12 py-5'
    >
      <div
        className='ea-marquee-wrap relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]'
        aria-label='Core cloud, DevOps, and full-stack services'
      >
        <div className='ea-marquee-track'>
          {[0, 1].map(copyIdx => (
            <ul
              key={copyIdx}
              aria-hidden={copyIdx === 1 || undefined}
              className='flex shrink-0 flex-nowrap items-center gap-4 pr-4 sm:gap-6 sm:pr-6'
            >
              {PROFILE_SERVICES.map(item => (
                <li
                  key={`${copyIdx}-${item.label}`}
                  className='flex shrink-0 items-center gap-4 sm:gap-6'
                >
                  <span className='group flex shrink-0 cursor-default items-center gap-2.5 rounded-full border border-transparent px-3.5 py-1.5 text-[#77716E] transition-all duration-300 hover:border-[#171412]/25 hover:bg-[#EAE5DC] hover:text-[#171412]'>
                    <TechIcon
                      name={item.icon}
                      className='h-5 w-5 shrink-0 text-[#77716E] transition-all duration-300 group-hover:scale-110 group-hover:text-[#FF4829]'
                    />
                    <span className='font-ea-sans text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 group-hover:text-[#171412]'>
                      {item.label}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className='h-1 w-1 shrink-0 rounded-full bg-[#FF4829]/45'
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
