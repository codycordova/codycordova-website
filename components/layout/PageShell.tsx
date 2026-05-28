import { cn } from '@/lib/utils'

type PageShellProps = {
  children: React.ReactNode
  className?: string
  /** Narrower reading width for forms and copy-heavy pages */
  narrow?: boolean
}

export default function PageShell({
  children,
  className,
  narrow = false,
}: PageShellProps) {
  return (
    <div className={cn('cc-page wsite-content', className)}>
      <div className={cn('container cc-container', narrow && 'max-w-4xl')}>
        {children}
      </div>
    </div>
  )
}
