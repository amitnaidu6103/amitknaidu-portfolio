'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Slim top coral progress indicator for App Router transitions so clicking
 * between /, /projects, and /projects/[id] gives immediate visual feedback.
 */
export function NavigationProgress() {
  const pathname = usePathname()
  const [phase, setPhase] = useState<'idle' | 'loading' | 'finishing'>('idle')
  const hideTimerRef = useRef<number | null>(null)
  const safetyTimerRef = useRef<number | null>(null)
  const activeRef = useRef(false)

  useEffect(() => {
    const clearTimers = () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current)
        safetyTimerRef.current = null
      }
    }

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const hrefAttr = anchor.getAttribute('href')
      if (!hrefAttr || hrefAttr.startsWith('#') || hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('tel:')) {
        return
      }

      let targetUrl: URL
      try {
        targetUrl = new URL(anchor.href, window.location.href)
      } catch {
        return
      }

      if (targetUrl.origin !== window.location.origin) return

      // Hash scroll or search-less navigation on the same pathname resolves in place
      if (targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search) {
        return
      }

      clearTimers()
      activeRef.current = true
      setPhase('loading')

      safetyTimerRef.current = window.setTimeout(() => {
        activeRef.current = false
        setPhase('idle')
      }, 6000)
    }

    document.addEventListener('click', handleClick, { capture: true })
    return () => {
      document.removeEventListener('click', handleClick, { capture: true })
      clearTimers()
    }
  }, [])

  useEffect(() => {
    if (!activeRef.current) return
    activeRef.current = false

    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current)
      safetyTimerRef.current = null
    }

    const finishTimer = window.setTimeout(() => setPhase('finishing'), 0)
    hideTimerRef.current = window.setTimeout(() => setPhase('idle'), 260)

    return () => {
      window.clearTimeout(finishTimer)
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
    }
  }, [pathname])

  if (phase === 'idle') return null

  return (
    <div
      aria-hidden
      className='pointer-events-none fixed top-0 right-0 left-0 z-[100] h-[2.5px] overflow-hidden'
    >
      <div
        className='h-full bg-[#ff4829] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
        style={{
          width: phase === 'loading' ? '78%' : '100%',
          opacity: phase === 'finishing' ? 0 : 1,
        }}
      />
    </div>
  )
}
