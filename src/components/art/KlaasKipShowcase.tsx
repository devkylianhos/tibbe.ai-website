'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, X } from 'lucide-react'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

function MobileCrop({ locale, className = '' }: { locale: Locale; className?: string }) {
  const m = getArt(locale).websites.project.mobile
  return (
    <div className={`art-kk-mobile ${className}`} aria-hidden="true">
      <div className="art-kk-mobile__top"><span>{m.name}</span><span>≡</span></div>
      <p className="art-kk-mobile__title">{m.lines[0]}<br />{m.lines[1]}</p>
      <span className="art-kk-mobile__rule" />
      <p className="art-kk-mobile__foot">{m.foot[0]}<br />{m.foot[1]}</p>
    </div>
  )
}

/*
  Klaas Kip as a design concept. Large photograph with the mobile crop on top.
  "Bekijk het ontwerp" opens a native <dialog> with explicit desktop/mobile switches.
  The detail view only renders when opened, so it costs nothing on first paint.
*/
export function KlaasKipShowcase({ locale }: { locale: Locale }) {
  const w = getArt(locale).websites
  const p = w.project
  const d = w.detail
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop')

  useEffect(() => {
    if (window.location.hash !== '#ontwerp') return
    const frame = requestAnimationFrame(() => setOpen(true))
    return () => cancelAnimationFrame(frame)
  }, [])
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <section id="ontwerp" className="art-websites" aria-labelledby="websites-title">
      <div className="web-container">
        <p className="art-label">{w.label}</p>
        <h1 id="websites-title" className="art-headline art-headline--single">{w.title}</h1>
        <hr className="art-rule" />
        <div className="art-kk">
          <div className="art-kk__copy">
            <p className="art-label art-label--muted">{p.label}</p>
            <h2 className="art-display-3">{p.name}</h2>
            <p className="art-body">{p.copy.map((line, i) => <span key={line}>{line}{i < p.copy.length - 1 && <br />}</span>)}</p>
            <button type="button" className="art-button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
              {p.open} <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
          <figure className="art-kk__figure">
            <div className="art-kk__photo">
              <Image src="/work/klaas-kip-foto.webp" alt={p.alt} fill priority sizes="(max-width: 960px) 100vw, 894px" style={{ objectPosition: '50% 49%' }} />
              <MobileCrop locale={locale} className="art-kk-mobile--tilt" />
            </div>
            <figcaption><span className="art-label art-label--muted">{p.caption}</span><span>{p.concept}</span></figcaption>
          </figure>
        </div>
      </div>

      <dialog ref={dialogRef} className="art-dialog" aria-labelledby="kk-detail-title" onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === dialogRef.current) setOpen(false) }}>
        {open && (
          <div className="art-dialog__inner">
            <div className="art-dialog__head">
              <h2 id="kk-detail-title" className="art-label">{d.title}</h2>
              <div className="art-switch" role="group" aria-label={`${d.views.desktop} / ${d.views.mobile}`}>
                {(['desktop', 'mobile'] as const).map(key => (
                  <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>{d.views[key]}</button>
                ))}
              </div>
              <button type="button" className="art-dialog__close" onClick={() => setOpen(false)} aria-label={d.close}><X size={20} aria-hidden="true" /></button>
            </div>
            <div className="art-dialog__stage" data-view={view}>
              {view === 'desktop' ? (
                <figure className="art-crop art-crop--desktop">
                  <div className="art-crop__frame"><Image src="/work/klaas-kip.webp" alt={d.desktopAlt} width={1920} height={1200} sizes="(max-width: 960px) 92vw, 1000px" /></div>
                  <figcaption>{d.desktopNote}</figcaption>
                </figure>
              ) : (
                <figure className="art-crop art-crop--mobile">
                  <div className="art-crop__phone">
                    <Image src="/work/klaas-kip-foto.webp" alt="" fill sizes="320px" style={{ objectPosition: '50% 40%' }} />
                    <MobileCrop locale={locale} />
                  </div>
                  <figcaption>{d.mobileNote}</figcaption>
                </figure>
              )}
            </div>
            <p className="art-dialog__foot"><span>{p.concept}</span></p>
          </div>
        )}
      </dialog>
    </section>
  )
}
