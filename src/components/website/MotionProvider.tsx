'use client'

import { createContext, useContext, useState, useSyncExternalStore } from 'react'
import { Pause, Play } from 'lucide-react'
import { getCopy, type Locale } from '@/content/copy'

type MotionState = { enabled: boolean; reduced: boolean; paused: boolean; toggle: () => void; locale: Locale }
const MotionContext = createContext<MotionState>({ enabled: false, reduced: true, paused: false, toggle: () => {}, locale: 'nl' })
const query = '(prefers-reduced-motion: reduce)'
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

export function WebsiteMotionProvider({ children, locale = 'nl' }: { children: React.ReactNode; locale?: Locale }) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true)
  const [paused, setPaused] = useState(false)
  const enabled = !reduced && !paused
  return <MotionContext.Provider value={{ enabled, reduced, paused, toggle: () => setPaused(value => !value), locale }}>
    <div className="tibbe-web" data-motion={enabled ? 'running' : 'paused'}>{children}</div>
  </MotionContext.Provider>
}

export const useWebsiteMotion = () => useContext(MotionContext)
export const useLocale = () => useContext(MotionContext).locale

export function MotionToggle() {
  const { enabled, reduced, paused, toggle, locale } = useWebsiteMotion()
  const { ui } = getCopy(locale)
  return <button className="web-motion-toggle" type="button" onClick={toggle} disabled={reduced}
    aria-pressed={paused || reduced} aria-label={reduced ? ui.motionReducedLabel : enabled ? ui.motionPause : ui.motionResume}>
    {enabled ? <Pause aria-hidden="true" size={12} /> : <Play aria-hidden="true" size={12} />}
    <span>{reduced ? ui.motionReduced : enabled ? ui.motionPause : ui.motionResume}</span>
  </button>
}
