'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import TinyTrails404 from '@/components/portfolio/tinytrails-404'
import { PROJECTS } from '@/data/portfolio'

const IS_MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'
const DEFAULT_HOME_TITLE = 'Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer'

export function PortfolioStatusGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [statusMode, setStatusMode] = useState<'ok' | 'not-found' | 'maintenance'>(
    IS_MAINTENANCE ? 'maintenance' : 'ok',
  )
  const pendingScrollTargetRef = useRef<string | null>(null)

  const checkCurrentRoute = useCallback((mode: 'ok' | 'not-found' | 'maintenance') => {
    if (IS_MAINTENANCE) {
      document.title = 'Scheduled Maintenance'
      setStatusMode('maintenance')
      return
    }

    const params = new URLSearchParams(window.location.search)
    if (params.get('maintenance') === '1' || params.get('maintenance') === 'true') {
      document.title = 'Scheduled Maintenance'
      setStatusMode('maintenance')
      return
    }

    const projectParam = params.get('project')
    if (projectParam && !PROJECTS.some(p => p.id === projectParam)) {
      document.title = '404 - Page Not Found'
      setStatusMode('not-found')
      return
    }

    const rawHash = window.location.hash
    const normalizedHash = rawHash.toLowerCase()
    if (!normalizedHash || normalizedHash === '#' || normalizedHash === '#top') {
      pendingScrollTargetRef.current = null
      setStatusMode('ok')
      return
    }

    const targetId = decodeURIComponent(rawHash.slice(1))

    // If children are unmounted (currently showing 404/503), mount them first so DOM lookup succeeds
    if (mode !== 'ok') {
      pendingScrollTargetRef.current = targetId
      setStatusMode('ok')
      return
    }

    const targetElement = document.getElementById(targetId)
    if (!targetElement) {
      pendingScrollTargetRef.current = null
      document.title = '404 - Page Not Found'
      setStatusMode('not-found')
      return
    }

    if (pendingScrollTargetRef.current === targetId) {
      pendingScrollTargetRef.current = null
      targetElement.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      checkCurrentRoute(statusMode)
    })

    const handleHashOrPop = () => checkCurrentRoute(statusMode)
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || !rawHref.includes('#')) return

      try {
        const url = new URL(anchor.href, window.location.origin)
        if (url.origin === window.location.origin && url.pathname === window.location.pathname) {
          window.setTimeout(() => checkCurrentRoute(statusMode), 0)
        }
      } catch {
        // Ignore malformed URLs
      }
    }

    window.addEventListener('hashchange', handleHashOrPop)
    window.addEventListener('popstate', handleHashOrPop)
    document.addEventListener('click', handleAnchorClick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('hashchange', handleHashOrPop)
      window.removeEventListener('popstate', handleHashOrPop)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [pathname, statusMode, checkCurrentRoute])

  const handleBackHome = () => {
    if (IS_MAINTENANCE) {
      window.location.reload()
      return
    }

    if (window.location.pathname !== '/') {
      router.push('/')
      return
    }

    pendingScrollTargetRef.current = null
    window.history.replaceState(null, '', '/')
    document.title = DEFAULT_HOME_TITLE
    setStatusMode('ok')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (statusMode === 'maintenance') {
    return <TinyTrails404 mode='maintenance' onBackHome={handleBackHome} />
  }

  if (statusMode === 'not-found') {
    return <TinyTrails404 mode='not-found' onBackHome={handleBackHome} />
  }

  return <>{children}</>
}
