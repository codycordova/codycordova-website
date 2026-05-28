'use server'

import { cookies } from 'next/headers'

const COOKIE = 'unreleased_unlocked'

export type UnlockResult = { ok: true } | { ok: false; error: string }

export async function unlockUnreleased(password: string): Promise<UnlockResult> {
  const expected = process.env.UNRELEASED_PASSWORD
  if (!expected || expected.length === 0) {
    console.error('unlockUnreleased: UNRELEASED_PASSWORD is not set')
    return {
      ok: false,
      error: 'This area is not available right now. Please try again later.',
    }
  }
  if (password !== expected) {
    return { ok: false, error: 'Incorrect password.' }
  }
  const store = await cookies()
  store.set(COOKIE, '1', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
  return { ok: true }
}

export async function lockUnreleased(): Promise<void> {
  const store = await cookies()
  store.delete(COOKIE)
}
