'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { CALENDLY_URL, getCopy, MAIL_URL, type Locale } from '@/content/copy'

/*
  Calendly loads only after the visitor opens it: no third-party requests or cookies before that.
  Without a Calendly link the planner explains that online booking isn't open yet and offers email.
*/
export function Planner({ locale }: { locale: Locale }) {
  const p = getCopy(locale).kennismaken.planner
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')

  useEffect(() => {
    if (state !== 'loading') return
    const timer = window.setTimeout(() => setState(current => (current === 'loading' ? 'error' : current)), 12000)
    return () => window.clearTimeout(timer)
  }, [state])

  if (!CALENDLY_URL) {
    return (
      <div className="v6-planner v6-planner--empty">
        <CalendarDays size={22} aria-hidden="true" />
        <p>{p.unavailable}</p>
        <a className="web-action" href={MAIL_URL}>
          <span className="roll-label"><span>{getCopy(locale).ui.mailKylian}</span><span aria-hidden="true">{getCopy(locale).ui.mailKylian}</span></span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    )
  }

  const embed = `${CALENDLY_URL}${CALENDLY_URL.includes('?') ? '&' : '?'}hide_gdpr_banner=1&locale=${locale}`

  return (
    <div className="v6-planner" data-state={state}>
      {state === 'idle' && (
        <div className="v6-planner__gate">
          <CalendarDays size={22} aria-hidden="true" />
          <p>{p.gateCopy}</p>
          <button type="button" className="web-action" onClick={() => setState('loading')}>
            {p.gateButton} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <a className="web-text-link" href={CALENDLY_URL} target="_blank" rel="noopener">{p.direct} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      )}
      {(state === 'loading' || state === 'ready') && (
        <>
          {state === 'loading' && <p className="v6-planner__status" role="status">{p.loading}</p>}
          <iframe title={p.title} src={embed} onLoad={() => setState('ready')} loading="lazy" />
        </>
      )}
      {state === 'error' && (
        <div className="v6-planner__gate" role="alert">
          <p>{p.error}</p>
          <a className="web-text-link" href={CALENDLY_URL} target="_blank" rel="noopener">{p.direct} <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="web-text-link" href={MAIL_URL}>{getCopy(locale).ui.mailKylian} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      )}
    </div>
  )
}
