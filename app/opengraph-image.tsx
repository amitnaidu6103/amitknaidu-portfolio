import { ImageResponse } from 'next/og'

export const alt = 'Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f6f4f0',
          color: '#171412',
          padding: '56px 64px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid rgba(23, 20, 18, 0.14)',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '999px',
                backgroundColor: '#ff4829',
              }}
            />
            <span
              style={{
                fontSize: '26px',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                color: '#ff4829',
              }}
            >
              NAIDU
            </span>
          </div>
          <span
            style={{
              fontSize: '18px',
              letterSpacing: '0.18em',
              color: '#77716e',
            }}
          >
            MUMBAI, IN · CLOUD &amp; FULL STACK
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <span
            style={{
              fontSize: '20px',
              letterSpacing: '0.2em',
              color: '#ff4829',
              fontWeight: 700,
            }}
          >
            PORTFOLIO &amp; ARCHITECTURE CASE STUDIES
          </span>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '78px',
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: '-0.04em',
            }}
          >
            <span>AMITKUMAR</span>
            <span style={{ color: '#ff4829' }}>NAIDU</span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#4b4542',
              maxWidth: '920px',
            }}
          >
            AWS Certified Solutions Architect · DevOps Automation · Kubernetes · Terraform · Spring Boot &amp; Next.js
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '2px solid rgba(23, 20, 18, 0.14)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#171412',
          }}
        >
          <span>14 Production &amp; Cloud Systems</span>
          <span style={{ color: '#ff4829', fontWeight: 700 }}>
            amitkumarnaidu.cloud
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
