'use client'

import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { InkButton } from '@/components/ui/elias-author-hero'
import { NavbarBrand } from '@/components/portfolio/brand-logo'
import { MobileNavDrawer } from '@/components/portfolio/mobile-nav-drawer'
import { PORTFOLIO_HERO_PROPS } from '@/data/portfolio'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4'

export interface TinyTrails404Props {
  mode?: 'not-found' | 'maintenance'
  onBackHome?: () => void
}

const LEFT_LINKS = [
  { label: 'Profile', href: '/#profile' },
  { label: 'Experience', href: '/#experience' },
]

const RIGHT_LINKS = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Credentials', href: '/#credentials' },
]

function RollingNavLink({ label, href }: { label: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className='ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium text-[#171412] uppercase transition-colors hover:text-[#ff4829]'
      >
        <span className='ea-roll'>
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </Link>
    </li>
  )
}

export default function App({ mode = 'not-found', onBackHome }: TinyTrails404Props) {
  const [scaleY, setScaleY] = useState(1)
  const bodyRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  const isMaintenance = mode === 'maintenance'
  const backgroundCode = isMaintenance ? '503' : '404'
  const statusHeading = isMaintenance
    ? "We're currently under maintenance!"
    : 'Oops, something went wrong!'

  const brandName = PORTFOLIO_HERO_PROPS.brand?.name ?? 'Naidu'
  const navStatus = PORTFOLIO_HERO_PROPS.navStatus ?? {
    label: 'Mumbai, IN',
    detail: 'Cloud & Full Stack',
  }

  useEffect(() => {
    const updateScale = () => {
      if (!textRef.current) return
      const height = textRef.current.offsetHeight
      const targetHeight = bodyRef.current?.clientHeight || window.innerHeight
      if (height > 0) {
        setScaleY(targetHeight / height)
      }
    }

    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onBackHome) {
      event.preventDefault()
      onBackHome()
    }
  }

  return (
    <div
      className='relative flex h-dvh min-h-[100svh] w-full max-w-full flex-col overflow-hidden bg-[#f6f4f0] text-[#171412] antialiased'
      style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
    >
      {/* Portfolio Homepage-Matched Navbar */}
      <header className='tt-nav-shell relative z-30 w-full shrink-0 border-b border-[#171412]/12 bg-[#f6f4f0] font-ea-sans'>
        <div className='tt-wrap'>
          <nav aria-label='Main' className='ea-nav'>
            <NavbarBrand
              wordmark={brandName}
              href='/'
              onClick={handleHomeClick}
              className='ea-nav-logo font-ea-display overflow-y-clip leading-none font-black tracking-[-0.045em] text-[#ff4829] uppercase transition-opacity hover:opacity-85'
            />

            <p className='ea-nav-status'>
              <span aria-hidden className='ea-nav-status-dot' />
              {navStatus.label}
              <span aria-hidden className='text-[#ff4829]'>
                ·
              </span>
              <span className='text-[#171412]'>{navStatus.detail}</span>
            </p>

            <ul className='ea-nav-left'>
              {LEFT_LINKS.map(link => (
                <RollingNavLink key={link.label} {...link} />
              ))}
            </ul>

            <ul className='ea-nav-right'>
              {RIGHT_LINKS.map(link => (
                <RollingNavLink key={link.label} {...link} />
              ))}
            </ul>

            <div className='ea-nav-cta'>
              <InkButton label='Contact' href='/#contact' icon='up-right' />
            </div>

            <div className='ea-nav-mobile'>
              <MobileNavDrawer
                brandName={brandName}
                brandHref='/'
                items={[...LEFT_LINKS, ...RIGHT_LINKS, { label: 'All Projects', href: '/projects' }]}
                cta={{ label: 'Contact', href: '/#contact' }}
                statusLabel={navStatus.label}
                statusDetail={navStatus.detail}
                onHomeNavigate={onBackHome}
              />
            </div>
          </nav>
        </div>
      </header>

      {/* Orange Gradient Body with 404/503 Backdrop, Oval, Animated Video & CTA */}
      <div
        ref={bodyRef}
        className='relative flex flex-1 flex-col overflow-hidden'
        style={{
          background: 'linear-gradient(180deg, #FF8233 0%, #FDAC55 100%)',
        }}
      >
        {/* Background "404" / "503" Text + Oval Effect */}
        <div
          aria-hidden
          className='pointer-events-none absolute inset-0 flex items-center justify-center'
          style={{
            opacity: 0.8,
            maskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 95%)',
          }}
        >
          <div className='relative flex items-center justify-center'>
            <span
              ref={textRef}
              className='block font-black leading-none tracking-tighter whitespace-nowrap text-[#FFFFFF] select-none'
              style={{
                fontSize: 'clamp(200px, 48vw, 800px)',
                transform: `scale(1.15, ${scaleY * 1.4})`,
                transformOrigin: 'center',
              }}
            >
              {backgroundCode}
            </span>

            {/* Centered White Oval */}
            <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
              <div
                className='h-[22vh] rounded-full bg-[#FFFFFF] sm:h-[26vh] md:h-[50vh]'
                style={{
                  width: 'clamp(120px, 20vw, 400px)',
                  transform: `scaleY(${scaleY})`,
                  transformOrigin: 'center',
                }}
              />
            </div>
          </div>
        </div>

        {/* Center Video */}
        <div
          className='pointer-events-none absolute inset-0 flex items-center justify-center'
          style={{ marginTop: 'calc(-6vh - 40px)' }}
        >
          <div className='h-[85vh] w-[120vw] sm:h-[70vh] sm:w-[70vw] md:h-[78vh] md:w-[62vw]'>
            <video
              autoPlay
              loop
              muted
              playsInline
              src={VIDEO_URL}
              className='pointer-events-none h-full w-full object-contain mix-blend-darken'
            />
          </div>
        </div>

        {/* Bottom Content */}
        <div className='relative z-20 mt-auto flex flex-col items-center px-4 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-center sm:pb-[calc(4rem+env(safe-area-inset-bottom))]'>
          <h1 className='mb-3 text-lg font-medium text-white sm:mb-4 sm:text-xl md:text-2xl'>
            {statusHeading}
          </h1>
          <Link
            href='/'
            onClick={handleHomeClick}
            className='inline-flex items-center gap-2 rounded-full bg-[#F16524] px-6 py-3 text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg sm:px-8 sm:py-4 sm:text-base'
          >
            <ArrowLeft className='h-4 w-4 sm:h-5 sm:w-5' />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Exact Hero Navbar Layout & Motion Styles */}
      <style jsx global>{`
        .tt-nav-shell {
          --ea-gutter: 16px;
          --ea-nav-h: 84px;
          width: 100%;
        }
        @media (min-width: 640px) {
          .tt-nav-shell {
            --ea-gutter: 24px;
          }
        }
        @media (min-width: 1024px) {
          .tt-nav-shell {
            --ea-gutter: 40px;
          }
        }
        .tt-nav-shell .tt-wrap {
          width: min(100% - 2 * var(--ea-gutter), 1440px);
          margin-inline: auto;
        }
        .tt-nav-shell .ea-nav {
          display: flex;
          width: 100%;
          justify-content: space-between;
          align-items: center;
          min-height: 72px;
          padding-block: 14px;
        }
        .tt-nav-shell .ea-nav-logo {
          font-size: 28px;
        }
        .tt-nav-shell .ea-nav-mobile {
          display: flex;
          align-items: center;
        }
        @media (max-width: 767px) {
          .tt-nav-shell .ea-nav-left,
          .tt-nav-shell .ea-nav-right,
          .tt-nav-shell .ea-nav-cta {
            display: none;
          }
        }
        @media (max-width: 1023px) {
          .tt-nav-shell .ea-nav-cta .ea-cta {
            gap: 0;
            padding: 4px;
          }
          .tt-nav-shell .ea-nav-cta .ea-cta-label {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
          }
        }
        .tt-nav-shell .ea-nav-status {
          display: none;
        }
        .tt-nav-shell .ea-roll {
          position: relative;
          display: inline-block;
          overflow: hidden;
          line-height: 1.25;
        }
        .tt-nav-shell .ea-roll > span {
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .tt-nav-shell .ea-roll > span + span {
          position: absolute;
          inset: 0;
          transform: translateY(100%);
        }
        @media (hover: hover) {
          .tt-nav-shell .ea-nav-link:hover .ea-roll > span:first-child {
            transform: translateY(-100%);
          }
          .tt-nav-shell .ea-nav-link:hover .ea-roll > span + span {
            transform: translateY(0);
          }
        }
        .tt-nav-shell .ea-nav-link {
          font-size: clamp(10.5px, 2.85vw, 13px);
          letter-spacing: 0.04em;
        }
        @media (min-width: 768px) {
          .tt-nav-shell .ea-nav {
            --ea-nav-u: calc(100vw / 1280);
            --ea-nav-gap: clamp(16px, 2.6vw, 28px);
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            grid-template-areas: 'left logo right';
            justify-content: normal;
            column-gap: 0;
            height: var(--ea-nav-h);
            padding-block: 0;
          }
          .tt-nav-shell .ea-nav-mobile {
            display: none;
          }
          .tt-nav-shell .ea-nav-logo {
            grid-area: logo;
            justify-self: center;
            font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
          }
          .tt-nav-shell .ea-nav-left,
          .tt-nav-shell .ea-nav-right {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
            white-space: nowrap;
          }
          .tt-nav-shell .ea-nav-left {
            grid-area: left;
            justify-self: end;
            gap: var(--ea-nav-gap);
            margin-right: var(--ea-nav-gap);
          }
          .tt-nav-shell .ea-nav-right {
            grid-area: right;
            justify-self: start;
            gap: var(--ea-nav-gap);
            margin-left: var(--ea-nav-gap);
          }
          .tt-nav-shell .ea-nav-cta {
            grid-area: right;
            justify-self: end;
          }
          .tt-nav-shell .ea-nav-link {
            font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
            letter-spacing: 0.06em;
          }
        }
        @media (min-width: 1024px) {
          .tt-nav-shell .ea-nav {
            --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
          }
        }
        @media (min-width: 1280px) {
          .tt-nav-shell .ea-nav-status {
            grid-area: left;
            justify-self: start;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: var(--color-ea-muted);
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            white-space: nowrap;
          }
          .tt-nav-shell .ea-nav-status-dot {
            position: relative;
            width: 7px;
            height: 7px;
            margin-right: 2px;
            border-radius: 50%;
            background: var(--color-ea-accent);
          }
          .tt-nav-shell .ea-nav-status-dot::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background: var(--color-ea-accent);
            animation: tt-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          }
        }
        @keyframes tt-breathe {
          0% {
            transform: scale(1);
            opacity: 0.7;
          }
          70%,
          100% {
            transform: scale(2.8);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
