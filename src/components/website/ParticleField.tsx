'use client'

import { useEffect, useRef, useState } from 'react'
import { useWebsiteMotion } from './MotionProvider'
import { ParticleLogo } from './ParticleLogo'

/*
  Hero field: the Tibbe Loop built from thousands of GPU-rendered particles.
  - The pointer stirs the particles anywhere in the hero (repel + swirl), they spring back home.
  - A click sends a shockwave from that point.
  - Scrolling out of the hero scatters the logo into 3D space; scrolling back reassembles it.
  - The whole group tilts toward the pointer for depth.
  Physics run on the CPU in typed arrays, rendering is one THREE.Points draw call with a custom shader.
  Falls back to the 2D canvas logo when WebGL is unavailable.
*/

const MARK = 'M22 8V46C22 53 28 56 35 56C47 56 55 48 55 38C55 28 48 22 38 22H12'

const vertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute float aEnergy;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScale;
  varying float vEnergy;
  varying float vSeed;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.82 + 0.18 * sin(uTime * 1.6 + aSeed * 40.0);
    gl_PointSize = aSize * twinkle * (1.0 + aEnergy * 0.9) * uPixelRatio * uScale / -mv.z;
    vEnergy = aEnergy;
    vSeed = aSeed;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uLight;
  uniform vec3 uHot;
  uniform float uAlpha;
  varying float vEnergy;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.5, 0.0, d);
    float alpha = pow(core, 1.6) * uAlpha;
    vec3 color = mix(uDeep, uLight, smoothstep(0.15, 0.95, vSeed));
    color = mix(color, uHot, clamp(vEnergy, 0.0, 1.0));
    gl_FragColor = vec4(color, alpha);
  }
