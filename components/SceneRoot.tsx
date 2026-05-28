'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { getReducedParticlePreset, getScenePreset } from '@/lib/scene-presets'

const KittyCityCanvas = dynamic(() => import('@/components/KittyCityCanvas'), {
  ssr: false,
  loading: () => null,
})

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function subscribeDocumentHidden(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}

function getDocumentHiddenSnapshot() {
  return document.hidden
}

function subscribeMobileCoarse(onChange: () => void) {
  const mq = window.matchMedia('(max-width: 768px)')
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function getMobileCoarseSnapshot() {
  return window.matchMedia('(max-width: 768px)').matches
}

export default function SceneRoot() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  )

  const documentHidden = useSyncExternalStore(
    subscribeDocumentHidden,
    getDocumentHiddenSnapshot,
    () => false
  )

  const mobile = useSyncExternalStore(
    subscribeMobileCoarse,
    getMobileCoarseSnapshot,
    () => false
  )

  // Server and the first client paint must match (no window / matchMedia on server).
  if (!mounted) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0 bg-black" aria-hidden />
    )
  }

  let preset = getScenePreset(pathname ?? '/')
  if (mobile) {
    preset = getReducedParticlePreset(preset)
  }

  const frameloop: 'always' | 'never' = reducedMotion || documentHidden ? 'never' : 'always'
  const dpr: [number, number] = mobile ? [1, 1.25] : [1, 1.5]

  if (reducedMotion) {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-[#0a0a0a] via-black to-black opacity-95"
        aria-hidden
      />
    )
  }

  return <KittyCityCanvas preset={preset} frameloop={frameloop} dpr={dpr} />
}
