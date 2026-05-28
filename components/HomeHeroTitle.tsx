'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { animate } from 'animejs'
import { prefersReducedMotion } from '@/lib/motion-prefers-reduced'

type HomeHeroTitleProps = {
  children: ReactNode
  className?: string
}

/**
 * Home hero H1 — anime.js entrance only (ParallaxSection / hero shell stay Framer-free here).
 */
export default function HomeHeroTitle({ children, className = '' }: HomeHeroTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const anim = animate(el, {
      opacity: { from: 0.85, to: 1 },
      duration: 950,
      ease: 'outExpo',
    })

    return () => {
      anim.revert()
    }
  }, [])

  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  )
}
