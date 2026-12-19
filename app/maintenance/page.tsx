import type { Metadata } from 'next'
import TinyTrails404 from '@/components/portfolio/tinytrails-404'

export const metadata: Metadata = {
  title: 'Scheduled Maintenance — Amitkumar Naidu',
}

export default function MaintenancePage() {
  return <TinyTrails404 mode='maintenance' />
}
