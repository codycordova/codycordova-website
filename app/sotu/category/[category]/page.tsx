import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  formatArchiveLabel,
  getAllSotuPosts,
  getSotuArchiveKeys,
  getSotuPostsByCategory,
  type SotuCategory,
} from '@/lib/sotu'

const KNOWN: SotuCategory[] = ['aotw', 'news', 'mix', 'interview']

type Props = { params: Promise<{ category: string }> }

export async function generateStaticParams() {
  return [{ category: 'all' }, ...KNOWN.map((category) => ({ category }))]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  if (category === 'all') {
    return { title: 'All Posts - SOTU - CODY CORDOVA', description: 'All SOTU blog posts.' }
  }
  if (KNOWN.includes(category as SotuCategory)) {
    return {
      title: `${category.toUpperCase()} - SOTU - CODY CORDOVA`,
      description: `SOTU posts in category ${category}.`,
    }
  }
  return { title: 'SOTU - CODY CORDOVA' }
}

export default async function SotuCategoryPage({ params }: Props) {
  const { category } = await params
  const posts =
    category === 'all'
      ? getAllSotuPosts()
      : KNOWN.includes(category as SotuCategory)
        ? getSotuPostsByCategory(category as SotuCategory)
        : null

  if (!posts) notFound()

  const archives = getSotuArchiveKeys()

  return (
    <div className="wsite-content">
      <div className="container">
        <h2 className="wsite-content-title">
          {category === 'all' ? 'All Posts' : `Category: ${category}`}
        </h2>
        <div className="paragraph space-y-3">
          {posts.length === 0 ? (
            <p>No posts in this category yet. Add entries to <code>content/sotu/posts.json</code>.</p>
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
          <div className="pt-4 border-t border-border mt-6">
            <p className="text-sm text-muted-foreground mb-2">Browse by month</p>
            <div className="flex flex-wrap gap-2">
              {archives.map((key) => (
                <Link
                  key={key}
                  href={`/sotu/archives/${key}`}
                  className="text-primary hover:underline text-sm"
                >
                  {formatArchiveLabel(key)}
                </Link>
              ))}
            </div>
          </div>
          <p className="pt-4">
            <Link href="/sotu">Back to SOTU</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
