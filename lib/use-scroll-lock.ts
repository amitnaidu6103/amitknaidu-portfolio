'use client'

import { useEffect } from 'react'

interface ScrollLockSnapshot {
  scrollX: number
  scrollY: number
  htmlOverflow: string
  bodyOverflow: string
  bodyPosition: string
  bodyTop: string
  bodyLeft: string
  bodyRight: string
  bodyWidth: string
}

let activeLocks = 0
let savedSnapshot: ScrollLockSnapshot | null = null

/**
 * Locks background document scrolling (including iOS Safari touch rubber-banding)
 * while allowing internal scrollable modal/lightbox containers to scroll independently.
 * Restores the exact original scroll position and inline styles on release.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked || typeof window === 'undefined') return

    activeLocks += 1
    if (activeLocks === 1) {
      const html = document.documentElement
      const body = document.body
      const scrollX = window.scrollX
      const scrollY = window.scrollY

      savedSnapshot = {
        scrollX,
        scrollY,
        htmlOverflow: html.style.overflow,
        bodyOverflow: body.style.overflow,
        bodyPosition: body.style.position,
        bodyTop: body.style.top,
        bodyLeft: body.style.left,
        bodyRight: body.style.right,
        bodyWidth: body.style.width,
      }

      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
      body.style.position = 'fixed'
      body.style.top = `-${scrollY}px`
      body.style.left = '0'
      body.style.right = '0'
      body.style.width = '100%'
    }

    return () => {
      activeLocks = Math.max(0, activeLocks - 1)
      if (activeLocks === 0 && savedSnapshot) {
        const snap = savedSnapshot
        savedSnapshot = null

        const html = document.documentElement
        const body = document.body
        html.style.overflow = snap.htmlOverflow
        body.style.overflow = snap.bodyOverflow
        body.style.position = snap.bodyPosition
        body.style.top = snap.bodyTop
        body.style.left = snap.bodyLeft
        body.style.right = snap.bodyRight
        body.style.width = snap.bodyWidth

        window.scrollTo({
          top: snap.scrollY,
          left: snap.scrollX,
          behavior: 'instant' as ScrollBehavior,
        })
      }
    }
  }, [locked])
}
