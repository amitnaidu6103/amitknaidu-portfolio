import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim()
const GA_ID = RAW_GA_ID && /^G-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : null

export function PortfolioAnalytics() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy='afterInteractive'
          />
          <Script id='google-analytics-init' strategy='afterInteractive'>
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
    </>
  )
}
