'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { work, type WorkItem } from '../content/work'
import { useWebsiteMotion } from '../components/website/MotionProvider'
import { getCopy, type Locale } from '@/content/copy'
import { SectionLabel } from '../components/website/Primitives'

/*
  Projects on the faces of a rotating prism (CSS 3D: perspective + preserve-3d, no WebGL).
  The section is tall and its stage is sticky; scroll progress drives a target index and a
  requestAnimationFrame loop eases the real rotation toward it. Each face dwells before the next turn.
  Small screens, coarse pointers and paused motion get a plain stacked list.
*/

const count = work.length
const stepDeg = 360 / count

// Hold on each project, then turn: 0..1 fraction -> plateau-shaped ease.
const dwell = (fraction: number) => {
  const t = Math.min(1, Math.max(0, (fraction - .3) / .4))
  return t * t * t * (t * (t * 6 - 15) + 10)
}

function Face({ item, index, active, locale }: { item: WorkItem; index: number; active: boolean; locale: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active) void video.play().catch(() => {})
    else video.pause()
  }, [active])
  const host = item.url ? item.url.replace(/^https?:\/\//, '') : `${item.slug}.nl`
  return (
    <div className="work-face__inner" style={{ '--accent': item.accent } as CSSProperties}>
      <div className="work-face__bar">
        <span /><span /><span />
        <em>{host}</em>
      </div>
      <div className="work-face__media">
        {item.video ? (
          <video ref={videoRef} src={item.video} poster={item.image} muted loop playsInline preload="none" />
        ) : item.image ? (
          <Image src={item.image} alt="" fill sizes="(max-width: 760px) 92vw, 62vw" />
        ) : (
          <div className="work-face__placeholder">
            <span className="web-mono">{String(index + 1).padStart(2, '0')} / {item.type[locale]}</span>
            <strong>{item.name}</strong>
          </div>
        )}
      </div>
    </div>
  )
}

export function WorkRotor() {
  const { enabled, locale } = useWebsiteMotion()
  const t = getCopy(locale).work
  const trackRef = useRef<HTMLDivElement>(null)
  const rotorRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [mode, setMode] = useState<'rotor' | 'list'>('list')

  useEffect(() => {
    const media = window.matchMedia('(min-width: 900px) and (pointer: fine)')
    const update = () => setMode(enabled && media.matches ? 'rotor' : 'list')
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [enabled])

  useEffect(() => {
    if (mode !== 'rotor') return
    const track = trackRef.current
    const rotor = rotorRef.current
    if (!track || !rotor) return
    let current = 0
    let target = 0
    let frame = 0
    let lastActive = -1
    let visible = false

    const measure = () => {
      const face = rotor.querySelector<HTMLElement>('.work-face')
      if (!face) return
      const radius = face.offsetHeight / 2 / Math.tan(Math.PI / count)
      rotor.style.setProperty('--radius', `${radius}px`)
    }
    const read = () => {
      const rect = track.getBoundingClientRect()
      const range = rect.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, range)))
      const raw = p * (count - 1)
      const base = Math.min(count - 2, Math.floor(raw))
      target = base + dwell(raw - base)
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
    }
    const tick = () => {
      frame = 0
      current += (target - current) * .085
      if (Math.abs(target - current) < .0005) current = target
      rotor.style.transform = `translateZ(calc(var(--radius) * -1)) rotateX(${current * stepDeg}deg)`
      const next = Math.round(current)
      if (next !== lastActive) { lastActive = next; setActive(next) }
      rotor.querySelectorAll<HTMLElement>('.work-face').forEach((face, i) => {
        const distance = Math.min(1, Math.abs(current - i))
        face.style.setProperty('--dim', String(distance))
      })
      if (visible && current !== target) frame = requestAnimationFrame(tick)
    }
    const kick = () => { read(); if (!frame) frame = requestAnimationFrame(tick) }
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) kick() })
    io.observe(track)
    const ro = new ResizeObserver(() => { measure(); kick() })
    ro.observe(rotor)
    window.addEventListener('scroll', kick, { passive: true })
    measure()
    kick()
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', kick)
      rotor.style.removeProperty('transform')
    }
  }, [mode])

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track || mode !== 'rotor') return
    const top = track.getBoundingClientRect().top + window.scrollY
    const range = track.offsetHeight - window.innerHeight
    const y = top + (index / (count - 1)) * range
    if (window.__tibbeLenis) window.__tibbeLenis.scrollTo(y, { duration: 1.2 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const item = work[active] ?? work[0]

  return (
    <section id="werk" className="work-rotor" data-mode={mode} aria-labelledby="work-title" style={{ '--count': count } as CSSProperties}>
      <div ref={trackRef} className="work-rotor__track">
        <div className="work-rotor__sticky">
          <div className="web-container work-rotor__layout">
            <div className="work-rotor__info">
              <SectionLabel>{t.label}</SectionLabel>
              <h2 id="work-title">{t.title[0]}<br />{t.title[1]}</h2>
              <ol className="work-rotor__index">
                {work.map((entry, i) => (
                  <li key={entry.slug}>
                    <button type="button" onClick={() => goTo(i)} aria-current={mode === 'rotor' && i === active ? 'true' : undefined}>
                      <span className="web-mono">{String(i + 1).padStart(2, '0')}</span>
                      <span>{entry.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="work-rotor__caption" aria-live="polite">
                <p className="web-mono">{item.type[locale]}</p>
                <p>{item.line[locale]}</p>
                {item.url && <a className="web-text-link" href={item.url} target="_blank" rel="noopener">{t.visit} <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </div>
              <div className="work-rotor__meter" aria-hidden="true">
                <span className="web-mono">{String(active + 1).padStart(2, '0')}</span>
                <span className="work-rotor__bar"><span ref={progressRef} /></span>
                <span className="web-mono">{String(count).padStart(2, '0')}</span>
              </div>
            </div>
            <div className="work-rotor__stage">
              <div ref={rotorRef} className="work-rotor__rotor">
                {work.map((entry, i) => (
                  <article key={entry.slug} className="work-face" style={{ '--i': i, '--step': `${stepDeg}deg` } as CSSProperties}
                    aria-label={`${entry.name}, ${entry.type[locale]}`}>
                    <Face item={entry} index={i} locale={locale} active={mode === 'list' || i === active} />
                    <div className="work-face__caption">
                      <strong>{entry.name}</strong>
                      <span>{entry.type[locale]}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
