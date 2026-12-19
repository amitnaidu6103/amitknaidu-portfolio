const FALLBACK_SITE_URL = 'https://amitkumarnaidu.cloud'

/**
 * Resolves the canonical public origin for metadata, OpenGraph, robots, and sitemap routes.
 */
export function resolveSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : FALLBACK_SITE_URL)
  const normalized = /^https?:\/\//i.test(configured) ? configured : `https://${configured}`
  try {
    return new URL(normalized).origin
  } catch {
    return FALLBACK_SITE_URL
  }
}

export const SITE_URL = resolveSiteUrl()
