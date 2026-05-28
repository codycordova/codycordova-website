import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatArchiveLabel, getSotuArchiveKeys, getSotuPostsByArchive } from '@/lib/sotu'

type Props = { params: Promise<{ archive: string }> }

export async function generateStaticParams() {
  return getSotuArchiveKeys().map((archive) => ({ archive }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { archive } = await params
  const label = formatArchiveLabel(archive)
  return {
    title: `${label} Archive - SOTU - CODY CORDOVA`,
    description: `SOTU blog posts from ${label}.`,
  }
}

export default async function SotuArchivePage({ params }: Props) {
  const { archive } = await params
  const valid = getSotuArchiveKeys().includes(archive)
  if (!valid) notFound()

  const posts = getSotuPostsByArchive(archive)
  const label = formatArchiveLabel(archive)

  return (
    <div className="wsite-content">
      <div className="container">
        <h2 className="wsite-content-title">Archive: {label}</h2>
        <div className="paragraph space-y-3">
          {posts.length === 0 ? (
            <p>No posts for this month.</p>
          ) : (
            <ul className="list-disc pl-6 space-y-2">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/sotu/${p.slug}`} className="text-primary hover:underline">
                    {p.title}
                  </Link>
                  <span className="text-muted-foreground text-sm"> — {p.date}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="pt-4">
            <Link href="/sotu">Back to SOTU</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
