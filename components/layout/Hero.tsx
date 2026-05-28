import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type HeroProps = {
  imageSrc: string
  imageAlt: string
  children: ReactNode
  className?: string
  badge?: string
  fullViewport?: boolean
  priority?: boolean
}

export default function Hero({
  imageSrc,
  imageAlt,
  children,
  className,
  badge,
  fullViewport = true,
  priority = true,
}: HeroProps) {
  return (
    <section
      className={cn(
        'cc-hero relative w-full overflow-hidden',
        fullViewport && 'cc-hero-viewport',
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover grayscale"
      />
      <div className="cc-hero-overlay" aria-hidden />
      <div className="cc-hero-glow" aria-hidden />
      {badge ? (
        <div className="cc-hero-badge absolute top-24 right-4 z-20 md:top-28 md:right-8">
          {badge}
        </div>
      ) : null}
      <div className="cc-hero-content relative z-10">{children}</div>
    </section>
  )
}
