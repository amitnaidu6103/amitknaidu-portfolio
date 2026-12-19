'use client'

import { useState } from 'react'
import Image from 'next/image'
import { DownloadIcon, ExpandIcon } from 'lucide-react'
import { trackPortfolioEvent } from '@/lib/analytics'

interface ArchitectureDiagramFrameProps {
  src: string
  svgSrc?: string
  alt: string
  caption: string
  projectId: string
  projectTitle: string
  onExpand?: () => void
}

export function ArchitectureDiagramFrame({
  src,
  svgSrc,
  alt,
  caption,
  projectId,
  projectTitle,
  onExpand,
}: ArchitectureDiagramFrameProps) {
  const [downloadingPng, setDownloadingPng] = useState(false)
  const vectorUrl = svgSrc ?? src

  const handleDownloadSvg = async () => {
    trackPortfolioEvent('architecture_download', { projectId, format: 'svg' })
    try {
      const response = await fetch(vectorUrl)
      const svgText = await response.text()
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `${projectId}-aws-architecture.svg`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
    } catch {
      window.open(vectorUrl, '_blank', 'noopener,noreferrer')
    }
  }

  const handleDownloadPng = async () => {
    if (downloadingPng) return
    setDownloadingPng(true)
    trackPortfolioEvent('architecture_download', { projectId, format: 'png' })
    try {
      const response = await fetch(vectorUrl)
      const svgText = await response.text()
      const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' })
      const svgUrl = URL.createObjectURL(svgBlob)

      await new Promise<void>((resolve, reject) => {
        const img = new window.Image()
        img.onload = () => {
          const canvas = document.createElement('canvas')
          canvas.width = 2400
          canvas.height = 1350
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            URL.revokeObjectURL(svgUrl)
            reject(new Error('Canvas context unavailable'))
            return
          }
          ctx.fillStyle = '#F6F4F0'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          URL.revokeObjectURL(svgUrl)

          canvas.toBlob(pngBlob => {
            if (!pngBlob) {
              reject(new Error('PNG export failed'))
              return
            }
            const pngUrl = URL.createObjectURL(pngBlob)
            const anchor = document.createElement('a')
            anchor.href = pngUrl
            anchor.download = `${projectId}-aws-architecture.png`
            document.body.appendChild(anchor)
            anchor.click()
            anchor.remove()
            URL.revokeObjectURL(pngUrl)
            resolve()
          }, 'image/png')
        }
        img.onerror = () => {
          URL.revokeObjectURL(svgUrl)
          reject(new Error('Failed to load SVG for PNG conversion'))
        }
        img.src = svgUrl
      })
    } finally {
      setDownloadingPng(false)
    }
  }

  return (
    <div className='mt-4 overflow-hidden rounded-[12px] border border-[#171412]/15 bg-[#efe9df]'>
      {/* Toolbar: Download SVG / PNG + Fullscreen Expand */}
      <div className='flex flex-wrap items-center justify-between gap-2 border-b border-[#171412]/12 bg-[#f6f4f0] px-4 py-2.5'>
        <span className='font-ea-mono text-[10px] font-medium tracking-[0.16em] text-[#77716e] uppercase'>
          16:9 Vector Diagram · Zoom &amp; Export
        </span>

        <div className='flex flex-wrap items-center gap-2'>
          <button
            type='button'
            onClick={handleDownloadSvg}
            aria-label={`Download SVG architecture diagram for ${projectTitle}`}
            className='font-ea-mono inline-flex items-center gap-1.5 rounded-full border border-[#171412]/25 bg-[#fbf9f5] px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#171412] uppercase transition-colors hover:border-[#171412] hover:bg-[#171412] hover:text-[#f6f4f0]'
          >
            <DownloadIcon className='h-3 w-3 text-[#ff4829]' />
            SVG
          </button>

          <button
            type='button'
            onClick={handleDownloadPng}
            disabled={downloadingPng}
            aria-label={`Download PNG architecture diagram for ${projectTitle}`}
            className='font-ea-mono inline-flex items-center gap-1.5 rounded-full border border-[#171412]/25 bg-[#fbf9f5] px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#171412] uppercase transition-colors hover:border-[#ff4829] hover:bg-[#ff4829] hover:text-[#f6f4f0] disabled:opacity-60'
          >
            <DownloadIcon className='h-3 w-3' />
            {downloadingPng ? 'Exporting...' : 'PNG'}
          </button>

          {onExpand && (
            <button
              type='button'
              onClick={onExpand}
              aria-label={`Open full-screen architecture diagram for ${projectTitle}`}
              className='font-ea-mono inline-flex items-center gap-1.5 rounded-full bg-[#171412] px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-[#f6f4f0] uppercase transition-colors hover:bg-[#ff4829]'
            >
              <ExpandIcon className='h-3 w-3' />
              Full Screen
            </button>
          )}
        </div>
      </div>

      {/* Clickable 16:9 Diagram Plate (mobile scrollable horizontally on tiny screens if zoomed, clean fit by default) */}
      <button
        type='button'
        onClick={onExpand}
        aria-label={`Inspect architecture diagram for ${projectTitle}`}
        className='group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#f6f4f0] text-left'
      >
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={675}
          loading='lazy'
          unoptimized
          className='h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]'
        />
        <span className='font-ea-mono pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#171412]/85 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#f6f4f0] uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
          <ExpandIcon className='h-3 w-3 text-[#ff4829]' />
          Tap to Inspect Full Size
        </span>
      </button>

      <div className='border-t border-[#171412]/10 bg-[#f6f4f0] px-4 py-2.5 text-[13px] font-light text-[#171412]/80'>
        {caption}
      </div>
    </div>
  )
}
