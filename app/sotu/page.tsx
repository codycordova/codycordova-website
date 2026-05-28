import type { Metadata } from 'next'
import Link from 'next/link'
import { formatArchiveLabel, getAllSotuPosts, getSotuArchiveKeys } from '@/lib/sotu'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'SOTU - CODY CORDOVA',
  description:
    "Sounds of the Underground — Cody Cordova's music blog spotlighting underground artists from warehouse nights, afters, and the road.",
}

function formatPostDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function SOTU() {
  const posts = getAllSotuPosts()
  const archives = getSotuArchiveKeys()

  return (
    <div className="wsite-content">
      <div className="container max-w-4xl">
        <header className="text-center mb-10 animate-fade-in">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-3">Music blog</p>
          <h2
            className="wsite-content-title !inline-block mx-auto"
            style={{ color: '#ae40a5', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}
          >
            Sounds of the Underground
          </h2>
          <div
            className="mx-auto mt-6 h-px max-w-xs bg-gradient-to-r from-transparent via-[#ae40a5]/80 to-transparent"
            aria-hidden
          />
        </header>

        <section
          className={cn(
            'mb-12 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent',
            'px-6 py-8 md:px-10 md:py-10 text-left shadow-2xl backdrop-blur-sm'
          )}
        >
          <h1 className="!border-0 !bg-transparent !shadow-none !backdrop-blur-none font-serif text-2xl md:text-3xl text-foreground text-left mb-5 leading-snug">
            Field notes from the underground
          </h1>
          <div className="space-y-4 text-foreground/90 text-base md:text-lg leading-relaxed font-sans max-w-2xl">
            <p>
              <span className="text-[#ae40a5] font-medium">SOTU</span> is my corner of the internet
              where I put a spotlight on underground talent—DJs, producers, and parties—that I run into
              on my daily travels: after-hours rooms, lineups in LA, friends of friends, and the
              rabbit holes that open from one great set.
            </p>
            <p>
              If someone&apos;s pushing groove-forward house and tech with heart, I want you to know
              their name. These posts are love letters to the scene, not press releases—real stories,
              real music, and the people keeping the low end alive.
            </p>
          </div>
        </section>

        {posts.length > 0 ? (
          <section className="mb-12">
            <h2 className="!border-0 !bg-transparent !shadow-none !backdrop-blur-none font-serif text-xl md:text-2xl text-center mb-6 text-foreground">
              Recent highlights
            </h2>
            <ul className="grid gap-4 md:grid-cols-2 list-none p-0 m-0">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/sotu/${p.slug}`}
                    className={cn(
                      'group block h-full rounded-xl border border-white/10 bg-black/40 p-5',
                      'transition-all duration-300 hover:border-primary/50 hover:bg-white/[0.04]',
                      'hover:shadow-[0_0_24px_-8px_rgba(174,64,165,0.35)]'
                    )}
                  >
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                      {formatPostDate(p.date)}
                    </p>
                    <h3 className="font-serif text-lg md:text-xl text-primary group-hover:underline decoration-primary/50 underline-offset-4 mb-2">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                    <span className="mt-4 inline-block text-sm font-medium text-foreground/80 group-hover:text-primary transition-colors">
                      Read the feature →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="text-center text-muted-foreground mb-12">
            New features are on the way—check back soon.
          </p>
        )}

        <nav
          className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-center gap-4 sm:gap-6 text-center text-sm"
          aria-label="SOTU sections"
        >
          <Link
            href="/sotu/category/all"
            className="text-primary hover:underline underline-offset-4 font-medium"
          >
            All posts
          </Link>
          <span className="hidden sm:inline text-border" aria-hidden>
            |
          </span>
          <Link
            href="/sotu/category/aotw"
            className="text-primary hover:underline underline-offset-4 font-medium"
          >
            Artist of the Week
          </Link>
          {archives.length > 0 ? (
            <>
              <span className="hidden sm:inline text-border" aria-hidden>
                |
              </span>
              <span className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-muted-foreground">
                {archives.map((key, i) => (
                  <span key={key}>
                    {i > 0 ? <span className="mr-3 opacity-40">·</span> : null}
                    <Link
                      href={`/sotu/archives/${key}`}
                      className="text-primary hover:underline underline-offset-4"
                    >
                      {formatArchiveLabel(key)}
                    </Link>
                  </span>
                ))}
              </span>
            </>
          ) : null}
        </nav>
      </div>
    </div>
  )
}
