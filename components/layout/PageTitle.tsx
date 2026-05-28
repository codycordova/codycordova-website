import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type PageTitleProps = {
  children: ReactNode
  subtitle?: string
  className?: string
}

export default function PageTitle({
  children,
  subtitle,
  className,
}: PageTitleProps) {
  return (
    <header className={cn('cc-page-title mb-12 md:mb-16', className)}>
      <h1 className="cc-page-heading">{children}</h1>
      {subtitle ? <p className="cc-page-subtitle mt-4">{subtitle}</p> : null}
    </header>
  )
}
