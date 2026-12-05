'use client'

import { useEffect, useRef } from 'react'
import { useWebsiteMotion } from './MotionProvider'

// Premium interaction layer, inspired by editorial portfolio sites:
// a soft cursor follower, magnetic calls to action, stacked showcase cards,
// scroll-scrubbed copy and scrambled labels. Everything stops on manual pause
// or reduced motion, and the page reads the same without it.
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·'

export function PremiumMotion() {
  const { enabled } = useWebsiteMotion()
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.tibbe-web')
    const cursor = cursorRef.current
    if (!root || !enabled) return
    const cleanups: (() => void)[] = []
    const ease = 'cubic-bezier(.16,1,.3,1)'
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
    const pointer = { x: -200, y: -200, cx: -200, cy: -200, seen: false }

    // Cursor follower and magnetic actions.
    const magnets = Array.from(root.querySelectorAll<HTMLElement>('.web-action'))
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (!pointer.seen) { pointer.cx = pointer.x; pointer.cy = pointer.y; pointer.seen = true }
      if (!cursor) return
      const target = event.target instanceof Element ? event.target : null
      const labelled = target?.closest<HTMLElement>('[data-cursor]')
      const interactive = target?.closest('a, button, [role="button"], input, textarea, select, label')
      cursor.dataset.state = labelled ? 'label' : interactive ? 'link' : 'idle'
      if (labelRef.current) labelRef.current.textContent = labelled?.dataset.cursor ?? ''
    }
    const onLeave = () => { if (cursor) cursor.dataset.state = 'hidden' }
    if (finePointer) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.documentElement.addEventListener('pointerleave', onLeave)
      cursor?.setAttribute('data-active', 'true')
      cleanups.push(() => {
        window.removeEventListener('pointermove', onMove)
        document.documentElement.removeEventListener('pointerleave', onLeave)
        cursor?.removeAttribute('data-active')
        magnets.forEach(el => el.style.removeProperty('translate'))
      })
    }

    // Stacked showcase cards: each card scrolls fully into view, then holds
    // while the next one slides over it.
    const stack = Array.from(root.querySelectorAll<HTMLElement>('.showcase-panel--stack'))
    const wide = matchMedia('(min-width: 761px)')
    const placeStack = () => {
      stack.forEach((panel, i) => {
        if (!wide.matches) { panel.style.removeProperty('top'); return }
        const gap = 92 + i * 14
        panel.style.top = `${Math.min(gap, innerHeight - panel.offsetHeight - 24)}px`
      })
    }
    const resize = new ResizeObserver(placeStack)
    stack.forEach(panel => resize.observe(panel))
    placeStack()
    window.addEventListener('resize', placeStack)
    cleanups.push(() => {
      resize.disconnect()
      window.removeEventListener('resize', placeStack)
      stack.forEach(panel => { panel.style.removeProperty('top'); panel.style.removeProperty('scale'); panel.style.removeProperty('filter') })
    })

    // Clip reveal as each card enters.
    const reveal = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return
      reveal.unobserve(target)
      target.animate?.([{ clipPath: 'inset(10% 6% 10% 6% round 16px)' }, { clipPath: 'inset(0 0 0 0 round 0px)' }], { duration: 1400, easing: ease, fill: 'backwards' })
    }), { threshold: .08 })
    stack.forEach(panel => reveal.observe(panel))
    cleanups.push(() => reveal.disconnect())

    // Scrambled section labels.
    const scramble = (el: HTMLElement) => {
      const final = el.textContent ?? ''
      let frame = 0
      const timer = window.setInterval(() => {
        frame++
        const shown = Math.floor(frame * 1.7)
        el.textContent = final.split('').map((ch, i) => ch === ' ' || i < shown ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('')
        if (shown >= final.length) { window.clearInterval(timer); el.textContent = final }
      }, 30)
      cleanups.push(() => { window.clearInterval(timer); el.textContent = final })
    }
    const labels = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return
      labels.unobserve(target)
      scramble(target as HTMLElement)
    }), { threshold: .8 })
    root.querySelectorAll<HTMLElement>('.web-label').forEach(el => { if (el.children.length === 0) labels.observe(el) })
    cleanups.push(() => labels.disconnect())

    const scrubs = Array.from(root.querySelectorAll<HTMLElement>('[data-scrub]')).map(el => ({ el, words: Array.from(el.querySelectorAll<HTMLElement>('.scrub-word')) }))

    // One animation frame loop for pointer easing and scroll-linked effects.
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (document.hidden) return
      const vh = innerHeight
      if (finePointer && cursor && pointer.seen) {
        pointer.cx += (pointer.x - pointer.cx) * .2
        pointer.cy += (pointer.y - pointer.cy) * .2
        cursor.style.transform = `translate3d(${pointer.cx}px, ${pointer.cy}px, 0)`
        magnets.forEach(el => {
          const r = el.getBoundingClientRect()
          if (r.bottom < 0 || r.top > vh) return
          const dx = pointer.x - (r.left + r.width / 2)
          const dy = pointer.y - (r.top + r.height / 2)
          const near = Math.hypot(dx, dy) < Math.max(r.width, r.height) * .9
          el.style.translate = near ? `${(dx * .22).toFixed(1)}px ${(dy * .3).toFixed(1)}px` : '0 0'
        })
      }
      if (wide.matches) {
        for (let i = 0; i < stack.length - 1; i++) {
          const next = stack[i + 1].getBoundingClientRect().top
          const own = stack[i].getBoundingClientRect()
          const progress = Math.max(0, Math.min(1, (own.bottom - next) / Math.max(1, own.height)))
          stack[i].style.scale = String(1 - progress * .06)
          stack[i].style.filter = progress > 0 ? `brightness(${1 - progress * .3})` : ''
        }
      }
      scrubs.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -50 || r.top > vh + 50) return
        const lit = Math.max(0, Math.min(1, (vh * .8 - r.top) / (r.height + vh * .3))) * words.length
        words.forEach((word, i) => { word.style.opacity = i < lit ? '1' : '.18' })
      })
    }
    tick()
    cleanups.push(() => {
      cancelAnimationFrame(raf)
      scrubs.forEach(({ words }) => words.forEach(word => word.style.removeProperty('opacity')))
    })
    return () => cleanups.forEach(cleanup => cleanup())
  }, [enabled])

  return (
    <div ref={cursorRef} className="premium-cursor" data-state="hidden" aria-hidden="true">
      <span ref={labelRef} />
    </div>
  )
}
