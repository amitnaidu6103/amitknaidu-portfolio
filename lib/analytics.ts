'use client'

import { track } from '@vercel/analytics'

type AnalyticsPropValue = string | number | boolean | null | undefined

declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: Record<string, unknown>) => void
  }
}

/**
 * Dispatches portfolio engagement events to both Vercel Web Analytics and Google Analytics 4 (when configured).
 */
export function trackPortfolioEvent(
  name: string,
  properties?: Record<string, AnalyticsPropValue>,
) {
  try {
    track(name, properties)
  } catch {
    // Ignore client blocker or SSR no-op errors
  }

  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', name, properties)
    }
  } catch {
    // Ignore GA4 tracking errors
  }
}
