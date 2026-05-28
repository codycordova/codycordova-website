import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  className?: string
  id?: string
  /** Full-bleed within the page shell (edge-to-edge media) */
  bleed?: boolean
  title?: string
  subtitle?: string
}

export function Section({
  children,
  className,
  id,
  bleed = false,
  title,
  subtitle,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('cc-section', bleed && 'cc-section-bleed', className)}
    >
      {(title || subtitle) && (
        <header className="cc-section-header mb-8 md:mb-10">
          {title ? <h2 className="cc-section-title">{title}</h2> : null}
          {subtitle ? (
            <p className="cc-section-subtitle mt-2">{subtitle}</p>
          ) : null}
        </header>
      )}
      {children}
    </section>
  )
}

export function Panel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('cc-panel', className)}>{children}</div>
}
