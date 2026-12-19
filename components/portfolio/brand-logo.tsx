import Image from 'next/image'
import Link from 'next/link'

interface BrandIconProps {
  className?: string
}

/**
 * Mobile N monogram brand icon (42x42, crisp PNG, transparent squircle corners).
 */
export function BrandMonogram({ className = '' }: BrandIconProps) {
  return (
    <Image
      src='/images/brand/n-monogram.png'
      alt='Amitkumar Naidu'
      width={42}
      height={42}
      priority
      unoptimized
      className={`block h-[42px] w-[42px] shrink-0 object-contain ${className}`}
    />
  )
}

interface NavbarBrandProps {
  wordmark?: string
  href?: string
  className?: string
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void
}

/**
 * Responsive brand mark: N monogram icon (< 768px) and NAIDU wordmark (>= 768px).
 */
export function NavbarBrand({
  wordmark = 'Naidu',
  href = '/',
  className = 'font-ea-display text-2xl font-black tracking-[-0.045em] text-[#ff4829] uppercase md:text-3xl',
  onClick,
}: NavbarBrandProps) {
  return (
    <Link href={href} onClick={onClick} className={`inline-flex items-center ${className}`}>
      <BrandMonogram className='md:hidden' />
      <span className='hidden md:inline'>{wordmark}</span>
    </Link>
  )
}
