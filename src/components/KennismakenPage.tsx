import { ArrowUpRight, Check } from 'lucide-react'
import { Navigation } from './website/Navigation'
import { WebsiteMotionProvider } from './website/MotionProvider'
import { MotionSurface } from './website/MotionSurface'
import { SmoothScroll } from './website/SmoothScroll'
import { SectionLabel } from './website/Primitives'
import { Planner } from './website/Planner'
import { Footer } from './Footer'
import { CALENDLY_URL, EMAIL, getCopy, MAIL_URL, type Locale } from '@/content/copy'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import '@/styles/roll.css'
import '@/styles/v6.css'

export function KennismakenPage({ locale = 'nl' }: { locale?: Locale }) {
  const t = getCopy(locale)
  const k = t.kennismaken
  return (
    <WebsiteMotionProvider locale={locale}>
      <MotionSurface />
      <SmoothScroll />
      <a className="web-skip" href="#main-content">{t.ui.skip}</a>
      <Navigation locale={locale} page="kennismaken" surface="solid" />
      <main id="main-content" tabIndex={-1} className="v6-book">
        <section className="web-container v6-book__grid" aria-labelledby="book-title">
          <div className="v6-book__intro">
            <SectionLabel>{k.label}</SectionLabel>
            <h1 id="book-title">{k.title}</h1>
            <p className="v6-lead">{k.intro}</p>
            <h2 className="v6-book__sub">{k.agendaTitle}</h2>
            <ul className="v6-checks">
              {k.agenda.map(item => <li key={item}><Check size={16} aria-hidden="true" /> {item}</li>)}
            </ul>
            <div className="v6-book__alt">
              <h2 className="v6-book__sub">{k.alt.title}</h2>
              <p>{k.alt.copy}</p>
              <a className="web-text-link" href={MAIL_URL}>{t.ui.mailKylian} <ArrowUpRight size={16} aria-hidden="true" /></a>
              <p className="web-mono v6-book__mail">{EMAIL}</p>
            </div>
          </div>
          <div className="v6-book__planner">
            {CALENDLY_URL && (
              <>
                <h2 className="v6-book__sub">{k.planner.title}</h2>
                <p>{k.planner.copy}</p>
              </>
            )}
            <Planner locale={locale} />
            {CALENDLY_URL && (
              <>
                <p className="v6-book__fine">{k.planner.privacyBefore}<a href="/privacy">{k.planner.privacyLink}</a>.</p>
                <p className="v6-book__fine"><a href={MAIL_URL}>{k.planner.noTime}</a></p>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </WebsiteMotionProvider>
  )
}
