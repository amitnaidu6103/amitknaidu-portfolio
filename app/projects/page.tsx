import type { Metadata } from 'next'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { ProjectsArchive } from '@/components/portfolio/projects-archive'

export const metadata: Metadata = {
  title: 'Projects — Amitkumar Naidu',
  description:
    'Complete archive of Cloud, DevOps, Java Full Stack, Serverless, and IoT engineering projects by Amitkumar Naidu.',
}

export default function ProjectsPage() {
  return (
    <PortfolioStatusGuard>
      <ProjectsArchive />
    </PortfolioStatusGuard>
  )
}
