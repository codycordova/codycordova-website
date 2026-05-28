import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

/** Flat panel for song/legacy pages — matches Tech House shell */
export default function GlassCard({
  children,
  className = '',
  hover = false,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'cc-panel',
        hover && 'transition-colors hover:border-white/20',
        className
      )}
    >
      {children}
    </div>
  )
}
