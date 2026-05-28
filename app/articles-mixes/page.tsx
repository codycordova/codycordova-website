'use client'

import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Section, Panel } from '@/components/layout/Section'

const articles = [
  {
    label: 'EDM Tunes Article',
    href: 'https://www.edmtunes.com/2021/08/cody-cordova-when-the-weekend-hits/',
    tag: 'Feature',
    color: '#81c94c',
    excerpt: '"When the Weekend Hits" — full review and interview.',
  },
  {
    label: 'Daily Beat Article',
    href: 'https://daily-beat.com/when-the-weekend-hits-shows-us-exactly-why-la-is-eager-to-book-this-young-artist/',
    tag: 'Press',
    color: '#c255b9',
    excerpt: 'Why LA is eager to book this young artist.',
  },
  {
    label: 'EDM Maniac Debut Article',
    href: 'https://edmmaniac.com/artist-spotlight-cody-cordova-debuts-first-tech-house-release-kitty-city-2021/',
    tag: 'Spotlight',
    color: '#e9a476',
    excerpt: 'Artist spotlight — debut Tech House release "Kitty City".',
  },
]

export default function ArticlesMixes() {
  return (
    <PageShell>
      <PageTitle subtitle="Press, mixes, and live sets.">
        Articles &amp; Mixes
      </PageTitle>

      {/* DJ Mixes */}
      <Section title="DJ Mixes">
        <Panel className="p-0 overflow-hidden">
          <iframe
            width="100%"
            height="300"
            scrolling="no"
            frameBorder="0"
            allow="autoplay"
            title="Cody Cordova DJ Mixes on SoundCloud"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/1542999328&color=%23ffffff&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true"
          />
        </Panel>
      </Section>

      {/* Articles */}
      <Section title="Articles">
        <ul className="space-y-px bg-white/10 list-none p-0 m-0">
          {articles.map((article) => (
            <li key={article.href} className="bg-black">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 px-6 py-6 transition-colors hover:bg-white/5 md:px-8 md:py-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: article.color }}
                    >
                      {article.tag}
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold uppercase tracking-wide text-foreground md:text-lg">
                    {article.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                {/* Animated arrow — bounces left-right to hint "click me" */}
                <span
                  aria-hidden
                  className="shrink-0 text-2xl text-foreground/40 group-hover:text-foreground transition-colors animate-bounce-x"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Livestreams */}
      <Section title="Livestreams">
        <div className="space-y-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              EDM Maniac · We Love Tech House · May 13, 2021
            </p>
            <Panel className="p-0 overflow-hidden">
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src="https://www.youtube.com/embed/z9yWpwtAQXM?wmode=opaque"
                  frameBorder="0"
                  allowFullScreen
                  title="EDM Maniac: We Love Tech House Livestream"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </Panel>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Open Doors LA Set
            </p>
            <Panel className="p-0 overflow-hidden">
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src="https://www.youtube.com/embed/Q6mlCzfgvZQ?wmode=opaque"
                  frameBorder="0"
                  allowFullScreen
                  title="Open Doors LA Set"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </Panel>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}
