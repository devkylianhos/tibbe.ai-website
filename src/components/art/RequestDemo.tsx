'use client'

import { useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { Headline } from './Headline'
import { Mark } from './Mark'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

/*
  One quote request, followed from the source to the planner.
  Local state only: "approve in this example" changes nothing outside the page.
  The process line uses the Paper curve; the active node moves from step 2 to step 3 on approval.
  With reduced motion the same state changes happen instantly (CSS handles the transitions).
*/
export function RequestDemo({ locale }: { locale: Locale }) {
  const a = getArt(locale).automation
  const [approved, setApproved] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const taskRef = useRef<HTMLDivElement>(null)

  const follow = () => {
    const card = cardRef.current
    if (!card) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    card.focus({ preventScroll: true })
  }
  const approve = () => {
    setApproved(true)
    requestAnimationFrame(() => taskRef.current?.focus({ preventScroll: true }))
  }
  const reset = () => {
    setApproved(false)
    requestAnimationFrame(() => cardRef.current?.focus({ preventScroll: true }))
  }
  const step = approved ? 2 : 1

  return (
    <section className="art-hero art-hero--split art-request" data-approved={approved} aria-labelledby="automation-title">
      <div className="web-container art-request__grid">
        <div className="art-request__copy">
          <p className="art-label">{a.label}</p>
          <Headline id="automation-title" lines={a.lines} />
          <p className="art-body">{a.intro[0]}<br />{a.intro[1]}</p>
          <button type="button" className="art-button" onClick={follow}>{a.follow} <ArrowDown size={18} aria-hidden="true" /></button>
        </div>

        <div className="art-request__stack">
          <div ref={cardRef} tabIndex={-1} className="art-workorder" aria-labelledby="workorder-title" role="group">
            <span className="art-workorder__stripe" aria-hidden="true" />
            <div className="art-workorder__head">
              <p className="art-label">{a.card.label}</p>
              <Mark size={36} />
            </div>
            <h2 id="workorder-title" className="art-workorder__title">{a.card.title}</h2>
            <p className="art-workorder__sub">{a.card.subtitle}</p>
            <dl className="art-rows">
              {a.card.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
            </dl>
            <p className="art-workorder__status" aria-live="polite">
              <span className="art-workorder__dot" aria-hidden="true">{approved && <Check size={12} strokeWidth={3} />}</span>
              <span className="sr-only">{approved ? a.card.live.done : a.card.live.waiting}</span>
              <span aria-hidden="true">{approved ? a.card.done : a.card.waiting}</span>
            </p>
          </div>

          <div ref={taskRef} tabIndex={-1} className="art-task" hidden={!approved} aria-labelledby="task-title" role="group">
            <p className="art-label">{a.card.taskLabel}</p>
            <h3 id="task-title">{a.card.taskTitle}</h3>
            <dl className="art-rows">
              {a.card.taskRows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>

          <div className="art-request__actions">
            {!approved
              ? <button type="button" className="art-button art-button--wide" onClick={approve}>{a.card.approve} <ArrowRight size={18} aria-hidden="true" /></button>
              : <button type="button" className="art-button art-button--ghost" onClick={reset}><RotateCcw size={16} aria-hidden="true" /> {a.card.reset}</button>}
          </div>
        </div>
      </div>

      <div className="web-container art-flow" data-step={step}>
        <p className="art-label art-label--muted">{a.processLabel}</p>
        <div className="art-flow__track-wrap" aria-hidden="true">
          <svg className="art-flow__line" viewBox="0 0 1320 82" preserveAspectRatio="none">
            <path className="art-flow__track" d="M12 50H400C439 50 449 18 482 18H738C779 18 785 50 820 50H1308" />
            <path className="art-flow__done" pathLength={100} d="M12 50H400C439 50 449 18 482 18H738C779 18 785 50 820 50H1308" />
          </svg>
          {a.steps.map((label, index) => (
            <span key={label} className={`art-flow__node art-flow__node--${index} ${index === step ? 'is-current' : index < step ? 'is-done' : ''}`} />
          ))}
        </div>
        <ol className="art-flow__steps">
          {a.steps.map((label, index) => (
            <li key={label} className={index === step ? 'is-current' : index < step ? 'is-done' : ''} aria-current={index === step ? 'step' : undefined}>
              <span className="art-flow__node art-flow__node--mobile" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
