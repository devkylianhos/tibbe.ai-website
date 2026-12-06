'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { CALENDLY_URL, getCopy, MAIL_URL, type Locale } from '@/content/copy'
import { trackBookingEvent } from '@/lib/analytics'

/*
  Calendly inline embed (https://calendly.com/help/embed-options-overview).
  - Loads only after the visitor opens it: no third-party requests before that.
  - Brand colours through Calendly's documented URL options; no CSS inside the iframe.
  - Height follows Calendly's calendly.page_height message, so nothing is cut off on mobile.
  - booking_completed only on calendly.event_scheduled from the Calendly origin. A click is not a booking.
  - Without a link: production shows the honest mail route; development shows a configuration notice.
*/

const services = new Set(['automatisering', 'webdevelopment', 'appdevelopment'])
const isCalendly = (origin: string) => origin === 'https://calendly.com' || origin.endsWith('.calendly.com')

export function Planner({ locale }: { locale: Locale }) {
  const t = getCopy(locale)
  const p = t.kennismaken.planner
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [height, setHeight] = useState<number | null>(null)
  const [service, setService] = useState('none')
  const loadedRef = useRef(false)

  useEffect(() => {
    if (state !== 'loading' && state !== 'ready') return
    const onMessage = (event: MessageEvent) => {
      if (!isCalendly(event.origin)) return
      const data = event.data as { event?: string; payload?: { height?: string } }
      if (!data || typeof data.event !== 'string' || !data.event.startsWith('calendly.')) return
      if (data.event === 'calendly.page_height' && data.payload?.height) {
        const value = parseInt(data.payload.height, 10)
        if (Number.isFinite(value) && value > 300) setHeight(value)
      }
      if (data.event === 'calendly.event_type_viewed' && !loadedRef.current) {
        loadedRef.current = true
        setState('ready')
        trackBookingEvent('booking_widget_loaded', { position: 'planner', service })
      }
      if (data.event === 'calendly.event_scheduled') {
        trackBookingEvent('booking_completed', { position: 'planner', service })
      }
    }
    window.addEventListener('message', onMessage)
    const timer = window.setTimeout(() => setState(current => (current === 'loading' ? 'error' : current)), 15000)
    return () => { window.removeEventListener('message', onMessage); window.clearTimeout(timer) }
  }, [state, service])

  if (!CALENDLY_URL) {
    return (
      <div className="v6-planner v6-planner--empty">
        {process.env.NODE_ENV === 'development' && (
          <p className="v6-planner__config" role="note">
            Configuratie ontbreekt: vul CALENDLY_URL in src/content/copy.ts in met de publieke boekingslink.
          </p>
        )}
        <CalendarDays size={22} aria-hidden="true" />
        <p>{p.unavailable}</p>
        <a className="web-action" href={MAIL_URL}>
          <span className="roll-label"><span>{t.ui.mailKylian}</span><span aria-hidden="true">{t.ui.mailKylian}</span></span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    )
  }

  const url = new URL(CALENDLY_URL)
  url.searchParams.set('embed_type', 'Inline')
  url.searchParams.set('embed_domain', typeof window === 'undefined' ? 'tibbe.ai' : window.location.hostname)
  url.searchParams.set('hide_gdpr_banner', '1')
  url.searchParams.set('background_color', 'ffffff')
  url.searchParams.set('text_color', '23211d')
  url.searchParams.set('primary_color', '14657f')
  url.searchParams.set('locale', locale)
  url.searchParams.set('utm_source', 'tibbe.ai')
  url.searchParams.set('utm_medium', 'website')
  url.searchParams.set('utm_content', service)

  return (
    <div className="v6-planner" data-state={state}>
      {state === 'idle' && (
        <div className="v6-planner__gate">
          <CalendarDays size={22} aria-hidden="true" />
          <p>{p.gateCopy}</p>
          <button type="button" className="web-action" onClick={() => {
            // Service context comes from the non-personal ?bron= parameter on the CTA that led here.
            const bron = new URLSearchParams(window.location.search).get('bron') ?? ''
            setService(services.has(bron) ? bron : 'none')
            setState('loading')
          }}>
            {p.gateButton} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <a className="web-text-link" href={CALENDLY_URL} target="_blank" rel="noopener">{p.direct} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      )}
      {(state === 'loading' || state === 'ready') && (
        <>
          {state === 'loading' && <p className="v6-planner__status" role="status">{p.loading}</p>}
          <iframe title={`${p.title} Calendly`} src={url.toString()} style={height ? { height } : undefined}
            onLoad={() => setState(current => (current === 'loading' ? 'ready' : current))} />
        </>
      )}
      {state === 'error' && (
        <div className="v6-planner__gate" role="alert">
          <p>{p.error}</p>
          <a className="web-text-link" href={CALENDLY_URL} target="_blank" rel="noopener">{p.direct} <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="web-text-link" href={MAIL_URL}>{t.ui.mailKylian} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      )}
    </div>
  )
}