`

function sampleMark(step: number, rand: () => number) {
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return []
  const shape = new Path2D(MARK)
  ctx.lineWidth = 8
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const points: [number, number][] = []
  for (let y = 2; y < 62; y += step) for (let x = 6; x < 62; x += step) {
    const sx = x + (rand() - .5) * step
    const sy = y + (rand() - .5) * step
    if (ctx.isPointInStroke(shape, sx, sy)) points.push([sx, sy])
  }
  return points
}

export function ParticleField() {
  const hostRef = useRef<HTMLDivElement>(null)
  const { enabled } = useWebsiteMotion()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let disposed = false
    let cleanup = () => {}

    void (async () => {
      const THREE = await import('three')
      if (disposed) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
      } catch {
        setFailed(true)
        return
      }
      const hero = host.closest('section') ?? host
      const small = window.matchMedia('(max-width: 760px)').matches
      const fine = window.matchMedia('(pointer: fine)').matches
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2)
      renderer.setPixelRatio(dpr)
      renderer.setClearColor(0x000000, 0)
      host.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(32, 1, .1, 50)
      camera.position.set(0, 0, 6)
      const group = new THREE.Group()
      scene.add(group)

      let seed = 23
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }

      // Logo particles plus a layer of slow ambient dust for depth.
      const logo = sampleMark(small ? .5 : .3, rand)
      const dustCount = small ? 260 : 700
      const count = logo.length + dustCount
      const home = new Float32Array(count * 3)
      const pos = new Float32Array(count * 3)
      const vel = new Float32Array(count * 3)
      const scatter = new Float32Array(count * 3)
      const sizes = new Float32Array(count)
      const seeds = new Float32Array(count)
      const energy = new Float32Array(count)
      const size = 2.3 // world units the logo spans
      for (let i = 0; i < count; i++) {
        const k = i * 3
        if (i < logo.length) {
          const [x, y] = logo[i]
          home[k] = (x / 64 - .5) * size
          home[k + 1] = -(y / 64 - .5) * size
          home[k + 2] = (rand() - .5) * .16
          sizes[i] = 5 + rand() * 7
        } else {
          home[k] = (rand() - .5) * 9
          home[k + 1] = (rand() - .5) * 5.5
          home[k + 2] = -1.5 - rand() * 3
          sizes[i] = 3 + rand() * 6
        }
        // Each particle owns a direction to fly to when the hero scrolls away.
        const theta = rand() * Math.PI * 2
        const phi = Math.acos(2 * rand() - 1)
        const reach = 1.5 + rand() * 3.5
        scatter[k] = Math.sin(phi) * Math.cos(theta) * reach
        scatter[k + 1] = Math.sin(phi) * Math.sin(theta) * reach
        scatter[k + 2] = Math.cos(phi) * reach + 1.2
        seeds[i] = rand()
        pos[k] = home[k] + scatter[k] * 1.4
        pos[k + 1] = home[k + 1] + scatter[k + 1] * 1.4
        pos[k + 2] = home[k + 2] + scatter[k + 2] * 1.4
      }

      const geometry = new THREE.BufferGeometry()
      const positionAttr = new THREE.BufferAttribute(pos, 3)
      positionAttr.setUsage(THREE.DynamicDrawUsage)
      const energyAttr = new THREE.BufferAttribute(energy, 1)
      energyAttr.setUsage(THREE.DynamicDrawUsage)
      geometry.setAttribute('position', positionAttr)
      geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
      geometry.setAttribute('aEnergy', energyAttr)

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: dpr },
          uScale: { value: 1 },
          uAlpha: { value: .9 },
          uDeep: { value: new THREE.Color('#2f7f99') },
          uLight: { value: new THREE.Color('#8fd3e6') },
          uHot: { value: new THREE.Color('#effcff') },
        },
      })
      const points = new THREE.Points(geometry, material)
      group.add(points)

      // Pointer in world space on the z=0 plane.
      const pointer = { x: 99, y: 99, active: false, vx: 0, vy: 0 }
      const tilt = { x: 0, y: 0, tx: 0, ty: 0 }
      let offsetX = 0
      let scrollAmount = 0
      let visible = true
      let frame = 0
      let last = 0
      let time = 0
      let intro = 1 // particles start scattered and assemble on load

      const worldFromClient = (cx: number, cy: number) => {
        const rect = host.getBoundingClientRect()
        const nx = ((cx - rect.left) / rect.width) * 2 - 1
        const ny = -((cy - rect.top) / rect.height) * 2 + 1
        const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
        return { x: nx * halfH * camera.aspect - offsetX, y: ny * halfH, nx, ny }
      }

      function resize() {
        const rect = host!.getBoundingClientRect()
        const w = Math.max(1, rect.width)
        const h = Math.max(1, rect.height)
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
        const halfW = halfH * camera.aspect
        // Desktop: logo sits on the right half. Mobile: centered behind the copy.
        offsetX = w > 960 ? Math.min(halfW * .48, halfW - size * .62) : 0
        group.position.x = offsetX
        group.position.y = w > 960 ? 0 : -halfH * .18
        const fit = w > 960 ? 1 : Math.min(1, (halfW * 1.7) / size)
        group.scale.setScalar(fit)
        material.uniforms.uScale.value = h / 260
        material.uniforms.uAlpha.value = w > 960 ? .9 : .5
        render()
      }

      function render() {
        renderer.render(scene, camera)
      }

      function step(dt: number) {
        time += dt / 60
        material.uniforms.uTime.value = time
        intro = Math.max(0, intro - dt * .012)
        const introEase = intro * intro * (3 - 2 * intro)
        const spread = Math.max(scrollAmount, introEase)
        const reach = .55
        const reach2 = reach * reach
        const s = group.scale.x || 1
        const px = pointer.x / s
        const py = (pointer.y - group.position.y) / s
        let moving = intro > 0 || pointer.active
        for (let i = 0; i < count; i++) {
          const k = i * 3
          const isDust = i >= logo.length
          const drift = isDust ? .12 : .018
          const tx = home[k] + scatter[k] * spread + Math.sin(time * .7 + seeds[i] * 12) * drift
          const ty = home[k + 1] + scatter[k + 1] * spread + Math.cos(time * .6 + seeds[i] * 9) * drift
          const tz = home[k + 2] + scatter[k + 2] * spread
          let ax = (tx - pos[k]) * .022
          let ay = (ty - pos[k + 1]) * .022
          const az = (tz - pos[k + 2]) * .022
          if (pointer.active && !isDust) {
            const dx = pos[k] - px
            const dy = pos[k + 1] - py
            const d2 = dx * dx + dy * dy
            if (d2 < reach2) {
              const d = Math.sqrt(d2) || .0001
              const f = (1 - d / reach)
              // Repel plus a tangential swirl, like stirring ink.
              ax += (dx / d) * f * .045 + (-dy / d) * f * .03 + pointer.vx * f * .25
              ay += (dy / d) * f * .045 + (dx / d) * f * .03 + pointer.vy * f * .25
            }
          }
          const damp = Math.pow(.88, dt)
          vel[k] = (vel[k] + ax * dt) * damp
          vel[k + 1] = (vel[k + 1] + ay * dt) * damp
          vel[k + 2] = (vel[k + 2] + az * dt) * damp
          pos[k] += vel[k] * dt
          pos[k + 1] += vel[k + 1] * dt
          pos[k + 2] += vel[k + 2] * dt
          const speed = Math.abs(vel[k]) + Math.abs(vel[k + 1]) + Math.abs(vel[k + 2])
          energy[i] += (Math.min(1, speed * 18) - energy[i]) * .2
          if (speed > .0004) moving = true
        }
        pointer.vx *= .8
        pointer.vy *= .8
        tilt.x += (tilt.tx - tilt.x) * .06 * dt
        tilt.y += (tilt.ty - tilt.y) * .06 * dt
        group.rotation.x = tilt.x
        group.rotation.y = tilt.y + Math.sin(time * .25) * .06
        positionAttr.needsUpdate = true
        energyAttr.needsUpdate = true
        render()
        return moving
      }

      function loop(now: number) {
        frame = 0
        const dt = Math.min((now - (last || now - 16.67)) / 16.67, 2.5)
        last = now
        step(dt)
        // Keep running while visible: the idle drift and twinkle are part of the look.
        if (visible && !document.hidden && enabledRef.current) frame = requestAnimationFrame(loop)
        else last = 0
      }
      function start() {
        if (!frame && visible && !document.hidden && enabledRef.current) frame = requestAnimationFrame(loop)
      }

      const enabledRef = { current: enabled }
      if (!enabled) {
        // Static, assembled logo.
        intro = 0
        pos.set(home)
        positionAttr.needsUpdate = true
      }

      function move(event: PointerEvent) {
        if (!enabledRef.current) return
        const w = worldFromClient(event.clientX, event.clientY)
        if (fine && event.pointerType !== 'touch') {
          pointer.vx = (w.x - pointer.x) * (pointer.active ? 1 : 0)
          pointer.vy = (w.y - pointer.y) * (pointer.active ? 1 : 0)
          pointer.x = w.x
          pointer.y = w.y
          pointer.active = true
        }
        tilt.tx = -w.ny * .18
        tilt.ty = w.nx * .28
      }
      function leave() { pointer.active = false; tilt.tx = 0; tilt.ty = 0 }
      function click(event: PointerEvent) {
        if (!enabledRef.current) return
        if ((event.target as HTMLElement).closest('a, button, input, textarea, select')) return
        const w = worldFromClient(event.clientX, event.clientY)
        const s = group.scale.x || 1
        const cx = w.x / s
        const cy = (w.y - group.position.y) / s
        for (let i = 0; i < logo.length; i++) {
          const k = i * 3
          const dx = pos[k] - cx
          const dy = pos[k + 1] - cy
          const d = Math.sqrt(dx * dx + dy * dy) || .0001
          const f = Math.max(0, 1.6 - d) * .09
          vel[k] += (dx / d) * f
          vel[k + 1] += (dy / d) * f
          vel[k + 2] += (seeds[i] - .5) * f * 1.5
        }
      }
      let scrollFrame = 0
      function scroll() {
        if (scrollFrame) return
        scrollFrame = requestAnimationFrame(() => {
          scrollFrame = 0
          const rect = hero.getBoundingClientRect()
          const p = Math.min(1, Math.max(0, -rect.top / (rect.height * .85)))
          scrollAmount = enabledRef.current ? p * p * .65 : 0
        })
      }
      function visibility() { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; last = 0 } else start() }

      const ro = new ResizeObserver(resize)
      ro.observe(host)
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible) start()
      }, { rootMargin: '80px' })
      io.observe(host)
      hero.addEventListener('pointermove', move as EventListener)
      hero.addEventListener('pointerleave', leave)
      hero.addEventListener('pointerdown', click as EventListener)
      window.addEventListener('scroll', scroll, { passive: true })
      document.addEventListener('visibilitychange', visibility)
      resize()
      host.dataset.ready = 'true'
      start()

      cleanup = () => {
        cancelAnimationFrame(frame)
        cancelAnimationFrame(scrollFrame)
        ro.disconnect()
        io.disconnect()
        hero.removeEventListener('pointermove', move as EventListener)
        hero.removeEventListener('pointerleave', leave)
        hero.removeEventListener('pointerdown', click as EventListener)
        window.removeEventListener('scroll', scroll)
        document.removeEventListener('visibilitychange', visibility)
        geometry.dispose()
        material.dispose()
        renderer.dispose()
        renderer.domElement.remove()
        delete host.dataset.ready
      }
    })().catch(() => setFailed(true))

    return () => {
      disposed = true
      cleanup()
    }
  }, [enabled])

  if (failed) return <div className="hero-field hero-field--fallback"><ParticleLogo /></div>
  return (
    <div className="hero-field" aria-hidden="true">
      <div ref={hostRef} className="hero-field__canvas" />
      <svg className="hero-field__static" viewBox="0 0 64 64">
        <path d={MARK} fill="none" stroke="#4fa3c4" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
