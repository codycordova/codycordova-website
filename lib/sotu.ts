import fs from 'fs'
import path from 'path'
import postsManifest from '@/content/sotu/posts.json'

export type SotuCategory = 'aotw' | 'news' | 'mix' | 'interview'

export type SotuPostMeta = {
  slug: string
  title: string
  date: string
  description: string
  category: SotuCategory
  archiveKey: string
}

type Manifest = { posts: SotuPostMeta[] }

function readManifest(): SotuPostMeta[] {
  return (postsManifest as Manifest).posts
}

export function getAllSotuPosts(): SotuPostMeta[] {
  return [...readManifest()].sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getSotuSlugs(): string[] {
  return readManifest().map((p) => p.slug)
}

export function getSotuPost(slug: string): (SotuPostMeta & { bodyHtml: string }) | null {
  const meta = readManifest().find((p) => p.slug === slug)
  if (!meta) return null
  const htmlPath = path.join(process.cwd(), 'content', 'sotu', `${slug}.html`)
  let bodyHtml = ''
  if (fs.existsSync(htmlPath)) {
    bodyHtml = fs.readFileSync(htmlPath, 'utf8')
  }
  return { ...meta, bodyHtml }
}

export function getSotuPostsByCategory(category: SotuCategory): SotuPostMeta[] {
  return getAllSotuPosts().filter((p) => p.category === category)
}

export function getSotuPostsByArchive(archiveKey: string): SotuPostMeta[] {
  return getAllSotuPosts().filter((p) => p.archiveKey === archiveKey)
}

export function getSotuArchiveKeys(): string[] {
  const keys = new Set<string>()
  readManifest().forEach((p) => {
    if (p.archiveKey) keys.add(p.archiveKey)
  })
  return [...keys].sort()
}

export function formatArchiveLabel(archiveKey: string): string {
  const [mm, yyyy] = archiveKey.split('-')
  const months = [
    '',
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]
  const n = parseInt(mm, 10)
  const name = months[n] ?? archiveKey
  return `${name} ${yyyy}`
}
