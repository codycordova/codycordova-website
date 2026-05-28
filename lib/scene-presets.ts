/**

 * Route-aware Three.js scene presets (fog, particles, mood).

 * Monochrome palette aligned with app/globals.css Tech House shell.

 */

export type ScenePreset = {

  id: string

  fogColor: string

  fogNear: number

  fogFar: number

  ambientIntensity: number

  pointIntensity: number

  pointColor: string

  accentColor: string

  particleCount: number

  particleSpread: number

  cameraZ: number

  driftSpeed: number

}



const DEFAULT_PRESET: ScenePreset = {

  id: 'mono-night',

  fogColor: '#050505',

  fogNear: 8,

  fogFar: 42,

  ambientIntensity: 0.28,

  pointIntensity: 0.65,

  pointColor: '#a3a3a3',

  accentColor: '#737373',

  particleCount: 1400,

  particleSpread: 28,

  cameraZ: 12,

  driftSpeed: 0.05,

}



const KITTY_CITY: ScenePreset = {

  ...DEFAULT_PRESET,

  id: 'kitty-city',

  fogColor: '#080808',

  particleCount: 2000,

  pointIntensity: 0.85,

  pointColor: '#d4d4d4',

  accentColor: '#a3a3a3',

  driftSpeed: 0.08,

}



const NAUGHTY_DOG: ScenePreset = {

  ...DEFAULT_PRESET,

  id: 'naughty-dog',

  fogColor: '#060606',

  pointIntensity: 0.9,

  pointColor: '#e5e5e5',

  accentColor: '#ffffff',

  particleCount: 2200,

  driftSpeed: 0.07,

}



const CALM: ScenePreset = {

  ...DEFAULT_PRESET,

  id: 'calm',

  fogNear: 10,

  fogFar: 38,

  ambientIntensity: 0.2,

  pointIntensity: 0.45,

  particleCount: 800,

  particleSpread: 22,

  driftSpeed: 0.03,

}



const HOME: ScenePreset = {

  ...DEFAULT_PRESET,

  id: 'home-field',

  fogColor: '#030303',

  particleCount: 1800,

  driftSpeed: 0.06,

}



function matchFirst(pathname: string, rules: [string | RegExp, ScenePreset][]): ScenePreset | null {

  const path = pathname || '/'

  for (const [key, preset] of rules) {

    if (typeof key === 'string') {

      if (path === key || path.startsWith(`${key}/`)) return preset

    } else if (key.test(path)) {

      return preset

    }

  }

  return null

}



/**

 * Returns a scene preset for the current pathname. Falls back to DEFAULT_PRESET.

 */

export function getScenePreset(pathname: string): ScenePreset {

  const rules: [string | RegExp, ScenePreset][] = [

    ['/', HOME],

    ['/songs/naughtydog', NAUGHTY_DOG],

    ['/songs/kittycity', KITTY_CITY],

    ['/contactme', CALM],

    ['/bookme', CALM],

  ]



  const matched = matchFirst(pathname, rules)

  return matched ?? DEFAULT_PRESET

}



export function getReducedParticlePreset(preset: ScenePreset): ScenePreset {

  return {

    ...preset,

    particleCount: Math.min(600, Math.floor(preset.particleCount * 0.35)),

    driftSpeed: preset.driftSpeed * 0.5,

  }

}

