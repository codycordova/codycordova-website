import path from 'path'
import unreleasedJson from '@/content/unreleased.json'

export type UnreleasedTrackEntry = {
  /** Stable id used in /api/unreleased/audio/[trackId] */
  id: string
  /** Basename only (e.g. demo.mp3) — file lives in private/unreleased-audio/ */
  file: string
  /** Optional label in the player (defaults to id) */
  title?: string
}

export type UnreleasedItem = {
  title: string
  note?: string
  embedHtml?: string | null
  tracks?: UnreleasedTrackEntry[]
}

export type UnreleasedManifest = {
  intro: string
  items: UnreleasedItem[]
}

const manifest = unreleasedJson as UnreleasedManifest

function isSafeBasename(file: string): boolean {
  const base = path.basename(file)
  if (base !== file || base.length === 0) return false
  if (base.includes('..') || base.includes('/') || base.includes('\\'))
    return false
  return true
}

/** id -> audio basename; built once at module load */
function buildTrackAllowlist(): Map<string, string> {
  const map = new Map<string, string>()
  for (const item of manifest.items) {
    for (const t of item.tracks ?? []) {
      if (!/^[a-zA-Z0-9_-]{1,64}$/.test(t.id)) continue
      if (!isSafeBasename(t.file)) continue
      map.set(t.id, path.basename(t.file))
    }
  }
  return map
}

const trackIdToBasename = buildTrackAllowlist()

export function getUnreleasedManifest(): UnreleasedManifest {
  return manifest
}

export function resolveUnreleasedAudioBasename(trackId: string): string | null {
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(trackId)) return null
  return trackIdToBasename.get(trackId) ?? null
}
