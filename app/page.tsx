import type { Metadata } from 'next'
import Elias from '@/components/ui/elias-author-hero'
import { PortfolioSections } from '@/components/portfolio/portfolio-sections'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { JsonLd } from '@/components/seo/json-ld'
import { CONTACT_INFO, PORTFOLIO_HERO_PROPS, SKILL_GROUPS } from '@/data/portfolio'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${CONTACT_INFO.fullName} — Portfolio`,
      description:
        'Cloud, DevOps & Full Stack Engineering portfolio and architecture case studies by Amitkumar Naidu.',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: CONTACT_INFO.fullName,
      url: SITE_URL,
      image: `${SITE_URL}/portrait.webp`,
      jobTitle: 'Cloud, DevOps & Full Stack Engineer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressCountry: 'IN',
      },
      sameAs: [CONTACT_INFO.linkedin, 'https://github.com/amitnaidu6103'],
      knowsAbout: SKILL_GROUPS.flatMap(group => group.items.map(item => item.name)),
    },
  ],
}

export default function Home() {
  return (
    <PortfolioStatusGuard>
      <JsonLd data={HOME_JSON_LD} />
      <main className='min-h-screen bg-[#f6f4f0] text-[#171412]'>
        <Elias {...PORTFOLIO_HERO_PROPS} />
        <PortfolioSections />
      </main>
    </PortfolioStatusGuard>
  )
}
