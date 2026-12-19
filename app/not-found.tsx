import type { Metadata } from 'next'
import TinyTrails404 from '@/components/portfolio/tinytrails-404'

export const metadata: Metadata = {
  title: '404 - Page Not Found',
}

export default function NotFound() {
  return <TinyTrails404 mode='not-found' />
}
