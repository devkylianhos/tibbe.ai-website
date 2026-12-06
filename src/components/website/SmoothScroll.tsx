'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { useWebsiteMotion } from './MotionProvider'

declare global { interface Window { __tibbeLenis?: Lenis } }

/** Lenis smooth scrolling. Only runs while animations are on; native scroll otherwise. */
export function SmoothScroll() {
  const { enabled } = useWebsiteMotion()
  useEffect(() => {
    if (!enabled || window.matchMedia('(pointer: coarse)').matches) return
    const lenis = new Lenis({ lerp: .09, wheelMultiplier: 1, anchors: { offset: -72 }, autoRaf: true })
    window.__tibbeLenis = lenis
    document.documentElement.classList.add('lenis-on')
    return () => {
      lenis.destroy()
      delete window.__tibbeLenis
      document.documentElement.classList.remove('lenis-on')
    }
  }, [enabled])
  return null
}
