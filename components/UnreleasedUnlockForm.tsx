'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { lockUnreleased, unlockUnreleased } from '@/app/unreleased/actions'

export function UnreleasedUnlockForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="max-w-md mx-auto space-y-4 p-6 rounded-lg border border-border bg-secondary/30"
      onSubmit={(e) => {
        e.preventDefault()
        setError('')
        const fd = new FormData(e.currentTarget)
        const password = String(fd.get('password') ?? '')
        startTransition(async () => {
          const res = await unlockUnreleased(password)
          if (res.ok) router.refresh()
          else setError(res.error)
        })
      }}
    >
      <label className="block text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          disabled={pending}
        />
      </label>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-primary text-primary-foreground py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50"
      >
        {pending ? 'Checking…' : 'Unlock'}
      </button>
    </form>
  )
}

export function UnreleasedLockButton() {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  return (
    <button
      type="button"
      disabled={pending}
      className="text-sm text-muted-foreground hover:text-foreground underline"
      onClick={() =>
        startTransition(async () => {
          await lockUnreleased()
          router.refresh()
        })
      }
    >
      Lock again
    </button>
  )
}
