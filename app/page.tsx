import Elias from '@/components/ui/elias-author-hero'
import { PortfolioSections } from '@/components/portfolio/portfolio-sections'
import { PortfolioStatusGuard } from '@/components/portfolio/portfolio-status-guard'
import { PORTFOLIO_HERO_PROPS } from '@/data/portfolio'

export default function Home() {
  return (
    <PortfolioStatusGuard>
      <main className='min-h-screen bg-[#f6f4f0] text-[#171412]'>
        <Elias {...PORTFOLIO_HERO_PROPS} />
        <PortfolioSections />
      </main>
    </PortfolioStatusGuard>
  )
}
