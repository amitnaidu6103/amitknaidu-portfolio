'use client'

import { useEffect } from 'react'
import TinyTrails404 from '@/components/portfolio/tinytrails-404'

const IS_MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'

export default function SegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <TinyTrails404
      mode={IS_MAINTENANCE ? 'maintenance' : 'not-found'}
      onBackHome={reset}
    />
  )
}
