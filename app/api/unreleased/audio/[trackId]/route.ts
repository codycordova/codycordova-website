import { cookies } from 'next/headers'
import { createReadStream } from 'fs'
import { stat } from 'fs/promises'
import path from 'path'
import { Readable } from 'node:stream'
import { resolveUnreleasedAudioBasename } from '@/lib/unreleased-manifest'

const UNLOCKED = 'unreleased_unlocked'

function contentTypeForFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase()
  switch (ext) {
    case '.mp3':
      return 'audio/mpeg'
    case '.wav':
      return 'audio/wav'
    case '.ogg':
    case '.oga':
      return 'audio/ogg'
    case '.m4a':
    case '.mp4':
      return 'audio/mp4'
    case '.flac':
      return 'audio/flac'
    default:
      return 'application/octet-stream'
  }
}

function parseByteRange(
  rangeHeader: string | null,
  size: number
): { start: number; end: number } | null {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null
  const spec = rangeHeader.slice('bytes='.length).trim()
  const [startStr, endStr] = spec.split('-', 2)
  const start = parseInt(startStr, 10)
  if (Number.isNaN(start) || start < 0 || start >= size) return null
  const end =
    endStr !== undefined && endStr.length > 0
      ? parseInt(endStr, 10)
      : size - 1
  if (Number.isNaN(end) || end < start || end >= size) return null
  return { start, end }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ trackId: string }> }
) {
  const store = await cookies()
  if (store.get(UNLOCKED)?.value !== '1') {
    return new Response('Unauthorized', {
      status: 401,
      headers: { 'Cache-Control': 'no-store' },
    })
  }

  const { trackId } = await context.params
  const basename = resolveUnreleasedAudioBasename(trackId)
  if (!basename) {
    return new Response('Not found', { status: 404 })
  }

  const audioDir = path.resolve(process.cwd(), 'private', 'unreleased-audio')
  const absPath = path.resolve(audioDir, basename)
  const relativeToVault = path.relative(audioDir, absPath)
  if (
    relativeToVault.startsWith('..') ||
    path.isAbsolute(relativeToVault)
  ) {
    return new Response('Not found', { status: 404 })
  }

  let size: number
  try {
    const st = await stat(absPath)
    if (!st.isFile()) {
      return new Response('Not found', { status: 404 })
    }
    size = st.size
  } catch {
    return new Response('Not found', { status: 404 })
  }

  const contentType = contentTypeForFilename(basename)
  const range = parseByteRange(request.headers.get('range'), size)

  if (range) {
    const { start, end } = range
    const nodeStream = createReadStream(absPath, { start, end })
    const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>
    return new Response(webStream, {
      status: 206,
      headers: {
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(end - start + 1),
        'Content-Range': `bytes ${start}-${end}/${size}`,
        'Cache-Control': 'private, no-store',
      },
    })
  }

  const nodeStream = createReadStream(absPath)
  const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>
  return new Response(webStream, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(size),
      'Cache-Control': 'private, no-store',
    },
  })
}
