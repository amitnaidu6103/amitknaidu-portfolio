'use client'

import { motion } from 'motion/react'
import type { NetworkFocusKey } from '@/data/profile'

const EASE = [0.16, 1, 0.3, 1] as const

type NodeKey = NetworkFocusKey

interface ManifestoNetworkProps {
  activePrinciple: { number: string; linkedNodes: NodeKey[] }
  onNodeHover?: (nodeId: NodeKey | null) => void
  reduceMotion: boolean | null
  isInView: boolean
}

const ORTHOGONAL_TRACES: Array<{
  id: string
  d: string
  length: number
  node: NodeKey
  delay: number
}> = [
  {
    id: 'trace-cloud-code',
    d: 'M172 172 H134 V186',
    length: 54,
    node: 'infra',
    delay: 0.18,
  },
  {
    id: 'trace-code-up',
    d: 'M100 176 V112 H112',
    length: 76,
    node: 'infra',
    delay: 0.22,
  },
  {
    id: 'trace-code-plane',
    d: 'M116 220 V268 H162',
    length: 94,
    node: 'containers',
    delay: 0.26,
  },
  {
    id: 'trace-cloud-cicd',
    d: 'M298 176 H340 V198',
    length: 66,
    node: 'cicd',
    delay: 0.3,
  },
  {
    id: 'trace-cicd-plane',
    d: 'M340 248 V276 H298',
    length: 70,
    node: 'cicd',
    delay: 0.34,
  },
  {
    id: 'trace-plane-containers-label',
    d: 'M140 296 H108 V284',
    length: 44,
    node: 'containers',
    delay: 0.38,
  },
  {
    id: 'trace-reliability-cube',
    d: 'M152 346 H128 V376',
    length: 54,
    node: 'reliability',
    delay: 0.42,
  },
  {
    id: 'trace-monitoring-bar',
    d: 'M304 314 H352 V342',
    length: 76,
    node: 'monitoring',
    delay: 0.45,
  },
  {
    id: 'trace-spine-base',
    d: 'M234 398 V434 H158 V414',
    length: 132,
    node: 'reliability',
    delay: 0.48,
  },
]

