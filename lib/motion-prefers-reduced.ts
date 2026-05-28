/** Shared check for anime.js / one-off motion (matches SceneRoot reduced-motion behavior). */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
