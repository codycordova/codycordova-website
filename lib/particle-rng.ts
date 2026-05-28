/** Deterministic PRNG for particle layouts (pure; avoids Math.random during render). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a += 0x6d2b79f5
    let t = Math.imul(a ^ (a >>> 15), a | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function seedFromString(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(31, h) + s.charCodeAt(i)
    h |= 0
  }
  return h >>> 0
}

export function fillParticlePositions(
  out: Float32Array,
  spread: number,
  seedStr: string,
  salt: number
): void {
  const rnd = mulberry32(seedFromString(seedStr) + salt)
  const n = out.length / 3
  for (let i = 0; i < n; i++) {
    out[i * 3] = (rnd() - 0.5) * spread * 2
    out[i * 3 + 1] = (rnd() - 0.5) * spread * 2
    out[i * 3 + 2] = (rnd() - 0.5) * spread * 2
  }
}
