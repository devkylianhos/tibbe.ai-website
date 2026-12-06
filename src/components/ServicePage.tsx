import { ArrowUpRight } from 'lucide-react'
import { Navigation } from './website/Navigation'
import { WebsiteMotionProvider, MotionToggle } from './website/MotionProvider'
import { ParticleVisual } from './website/ParticleVisual'
import { MotionSurface } from './website/MotionSurface'
import { SmoothScroll } from './website/SmoothScroll'
import { ProcessLine } from './website/ProcessLine'
import { FaqList } from './website/FaqList'
import { Closing } from './website/Closing'
import { Footer } from './Footer'
import { ActionLink, SectionLabel } from './website/Primitives'
import { getCopy, routes, type Locale, type ServiceSlug } from '@/content/copy'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import '@/styles/roll.css'
import '@/styles/v6.css'

export function ServicePage({ slug, locale = 'nl' }: { slug: ServiceSlug; locale?: Locale }) {
  const t = getCopy(locale)
  const c = t.services[slug]
  const booking = `${routes.kennismaken[locale]}?bron=${slug}`
  const others = t.solutions.filter(item => item.href !== routes[slug][locale])
  return (
    <WebsiteMotionProvider locale={locale}>
      <MotionSurface />
      <SmoothScroll />
      <a className="web-skip" href="#main-content">{t.ui.skip}</a>
      <Navigation locale={locale} page={slug} />
      <main id="main-content" tabIndex={-1}>
        <section className="web-hero web-hero--cinema service-page-hero v6-service-hero" aria-labelledby="service-title">
          <ParticleVisual />
          <div className="web-container web-hero__grid">
            <div className="web-hero__copy">
              <SectionLabel>{c.hero.label}</SectionLabel>
              <h1 id="service-title">{c.hero.title}</h1>
              <p className="web-hero__lead">{c.hero.intro}</p>
              <div className="web-actions"><ActionLink href={booking}>{t.ui.cta}</ActionLink></div>
              <p className="web-hero__note">{c.hero.helper}</p>
            </div>
          </div>
          <div className="web-container web-hero__bottom">
            <span>{c.hero.label}</span>
            <MotionToggle />
          </div>
        </section>

        <section id="herkenning" className="web-section v6-recognition" aria-labelledby="recognition-title">
          <div className="web-container v6-split" data-reveal>
            <h2 id="recognition-title" className="v6-title">{c.recognition.title}</h2>
            <div>
              <p className="v6-lead">{c.recognition.copy}</p>
              {c.recognition.points && (
                <ul className="v6-points">
                  {c.recognition.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className="web-section v6-build" aria-labelledby="build-title">
          <div className="web-container">
            <SectionLabel>{t.sectionTitles.build}</SectionLabel>
            <h2 id="build-title" className="v6-title" data-reveal>{c.build.title}</h2>
            <ol className="v6-cards" data-motion-stagger>
              {c.build.items.map((item, index) => (
                <li key={item.title} className="v6-card">
                  <span className="web-mono">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="web-section v6-example" aria-labelledby="example-title">
          <div className="web-container">
            <div className="v6-split" data-reveal>
              <div>
                <SectionLabel>{c.example.label}</SectionLabel>
                <h2 id="example-title" className="v6-title">{c.example.title}</h2>
              </div>
              <div>
                <p className="v6-lead">{c.example.copy}</p>
                {c.example.link && (
                  <a className="web-text-link" href={c.example.link.href} target="_blank" rel="noopener">
                    {c.example.link.label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            {c.example.flow && <div data-reveal><ProcessLine steps={c.example.flow} label={c.example.label} /></div>}
            {c.example.caption && <p className="v6-caption" data-reveal>{c.example.caption}</p>}
          </div>
        </section>

        {c.extra && (
          <section className="web-section v6-extra" aria-labelledby="extra-title">
            <div className="web-container v6-split" data-reveal>
              <h2 id="extra-title" className="v6-title">{c.extra.title}</h2>
              <div>
                <p className="v6-lead">{c.extra.copy}</p>
                {c.extra.points && (
                  <dl className="v6-defs">
                    {c.extra.points.map(point => (
                      <div key={point.title}><dt>{point.title}</dt><dd>{point.copy}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </section>
        )}

        {c.steps && (
          <section className="web-section v6-service-steps" aria-labelledby="steps-title">
            <div className="web-container">
              <SectionLabel>{t.sectionTitles.steps}</SectionLabel>
              <h2 id="steps-title" className="v6-title" data-reveal>{c.steps.title}</h2>
              <ol className="v6-steps v6-steps--row" data-motion-stagger>
                {c.steps.items.map((step, index) => (
                  <li key={step.title}>
                    <span className="web-mono">{t.ui.stepWord} {index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <FaqList id="vragen" title={t.ui.faqTitle} items={c.faq} />

        <nav className="web-section v6-related" aria-label={t.ui.solutions}>
          <div className="web-container v6-related__inner">
            <p className="web-mono">{t.ui.solutions}</p>
            {others.map(item => (
              <a key={item.href} href={item.href}>{item.label} <ArrowUpRight size={18} aria-hidden="true" /></a>
            ))}
          </div>
        </nav>

        <Closing locale={locale} title={c.closing.title} copy={c.closing.copy} service={slug} />
      </main>
      <Footer locale={locale} />
    </WebsiteMotionProvider>
  )
}
