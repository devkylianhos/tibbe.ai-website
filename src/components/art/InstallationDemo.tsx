'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Headline } from './Headline'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

/* Hotspots on the Paper floor plan (viewBox 0 0 710 310). Verdeelkast A sits where the design marks it. */
const spots: Record<string, { x: number; y: number }> = {
  'verdeelkast-a': { x: 356, y: 83 },
  warmtepomp: { x: 591, y: 211 },
  meterkast: { x: 130, y: 77 },
}

/*
  Installatiedossier concept with sample data.
  Select an installation on the plan or in the text list (touch and keyboard), see its file,
  open the sample report and go back. Narrow screens read top to bottom: object, file, report.
*/
export function InstallationDemo({ locale }: { locale: Locale }) {
  const a = getArt(locale).apps
  const [selected, setSelected] = useState(a.objects[0].id)
  const [report, setReport] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const object = a.objects.find(item => item.id === selected) ?? a.objects[0]

  const choose = (id: string) => {
    setSelected(id)
    setReport(false)
  }
  const focusPanel = () => requestAnimationFrame(() => panelRef.current?.focus({ preventScroll: false }))

  return (
    <section className="art-hero art-apps" aria-labelledby="apps-title">
      <div className="web-container">
        <div className="art-apps__head">
          <div>
            <p className="art-label art-label--light">{a.label}</p>
            <Headline id="apps-title" lines={a.lines} />
          </div>
          <p className="art-body art-body--light">{a.intro}</p>
        </div>

        <div className="art-app" role="group" aria-label={`${a.app}, ${a.demo}`}>
          <div className="art-app__bar"><strong>{a.app}</strong><span className="art-label art-label--muted">{a.demo}</span></div>
          <div className="art-app__body">
            <div className="art-app__plan">
              <p className="art-label art-label--onblue">{a.floor}</p>
              <svg viewBox="0 0 710 310" className="art-plan" role="img" aria-label={a.floor}>
                <path d="M75 41H647V281H489V224H75Z M187 41V108 M187 141V224 M295 41V117H412 M446 117H647 M489 117V177 M489 207V224 M75 156H139 M171 156H187 M295 156H339 M369 156H455V224 M240 224V156H264" fill="none" stroke="#F2EFE9" strokeWidth="4" />
                <path d="M187 108h31a31 31 0 0 1-31 31M414 117V86a31 31 0 0 1 31 31M490 176h30a30 30 0 0 1-30 30M140 156v30a30 30 0 0 0 30-30" fill="none" stroke="#F2EFE9" />
                <path d="M94 55h73v20H94z M94 80h73v20H94z M561 176h60v70h-60z M564 206h54 M516 55h106v18H516z M208 55h30v27h-30z M248 55h30v27h-30z" fill="none" stroke="#91B9C4" />
                <path d="M88 34h135m13 0h119m14 0h126m13 0h127 M654 49v95m0 14v108" fill="none" stroke="#91B9C4" />
                {a.objects.map(item => {
                  const spot = spots[item.id]
                  const active = item.id === selected
                  return (
                    <g key={item.id} className={`art-plan__spot ${active ? 'is-active' : ''}`} onClick={() => choose(item.id)} aria-hidden="true">
                      <circle cx={spot.x} cy={spot.y} r="26" className="art-plan__halo" />
                      <circle cx={spot.x} cy={spot.y} r="20" className="art-plan__ring" />
                      <circle cx={spot.x} cy={spot.y} r="8" className="art-plan__core" />
                    </g>
                  )
                })}
              </svg>
              <div className="art-app__objects">
                <p className="art-label art-label--onblue">{a.listLabel}</p>
                <ul>
                  {a.objects.map(item => (
                    <li key={item.id}>
                      <button type="button" aria-pressed={item.id === selected} onClick={() => { choose(item.id); focusPanel() }}>
                        {item.id === selected && <Check size={14} aria-hidden="true" />} {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div ref={panelRef} tabIndex={-1} className="art-app__panel" aria-live="polite">
              {!report ? (
                <div className="art-app__file">
                  <p className="art-label">{a.selectedLabel}</p>
                  <h2 className="art-app__name">{object.name}</h2>
                  <p className="art-app__room">{object.room} · {object.floor}</p>
                  <hr />
                  <p className="art-app__report-label">{a.lastReport}</p>
                  <p className="art-app__report-meta">{object.report.type} · {object.report.result}</p>
                  <button type="button" className="art-button" onClick={() => { setReport(true); focusPanel() }}>
                    {a.open} <ArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="art-app__report">
                  <button type="button" className="art-back" onClick={() => { setReport(false); focusPanel() }}>
                    <ArrowLeft size={16} aria-hidden="true" /> {a.back}
                  </button>
                  <p className="art-label">{a.reportLabel}</p>
                  <h2 className="art-app__name">{object.report.type}</h2>
                  <dl className="art-rows art-rows--light">
                    <div><dt>{a.selectedFoot}</dt><dd>{object.name}</dd></div>
                    <div><dt>{locale === 'nl' ? 'Datum' : 'Date'}</dt><dd>{object.report.date}</dd></div>
                    <div><dt>{locale === 'nl' ? 'Uitkomst' : 'Outcome'}</dt><dd>{object.report.result}</dd></div>
                  </dl>
                  <ul className="art-app__findings">
                    {object.report.findings.map(f => <li key={f}><Check size={14} aria-hidden="true" /> {f}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="art-caption-row">
          <span className="art-label art-label--light">{a.caption[0]}</span>
          <span>{a.caption[1]}</span>
        </div>
      </div>
    </section>
  )
}
