import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSotuPost, getSotuSlugs } from '@/lib/sotu'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getSotuSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getSotuPost(slug)
  if (!post) return { title: 'SOTU — CODY CORDOVA' }
  return {
    title: `${post.title} - CODY CORDOVA`,
    description: post.description,
  }
}

export default async function SotuPostPage({ params }: Props) {
  const { slug } = await params
  const post = getSotuPost(slug)
  if (!post) notFound()

  return (
    <div className="wsite-content">
      <div className="container">
        <h2 className="wsite-content-title">{post.title}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {post.date} ·{' '}
          <Link href={`/sotu/category/${post.category}`} className="text-primary hover:underline">
            {post.category}
          </Link>
        </p>
        <div
          className="sotu-post-body"
          dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        />
        <div className="paragraph mt-8">
          <Link href="/sotu">Back to SOTU</Link>
        </div>
      </div>
    </div>
  )
}
