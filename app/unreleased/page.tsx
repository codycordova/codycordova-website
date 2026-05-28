import type { Metadata } from 'next'
import Link from 'next/link'
import { cookies } from 'next/headers'
import PageShell from '@/components/layout/PageShell'
import PageTitle from '@/components/layout/PageTitle'
import { Panel } from '@/components/layout/Section'
import {
  UnreleasedLockButton,
  UnreleasedUnlockForm,
} from '@/components/UnreleasedUnlockForm'
import { UnreleasedTrackPlayer } from '@/components/UnreleasedTrackPlayer'
import { getUnreleasedManifest } from '@/lib/unreleased-manifest'

export const metadata: Metadata = {
  title: 'Unreleased — CODY CORDOVA',
  robots: { index: false, follow: false },
  description: 'Password-protected unreleased music and works in progress.',
}

export default async function UnreleasedPage() {
  const store = await cookies()
  const unlocked = store.get('unreleased_unlocked')?.value === '1'
  const data = getUnreleasedManifest()

  return (
    <PageShell narrow>
      <PageTitle subtitle="Password-protected works in progress.">
        Unreleased / VIP
      </PageTitle>

      <p className="mb-8 text-sm text-muted-foreground">
        <Link href="/sotu" className="cc-link-inline">
          SOTU blog
        </Link>
        {' · '}
        <Link href="/" className="cc-link-inline">
          Home
        </Link>
      </p>

      {!unlocked ? (
        <Panel>
          <UnreleasedUnlockForm />
        </Panel>
      ) : (
        <div className="space-y-8">
          <div className="flex justify-end">
            <UnreleasedLockButton />
          </div>
          <p className="text-sm leading-relaxed text-foreground/90">{data.intro}</p>
          <ul className="m-0 list-none space-y-6 p-0">
            {data.items.map((item, i) => (
              <li key={`${item.title}-${i}`}>
                <Panel className="space-y-4">
                  <h3 className="font-display text-lg uppercase tracking-wide text-foreground">
                    {item.title}
                  </h3>
                  {item.note ? (
                    <p className="text-sm text-muted-foreground">{item.note}</p>
                  ) : null}
                  {item.tracks && item.tracks.length > 0 ? (
                    <div className="space-y-4">
                      {item.tracks.map((t) => (
                        <UnreleasedTrackPlayer
                          key={t.id}
                          trackId={t.id}
                          label={t.title ?? t.id}
                        />
                      ))}
                    </div>
                  ) : null}
                  {item.embedHtml ? (
                    <div
                      className="unreleased-embed prose prose-invert max-w-none"
                      dangerouslySetInnerHTML={{ __html: item.embedHtml }}
                    />
                  ) : null}
                </Panel>
              </li>
            ))}
          </ul>
        </div>
      )}
    </PageShell>
  )
}