export function ManifestoNetwork({
  activePrinciple,
  onNodeHover,
  reduceMotion,
  isInView,
}: ManifestoNetworkProps) {
  const animateReveal = reduceMotion === false
  const activeSet = new Set<NodeKey>(activePrinciple.linkedNodes)
  const nodeActive = (key: NodeKey) => activeSet.has(key)

  return (
    <div className='relative flex w-full items-center justify-center'>
      <svg
        viewBox='0 35 478 465'
        role='img'
        aria-label='Original isometric cloud infrastructure, CI/CD, container orchestration, and reliability network illustration'
        className='h-auto w-full max-w-[480px] overflow-visible select-none'
      >
        <defs>
          <pattern id='ea-dot-grid' width='8' height='8' patternUnits='userSpaceOnUse'>
            <circle cx='2' cy='2' r='0.95' fill='#171412' fillOpacity='0.28' />
          </pattern>
        </defs>

        {/* Subtle Editorial Dot-Matrix Patches */}
        <rect x='360' y='370' width='64' height='56' fill='url(#ea-dot-grid)' className='hidden sm:inline' />
        <rect x='54' y='386' width='56' height='48' fill='url(#ea-dot-grid)' className='hidden sm:inline' />

        {/* Outer Dotted Orbital Halo behind the Cloud */}
        <motion.g
          style={{ transformOrigin: '234px 190px' }}
          animate={!animateReveal || !isInView ? { rotate: 0 } : { rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx='234'
            cy='190'
            r='142'
            fill='none'
            stroke='#171412'
            strokeOpacity='0.24'
            strokeWidth='1'
            strokeDasharray='1.5 7'
          />
          <circle cx='234' cy='48' r='2.5' fill='#FF4829' />
        </motion.g>

        {/* Bottom Dotted Base Ellipses */}
        <ellipse
          cx='234'
          cy='432'
          rx='124'
          ry='36'
          fill='none'
          stroke='#FF4829'
          strokeOpacity='0.6'
          strokeWidth='1'
          strokeDasharray='2 4'
        />
        <ellipse
          cx='234'
          cy='432'
          rx='86'
          ry='24'
          fill='none'
          stroke='#171412'
          strokeOpacity='0.24'
          strokeWidth='1'
          strokeDasharray='2 5'
        />

        {/* Upper Technical Label: CLOUD INFRASTRUCTURE */}
        <g
          onMouseEnter={() => onNodeHover?.('infra')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
        >
          <text
            x='118'
            y='102'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.5'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('infra') ? '#171412' : '#77716E'}
          >
            CLOUD
          </text>
          <text
            x='118'
            y='114'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.5'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('infra') ? '#FF4829' : '#77716E'}
          >
            INFRASTRUCTURE
          </text>
        </g>

        {/* Lower Isometric Platform Layer */}
        <motion.g
          initial={{ opacity: 0.25, y: 6 }}
          animate={reduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 6 }}
          transition={{ duration: animateReveal ? 0.65 : 0, delay: animateReveal ? 0.15 : 0, ease: EASE }}
        >
          <polygon points='234,300 326,348 234,398 142,348' fill='#F6F4F0' stroke='#171412' strokeWidth='1.15' />
          <polygon points='142,348 234,398 234,404 142,354' fill='#EAE5DC' stroke='#171412' strokeWidth='1' />
          <polygon points='326,348 234,398 234,404 326,354' fill='#D7D0C6' stroke='#171412' strokeWidth='1' />
          <polygon points='234,312 304,348 234,384 164,348' fill='url(#ea-dot-grid)' />
        </motion.g>

        {/* Middle Isometric Orchestration Platform */}
        <motion.g
          initial={{ opacity: 0.25, y: 5 }}
          animate={reduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 5 }}
          transition={{ duration: animateReveal ? 0.6 : 0, delay: animateReveal ? 0.1 : 0, ease: EASE }}
        >
          <polygon points='234,242 332,292 234,344 136,292' fill='#F6F4F0' stroke='#171412' strokeWidth='1.2' />
          <polygon points='136,292 234,344 234,351 136,299' fill='#EAE5DC' stroke='#171412' strokeWidth='1' />
          <polygon points='332,292 234,344 234,351 332,299' fill='#D7D0C6' stroke='#171412' strokeWidth='1' />
        </motion.g>

        {/* Upper Isometric Matrix Platform */}
        <motion.g
          initial={{ opacity: 0.3, y: 4 }}
          animate={reduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 4 }}
          transition={{ duration: animateReveal ? 0.55 : 0, delay: animateReveal ? 0.05 : 0, ease: EASE }}
        >
          <polygon points='234,178 332,228 234,280 136,228' fill='#F6F4F0' stroke='#171412' strokeWidth='1.2' />
          <polygon points='234,190 310,228 234,266 158,228' fill='url(#ea-dot-grid)' />
        </motion.g>

        {/* Central Isometric Container Cluster Cube (Docker / Kubernetes) */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('containers')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.3, scale: 0.92 }}
          animate={reduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.92 }}
          transition={{ duration: animateReveal ? 0.55 : 0, delay: animateReveal ? 0.22 : 0, ease: EASE }}
        >
          <polygon
            points='248,214 276,228 248,242 220,228'
            fill='#EFE9DF'
            stroke='#171412'
            strokeWidth='1.15'
          />
          <polygon
            points='248,242 276,228 276,264 248,278'
            fill='#F6F4F0'
            stroke='#171412'
            strokeWidth='1.15'
          />
          <polygon
            points='220,230 248,244 218,260 190,246'
            fill='#F6F4F0'
            stroke={nodeActive('containers') ? '#FF4829' : '#171412'}
            strokeWidth='1.3'
          />
          <polygon
            points='190,246 218,260 218,298 190,284'
            fill='#EFE9DF'
            stroke={nodeActive('containers') ? '#FF4829' : '#171412'}
            strokeWidth='1.3'
          />
          <polygon
            points='218,260 248,244 248,282 218,298'
            fill='#F6F4F0'
            stroke={nodeActive('containers') ? '#FF4829' : '#171412'}
            strokeWidth='1.3'
          />

          {/* Kubernetes Helm Wheel inside Cube Face */}
          <g transform='translate(204, 272)'>
            <circle
              cx='0'
              cy='0'
              r='9'
              fill='none'
              stroke={nodeActive('containers') ? '#FF4829' : '#171412'}
              strokeWidth='1.2'
            />
            <circle cx='0' cy='0' r='3' fill={nodeActive('containers') ? '#FF4829' : '#171412'} />
            <g stroke={nodeActive('containers') ? '#FF4829' : '#171412'} strokeWidth='1.1'>
              <line x1='0' y1='-11' x2='0' y2='11' />
              <line x1='-10' y1='-5' x2='10' y2='5' />
              <line x1='-10' y1='5' x2='10' y2='-5' />
            </g>
          </g>
        </motion.g>

        {/* Main Cloud Silhouette — Fine Black Stroke + AWS / OCI */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('cloud')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.35, y: -4 }}
          animate={reduceMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0.35, y: -4 }}
          transition={{ duration: animateReveal ? 0.65 : 0, delay: animateReveal ? 0.14 : 0, ease: EASE }}
        >
          <path
            d='M174 188 H292 C304 188 312 178 312 167 C312 156 303 147 292 146 C288 122 268 106 244 106 C226 106 210 116 202 132 C196 128 188 127 180 129 C165 133 155 147 156 163 C152 175 161 188 174 188 Z'
            fill='#F6F4F0'
            stroke='#171412'
            strokeWidth='1.45'
          />
          <text
            x='194'
            y='160'
            fontFamily='var(--font-inter), sans-serif'
            fontSize='15'
            fontWeight='900'
            letterSpacing='-0.03em'
            fill='#171412'
          >
            aws
          </text>
          <path
            d='M195 166 Q209 173 224 166 M220 164 L225 166 L223 170'
            fill='none'
            stroke='#171412'
            strokeWidth='1.35'
            strokeLinecap='round'
          />
          <text
            x='248'
            y='160'
            fontFamily='var(--font-figtree), sans-serif'
            fontSize='14.5'
            fontWeight='600'
            letterSpacing='0.04em'
            fill='#171412'
          >
            OCI
          </text>
        </motion.g>

        {/* Orthogonal Circuit Traces */}
        {ORTHOGONAL_TRACES.map(trace => {
          const active = nodeActive(trace.node)
          return (
            <g key={trace.id}>
              <motion.path
                d={trace.d}
                fill='none'
                stroke='#171412'
                strokeOpacity='0.3'
                strokeWidth='1'
                strokeDasharray={trace.length}
                initial={{ strokeDashoffset: trace.length }}
                animate={
                  reduceMotion || isInView
                    ? { strokeDashoffset: 0 }
                    : { strokeDashoffset: trace.length }
                }
                transition={{
                  duration: animateReveal ? 0.7 : 0,
                  delay: animateReveal ? trace.delay : 0,
                  ease: EASE,
                }}
              />
              <motion.path
                d={trace.d}
                fill='none'
                stroke='#FF4829'
                strokeWidth='1.4'
                strokeDasharray={trace.length}
                initial={false}
                animate={{
                  strokeDashoffset: active && (isInView || reduceMotion) ? 0 : trace.length,
                  opacity: active ? 0.95 : 0,
                }}
                transition={{ duration: animateReveal ? 0.5 : 0, ease: EASE }}
              />
            </g>
          )
        })}

        {/* Animated Coral Signal Packets along Pathways */}
        {animateReveal && isInView && (
          <>
            <motion.circle
              r='2.7'
              fill='#FF4829'
              initial={{ cx: 172, cy: 172, opacity: 0 }}
              animate={{
                cx: [172, 134, 134, 100, 100, 162],
                cy: [172, 172, 186, 220, 268, 268],
                opacity: [0, 1, 1, 1, 1, 0],
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r='2.7'
              fill='#FF4829'
              initial={{ cx: 298, cy: 176, opacity: 0 }}
              animate={{
                cx: [298, 340, 340, 304, 352, 352],
                cy: [176, 176, 198, 314, 314, 342],
                opacity: [0, 1, 1, 1, 1, 0],
              }}
              transition={{ duration: 5.5, delay: 2.75, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}

        {/* Isometric Floating Node 1 (Left): Infrastructure Code Tile */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('infra')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.3, scale: 0.9 }}
          animate={reduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.9 }}
          transition={{ duration: animateReveal ? 0.45 : 0, delay: animateReveal ? 0.25 : 0, ease: EASE }}
        >
          <polygon
            points='86,188 114,174 122,180 94,194'
            fill='#EFE9DF'
            stroke={nodeActive('infra') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='94,194 122,180 122,216 94,230'
            fill='#F6F4F0'
            stroke={nodeActive('infra') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='86,188 94,194 94,230 86,224'
            fill='#D7D0C6'
            stroke={nodeActive('infra') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <text
            x='108'
            y='209'
            textAnchor='middle'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='10'
            fontWeight='500'
            fill={nodeActive('infra') ? '#FF4829' : '#171412'}
          >
            {'</>'}
          </text>
        </motion.g>

        {/* Isometric Floating Node 2 (Right): CI/CD Automation Tile */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('cicd')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.3, scale: 0.9 }}
          animate={reduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.9 }}
          transition={{ duration: animateReveal ? 0.45 : 0, delay: animateReveal ? 0.3 : 0, ease: EASE }}
        >
          <polygon
            points='334,194 364,208 356,214 326,200'
            fill='#EFE9DF'
            stroke={nodeActive('cicd') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='326,200 356,214 356,250 326,236'
            fill='#F6F4F0'
            stroke={nodeActive('cicd') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='356,214 364,208 364,244 356,250'
            fill='#D7D0C6'
            stroke={nodeActive('cicd') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <path
            d='M333 223 C333 219 338 219 341 224 C344 229 349 229 349 225 C349 221 344 221 341 225 C338 229 333 228 333 223 Z'
            fill='none'
            stroke='#FF4829'
            strokeWidth='1.45'
          />
          <text
            x='374'
            y='132'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('cicd') ? '#171412' : '#77716E'}
          >
            AUTOMATION
          </text>
          <text
            x='374'
            y='144'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('cicd') ? '#FF4829' : '#77716E'}
          >
            &amp; CI/CD
          </text>
          <path d='M358 140 H366 V196' fill='none' stroke='#FF4829' strokeOpacity='0.45' strokeWidth='1' />
        </motion.g>

        {/* Left Label: CONTAINERS & DOCKER / KUBERNETES */}
        <g
          onMouseEnter={() => onNodeHover?.('containers')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
        >
          <text
            x='10'
            y='294'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.12em'
            fill={nodeActive('containers') ? '#171412' : '#77716E'}
          >
            CONTAINERS &amp;
          </text>
          <text
            x='10'
            y='306'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.12em'
            fill={nodeActive('containers') ? '#FF4829' : '#77716E'}
          >
            DOCKER / K8S
          </text>
        </g>

        {/* Isometric Node 3 (Lower-Left): Reliability Check Cube */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('reliability')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.3, scale: 0.9 }}
          animate={reduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.9 }}
          transition={{ duration: animateReveal ? 0.45 : 0, delay: animateReveal ? 0.36 : 0, ease: EASE }}
        >
          <polygon
            points='116,376 136,366 150,374 130,384'
            fill='#EFE9DF'
            stroke={nodeActive('reliability') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='130,384 150,374 150,400 130,410'
            fill='#F6F4F0'
            stroke={nodeActive('reliability') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='116,376 130,384 130,410 116,402'
            fill='#D7D0C6'
            stroke={nodeActive('reliability') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <path
            d='M135 392 L139 396 L146 387'
            fill='none'
            stroke={nodeActive('reliability') ? '#FF4829' : '#171412'}
            strokeWidth='1.4'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </motion.g>

        {/* Isometric Node 4 (Lower-Right): Monitoring & Telemetry Bar Tile */}
        <motion.g
          onMouseEnter={() => onNodeHover?.('monitoring')}
          onMouseLeave={() => onNodeHover?.(null)}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0.3, scale: 0.9 }}
          animate={reduceMotion || isInView ? { opacity: 1, scale: 1 } : { opacity: 0.3, scale: 0.9 }}
          transition={{ duration: animateReveal ? 0.45 : 0, delay: animateReveal ? 0.4 : 0, ease: EASE }}
        >
          <polygon
            points='322,350 364,332 372,338 330,356'
            fill='#EFE9DF'
            stroke={nodeActive('monitoring') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='330,356 372,338 372,376 330,394'
            fill='#F6F4F0'
            stroke={nodeActive('monitoring') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <polygon
            points='322,350 330,356 330,394 322,388'
            fill='#D7D0C6'
            stroke={nodeActive('monitoring') ? '#FF4829' : '#171412'}
            strokeWidth='1.15'
          />
          <g strokeWidth='2.2' strokeLinecap='round'>
            <line x1='338' y1='382' x2='338' y2='374' stroke='#171412' />
            <line x1='345' y1='379' x2='345' y2='367' stroke='#171412' />
            <line x1='352' y1='376' x2='352' y2='360' stroke='#FF4829' />
            <line x1='359' y1='373' x2='359' y2='352' stroke='#FF4829' />
          </g>

          <text
            x='374'
            y='298'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('monitoring') ? '#171412' : '#77716E'}
          >
            MONITORING
          </text>
          <text
            x='374'
            y='310'
            fontFamily='var(--font-ibm-plex-mono), monospace'
            fontSize='8.2'
            fontWeight='500'
            letterSpacing='0.14em'
            fill={nodeActive('reliability') ? '#FF4829' : '#77716E'}
          >
            RELIABILITY
          </text>
        </motion.g>

        {/* Bottom Caption */}
        <g
          fontFamily='var(--font-ibm-plex-mono), monospace'
          fontSize='7.8'
          letterSpacing='0.18em'
          fill='#77716E'
        >
          <text x='234' y='486' textAnchor='middle'>
            AWS / OCI // ARCHITECTURE · AUTOMATION · OBSERVABILITY
          </text>
        </g>
      </svg>
    </div>
  )
}
