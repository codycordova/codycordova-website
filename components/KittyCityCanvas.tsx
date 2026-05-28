'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { fillParticlePositions } from '@/lib/particle-rng'
import type { ScenePreset } from '@/lib/scene-presets'

export type KittyCityCanvasProps = {
  preset: ScenePreset
  frameloop: 'always' | 'never' | 'demand'
  dpr: [number, number]
}

/**
 * Vanilla Three.js (no @react-three/fiber) to avoid React/Turbopack duplicate-reconciler
 * issues (e.g. "Cannot read properties of undefined (reading 'ReactCurrentOwner')").
 */
export default function KittyCityCanvas({ preset, frameloop, dpr }: KittyCityCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const presetRef = useRef(preset)
  const frameloopRef = useRef(frameloop)
  const dprRef = useRef(dpr)

  useEffect(() => {
    presetRef.current = preset
    frameloopRef.current = frameloop
    dprRef.current = dpr
  })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000000)

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 1000)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })

    const applyDpr = () => {
      const maxDpr = dprRef.current[1]
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr))
    }

    applyDpr()
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.pointerEvents = 'none'
    renderer.domElement.style.position = 'fixed'
    renderer.domElement.style.inset = '0'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.zIndex = '0'
    renderer.domElement.className = 'pointer-events-none fixed inset-0 !h-full !w-full'
    el.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 1)
    scene.add(ambient)

    const pl1 = new THREE.PointLight(0xffffff, 1, 100)
    pl1.position.set(8, 6, 6)
    scene.add(pl1)

    const pl2 = new THREE.PointLight(0xffffff, 0.45, 100)
    pl2.position.set(-6, -4, 4)
    scene.add(pl2)

    let points1: THREE.Points | null = null
    let points2: THREE.Points | null = null
    let geom1: THREE.BufferGeometry | null = null
    let geom2: THREE.BufferGeometry | null = null
    let mat1: THREE.PointsMaterial | null = null
    let mat2: THREE.PointsMaterial | null = null

    function disposePoints() {
      if (points1) {
        scene.remove(points1)
        geom1?.dispose()
        mat1?.dispose()
        points1 = null
        geom1 = null
        mat1 = null
      }
      if (points2) {
        scene.remove(points2)
        geom2?.dispose()
        mat2?.dispose()
        points2 = null
        geom2 = null
        mat2 = null
      }
    }

    function buildParticles(p: ScenePreset) {
      disposePoints()

      const count1 = Math.max(400, Math.floor(p.particleCount))
      const geo1 = new THREE.BufferGeometry()
      const pos1 = new Float32Array(count1 * 3)
      fillParticlePositions(pos1, p.particleSpread, `${p.id}-a`, count1)
      geo1.setAttribute('position', new THREE.BufferAttribute(pos1, 3))
      const m1 = new THREE.PointsMaterial({
        color: new THREE.Color(p.accentColor),
        size: 0.045,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
      })
      const pts1 = new THREE.Points(geo1, m1)
      scene.add(pts1)
      points1 = pts1
      geom1 = geo1
      mat1 = m1

      const count2 = Math.max(200, Math.floor(p.particleCount * 0.35))
      const geo2 = new THREE.BufferGeometry()
      const pos2 = new Float32Array(count2 * 3)
      fillParticlePositions(pos2, p.particleSpread * 0.7, `${p.id}-b`, count2 + 17)
      geo2.setAttribute('position', new THREE.BufferAttribute(pos2, 3))
      const m2 = new THREE.PointsMaterial({
        color: new THREE.Color(p.pointColor),
        size: 0.032,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
        sizeAttenuation: true,
        blending: THREE.AdditiveBlending,
      })
      const pts2 = new THREE.Points(geo2, m2)
      scene.add(pts2)
      points2 = pts2
      geom2 = geo2
      mat2 = m2
    }

    function applyPresetToScene(p: ScenePreset) {
      const fogColor = new THREE.Color(p.fogColor)
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(fogColor)
        scene.fog.near = p.fogNear
        scene.fog.far = p.fogFar
      } else {
        scene.fog = new THREE.Fog(fogColor, p.fogNear, p.fogFar)
      }
      camera.position.set(0, 0, p.cameraZ)
      ambient.intensity = p.ambientIntensity
      pl1.color.set(p.pointColor)
      pl1.intensity = p.pointIntensity
      pl2.color.set(p.accentColor)
      pl2.intensity = p.pointIntensity * 0.45
    }

    const initial = presetRef.current
    buildParticles(initial)
    applyPresetToScene(initial)

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      applyDpr()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)
    onResize()

    let raf = 0
    let last = performance.now()

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const delta = Math.min((now - last) / 1000, 0.1)
      last = now

      const p = presetRef.current
      applyPresetToScene(p)

      if (frameloopRef.current !== 'never' && points1 && points2) {
        points1.rotation.y += delta * p.driftSpeed * 0.25
        points1.rotation.x += delta * p.driftSpeed * 0.08
        points2.rotation.y -= delta * p.driftSpeed * 0.18
      }

      if (frameloopRef.current === 'never') {
        return
      }

      renderer.render(scene, camera)
    }

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      disposePoints()
      renderer.dispose()
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
    }
  }, [preset.id, preset.particleCount, preset.particleSpread])

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden />
}
