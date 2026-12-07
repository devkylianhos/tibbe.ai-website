import { Navigation } from '../website/Navigation'
import { WebsiteMotionProvider } from '../website/MotionProvider'
import { MotionSurface } from '../website/MotionSurface'
import { SmoothScroll } from '../website/SmoothScroll'
import { Footer } from '../Footer'
import { getCopy, type Locale, type PageKey } from '@/content/copy'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import '@/styles/roll.css'
import '@/styles/v6.css'
import '@/styles/art.css'

/** Page frame for the art-directed pages: provider, navigation in the page tone, footer. */
export function ArtShell({ locale, page, tone = 'paper', children }:
  { locale: Locale; page: PageKey; tone?: 'paper' | 'ink'; children: React.ReactNode }) {
  const t = getCopy(locale)
  return (
    <WebsiteMotionProvider locale={locale}>
      <MotionSurface />
      <SmoothScroll />
      <a className="web-skip" href="#main-content">{t.ui.skip}</a>
      <Navigation locale={locale} page={page} tone={tone} />
      <main id="main-content" tabIndex={-1} className={`art-page art-page--${tone}`}>{children}</main>
      <Footer locale={locale} />
    </WebsiteMotionProvider>
  )
}
