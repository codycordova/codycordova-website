'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { startTransition, useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { prefersReducedMotion } from '@/lib/motion-prefers-reduced'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navigationItems } from '@/lib/navigation'

interface NavigationProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export default function Navigation({ mobileMenuOpen, setMobileMenuOpen }: NavigationProps) {
  const pathname = usePathname()
  const [moreOpen, setMoreOpen] = useState(false)
  const moreMenuRef = useRef<HTMLDivElement | null>(null)
  const desktopNavListRef = useRef<HTMLUListElement | null>(null)

  const isSongsRoute = pathname?.startsWith('/songs')
  const isActive = (path: string) => {
    if (!pathname) return false
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  useEffect(() => {
    // Close overlays when the route changes (e.g. browser back, in-app navigation).
    startTransition(() => {
      setMobileMenuOpen(false)
      setMoreOpen(false)
    })
  }, [pathname, setMobileMenuOpen])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const list = desktopNavListRef.current
    if (!list) return
    const items = Array.from(list.querySelectorAll(':scope > li'))
    if (!items.length) return
    const anim = animate(items, {
      opacity: { from: 0.85, to: 1 },
      duration: 520,
      delay: stagger(44, { from: 'first' }),
      ease: 'outExpo',
    })
    return () => {
      anim.revert()
    }
  }, [])

  useEffect(() => {
    if (!moreOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target || !moreMenuRef.current) return
      if (!moreMenuRef.current.contains(target)) {
        setMoreOpen(false)
      }
    }

    const handleScroll = () => setMoreOpen(false)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [moreOpen])

  const songsItem = navigationItems.find((item) => item.title === 'Songs')
  const songsSubmenu = songsItem?.submenu ?? []

  const mainNavItems = [
    { title: 'Home', href: '/' },
    { title: 'EPK', href: '/epk' },
    { title: 'Songs', href: '#', hasSubmenu: true as const },
    { title: 'Book Me', href: '/bookme' },
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contactme' },
  ]

  const moreNavItems = navigationItems.filter(
    (item) =>
      !['Home', 'EPK', 'Songs', 'Book Me', 'About', 'Contact Me'].includes(
        item.title
      )
  )

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="nav desktop-nav hidden md:flex items-center gap-2">
        <NavigationMenu className="max-w-none flex-none">
          <NavigationMenuList ref={desktopNavListRef} className="gap-1 items-center">
            {mainNavItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                {item.hasSubmenu ? (
                  <>
                    <NavigationMenuTrigger
                      className={cn(
                        'h-9 rounded-none bg-transparent px-3 text-xs font-medium uppercase tracking-wider text-foreground hover:bg-white/5 data-[state=open]:bg-white/5',
                        isSongsRoute && 'text-foreground'
                      )}
                      aria-current={isSongsRoute ? 'page' : undefined}
                    >
                      {item.title}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="left-0 !absolute border border-white/10 bg-black">
                      <ul className="grid w-[400px] gap-0 p-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {songsSubmenu.map((song) => (
                          <li key={song.href}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={song.href}
                                aria-current={isActive(song.href) ? 'page' : undefined}
                                className={cn(
                                  'block select-none rounded-none p-3 text-sm leading-snug text-foreground/80 no-underline transition-colors hover:bg-white/5 hover:text-foreground focus:bg-white/5',
                                  isActive(song.href) && 'bg-white/10 text-foreground'
                                )}
                              >
                                <div className="text-sm font-medium leading-none">
                                  {song.title}
                                </div>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      className={cn(
                        'group inline-flex h-9 w-max items-center justify-center rounded-none bg-transparent px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:bg-white/5 hover:text-foreground focus:outline-none',
                        isActive(item.href) && 'text-foreground',
                        item.href === '/bookme' &&
                          'border border-white/30 px-4 hover:border-white'
                      )}
                    >
                      {item.title}
                    </Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}

            {/* More Menu */}
            <NavigationMenuItem>
              <div ref={moreMenuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={moreOpen}
                  aria-controls="more-menu"
                  onClick={() => setMoreOpen((open) => !open)}
                  className={cn(
                    'group inline-flex h-9 w-max items-center justify-center rounded-none bg-transparent px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:bg-white/5 hover:text-foreground focus:outline-none',
                    moreOpen && 'bg-white/5 text-foreground'
                  )}
                >
                  More
                </button>
                {moreOpen && (
                  <div
                    id="more-menu"
                    role="menu"
                    className="absolute left-1/2 top-full z-50 mt-2 w-[240px] -translate-x-1/2 border border-white/10 bg-black p-2 shadow-xl"
                  >
                    <ul className="flex flex-col gap-1">
                      {moreNavItems.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={isActive(item.href) ? 'page' : undefined}
                            onClick={() => setMoreOpen(false)}
                            className={cn(
                              'block rounded-none px-3 py-2 text-xs uppercase tracking-wider text-foreground/80 transition-colors hover:bg-white/5 hover:text-foreground',
                              isActive(item.href) && 'bg-white/10 text-foreground'
                            )}
                          >
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>

      {/* Mobile Navigation */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <button
          className="mobile-menu-toggle md:hidden relative z-[60]"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="h-6 w-6 text-foreground" />
        </button>
        <SheetContent
          side="right"
          className="w-[85vw] max-w-[360px] border-l border-white/10 bg-black pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] px-4 overflow-y-auto h-[100dvh] touch-pan-y overscroll-y-contain"
        >
          <SheetHeader>
            <SheetTitle className="font-display text-sm uppercase tracking-[0.2em] text-foreground">
              Menu
            </SheetTitle>
            <SheetDescription className="sr-only">
              Mobile navigation menu.
            </SheetDescription>
          </SheetHeader>
          <nav className="mt-6 space-y-6" aria-label="Mobile navigation">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-foreground/60">Main</p>
              <ul className="space-y-1">
                {mainNavItems
                  .filter((item) => !item.hasSubmenu)
                  .map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'block py-3 px-2 text-sm uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground',
                          isActive(item.href) && 'text-foreground'
                        )}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-foreground/60">Songs</p>
              <ul className="space-y-1">
                {songsSubmenu.map((song) => (
                  <li key={song.href}>
                    <Link
                      href={song.href}
                      aria-current={isActive(song.href) ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'block rounded-lg py-3 px-2 text-sm text-foreground/80 hover:text-foreground transition-colors',
                        isActive(song.href) && 'text-foreground'
                      )}
                    >
                      {song.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-foreground/60">More</p>
              <ul className="space-y-1">
                {moreNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'block py-3 px-2 text-sm uppercase tracking-wider text-foreground/80 transition-colors hover:text-foreground',
                        isActive(item.href) && 'text-foreground'
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick action keeps primary CTA visible on mobile */}
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-foreground/60">Bookings</p>
              <Link
                href="/bookme"
                aria-current={isActive('/bookme') ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="cc-btn-primary block w-full text-center"
              >
                Book Me
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  )
}
