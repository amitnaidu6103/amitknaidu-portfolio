'use client'

import { useEffect } from 'react'
import './globals.css'
import TinyTrails404 from '@/components/portfolio/tinytrails-404'

const IS_MAINTENANCE = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'

export default function GlobalError({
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
    <html lang='en'>
      <head>
        <title>{IS_MAINTENANCE ? 'Scheduled Maintenance' : '404 - Page Not Found'}</title>
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap'
        />
      </head>
      <body>
        <TinyTrails404
          mode={IS_MAINTENANCE ? 'maintenance' : 'not-found'}
          onBackHome={reset}
        />
      </body>
    </html>
  )
}
