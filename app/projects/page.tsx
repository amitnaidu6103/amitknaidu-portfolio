import type { Metadata } from 'next'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { ProjectsArchive } from '@/components/portfolio/projects-archive'
import { JsonLd } from '@/components/seo/json-ld'
import { CONTACT_INFO, PROJECTS } from '@/data/portfolio'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects — Amitkumar Naidu',
  description:
    'Complete archive of Cloud, DevOps, Java Full Stack, Serverless, and IoT engineering projects by Amitkumar Naidu.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects & Systems — Amitkumar Naidu',
    description:
      'Complete archive of Cloud, DevOps, Java Full Stack, Serverless, and IoT engineering projects by Amitkumar Naidu.',
    url: `${SITE_URL}/projects`,
    type: 'website',
  },
}

const ARCHIVE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Projects & Systems — Amitkumar Naidu',
  url: `${SITE_URL}/projects`,
  author: {
    '@type': 'Person',
    name: CONTACT_INFO.fullName,
    url: SITE_URL,
  },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}/projects/${project.id}`,
    })),
  },
}

export default function ProjectsPage() {
  return (
    <PortfolioStatusGuard>
      <JsonLd data={ARCHIVE_JSON_LD} />
      <ProjectsArchive />
    </PortfolioStatusGuard>
  )
}
