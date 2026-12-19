'use client'

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react'
import { useBodyScrollLock } from '@/lib/use-scroll-lock'

const noopSubscribe = () => () => {}

export interface MobileNavItem {
  label: string
  href: string
  active?: boolean
}

interface MobileNavDrawerProps {
  brandName?: string
  brandHref?: string
  items: MobileNavItem[]
  cta?: { label: string; href: string }
  statusLabel?: string
  statusDetail?: string
  onHomeNavigate?: () => void
  className?: string
}

/**
 * Shared editorial mobile hamburger menu (< 768px).
 * Uses a Portal overlay + background scroll lock and restores scroll before hash jumps.
 */
export function MobileNavDrawer({
  brandName = 'Naidu',
  brandHref = '/',
  items,
  cta = { label: 'Contact', href: '#contact' },
  statusLabel = 'Mumbai, IN',
  statusDetail = 'Cloud & Full Stack',
  onHomeNavigate,
  className,
}: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false)
  const drawerId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)

  useBodyScrollLock(open)

  const closeMenu = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return

    const triggerEl = triggerRef.current
    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true })
    }, 20)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    const onResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      triggerEl?.focus({ preventScroll: true })
    }
  }, [open, closeMenu])

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isBrand = false,
  ) => {
    if (isBrand && onHomeNavigate) {
      event.preventDefault()
      closeMenu()
      onHomeNavigate()
      return
    }

    const isSamePageHash =
      href.startsWith('#') ||
      (href.startsWith('/#') && typeof window !== 'undefined' && window.location.pathname === '/')

    if (isSamePageHash) {
      event.preventDefault()
      const hash = href.startsWith('/#') ? href.slice(1) : href
      const targetId = hash.slice(1)
      closeMenu()

      // Wait until useBodyScrollLock releases fixed body position before scrolling
      window.setTimeout(() => {
        if (!targetId || targetId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
        }
        window.history.replaceState(null, '', hash)
      }, 45)
      return
    }

    closeMenu()
  }

  return (
    <>
      <button
        ref={triggerRef}
        type='button'
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label='Open navigation menu'
        className={`inline-flex h-10 items-center gap-2 rounded-full border border-[#171412]/35 bg-[#f6f4f0] px-3.5 text-[11.5px] font-semibold tracking-[0.1em] text-[#171412] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829] md:hidden ${className ?? ''}`}
      >
        <MenuIcon className='h-4 w-4 text-[#ff4829]' strokeWidth={2} />
        <span>Menu</span>
      </button>

      {isClient &&
        open &&
        createPortal(
          <div className='fixed inset-0 z-[120] md:hidden'>
            <div
              aria-hidden
              onClick={closeMenu}
              className='fixed inset-0 bg-[#171412]/65 transition-opacity'
            />

            <aside
              id={drawerId}
              role='dialog'
              aria-modal='true'
              aria-label='Mobile navigation'
              className='fixed top-0 right-0 z-[121] flex h-dvh w-full max-w-[360px] flex-col justify-between border-l border-[#171412]/15 bg-[#f6f4f0] font-ea-sans text-[#171412] shadow-[-20px_0_60px_-20px_rgba(23,20,18,0.4)]'
            >
              {/* Drawer Header */}
              <div className='flex items-center justify-between border-b border-[#171412]/15 px-5 py-4'>
                {brandHref.startsWith('/') ? (
                  <Link
                    href={brandHref}
                    onClick={event => handleLinkClick(event, brandHref, true)}
                    className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase'
                  >
                    {brandName}
                  </Link>
                ) : (
                  <a
                    href={brandHref}
                    onClick={event => handleLinkClick(event, brandHref, true)}
                    className='font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase'
                  >
                    {brandName}
                  </a>
                )}

                <button
                  ref={closeRef}
                  type='button'
                  onClick={closeMenu}
                  aria-label='Close navigation menu'
                  className='inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171412]'
                >
                  <XIcon className='h-4 w-4' />
                </button>
              </div>

              {/* Navigation Links */}
              <nav
                aria-label='Mobile primary navigation'
                className='flex-1 overflow-y-auto overscroll-contain px-5 py-6'
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <p className='font-ea-mono mb-4 text-[10.5px] font-medium tracking-[0.2em] text-[#77716e] uppercase'>
                  Navigation
                </p>
                <ul className='divide-y divide-[#171412]/10 border-y border-[#171412]/10'>
                  {items.map((item, idx) => {
                    const inner = (
                      <>
                        <span className='flex items-center gap-3'>
                          <span className='font-ea-mono text-[11px] font-medium tracking-[0.16em] text-[#ff4829]'>
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className='font-ea-display text-xl font-black tracking-[-0.02em] uppercase'>
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRightIcon className='h-4 w-4 text-[#ff4829] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                      </>
                    )
                    const linkCls = `group flex items-center justify-between py-4 transition-colors ${
                      item.active ? 'text-[#ff4829]' : 'text-[#171412] hover:text-[#ff4829]'
                    }`

                    return (
                      <li key={item.label}>
                        {item.href.startsWith('/') ? (
                          <Link
                            href={item.href}
                            aria-current={item.active ? 'page' : undefined}
                            onClick={event => handleLinkClick(event, item.href)}
                            className={linkCls}
                          >
                            {inner}
                          </Link>
                        ) : (
                          <a
                            href={item.href}
                            aria-current={item.active ? 'page' : undefined}
                            onClick={event => handleLinkClick(event, item.href)}
                            className={linkCls}
                          >
                            {inner}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>

              {/* Drawer Footer: Status & Primary Contact CTA */}
              <div className='border-t border-[#171412]/15 bg-[#efe9df]/60 px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]'>
                <p className='font-ea-mono mb-4 flex items-center gap-2 text-[10.5px] font-medium tracking-[0.16em] text-[#77716e] uppercase'>
                  <span aria-hidden className='h-2 w-2 rounded-full bg-[#ff4829]' />
                  <span>{statusLabel}</span>
                  <span aria-hidden className='text-[#ff4829]'>·</span>
                  <span className='text-[#171412]'>{statusDetail}</span>
                </p>

                {cta.href.startsWith('/') ? (
                  <Link
                    href={cta.href}
                    onClick={event => handleLinkClick(event, cta.href)}
                    className='ea-cta w-full justify-between'
                  >
                    <span className='ea-cta-label'>{cta.label}</span>
                    <span aria-hidden className='ea-cta-mark'>
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                    </span>
                  </Link>
                ) : (
                  <a
                    href={cta.href}
                    onClick={event => handleLinkClick(event, cta.href)}
                    className='ea-cta w-full justify-between'
                  >
                    <span className='ea-cta-label'>{cta.label}</span>
                    <span aria-hidden className='ea-cta-mark'>
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
                      <ArrowUpRightIcon className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
                    </span>
                  </a>
                )}
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  )
}
