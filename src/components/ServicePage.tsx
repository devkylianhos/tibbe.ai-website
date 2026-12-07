import { ArrowUpRight } from 'lucide-react'
import { ArtShell } from './art/ArtShell'
import { RequestDemo } from './art/RequestDemo'
import { ExceptionExample } from './art/ExceptionExample'
import { KlaasKipShowcase } from './art/KlaasKipShowcase'
import { SecondProject } from './art/SecondProject'
import { InstallationDemo } from './art/InstallationDemo'
import { Perspectives } from './art/Perspectives'
import { FaqList } from './website/FaqList'
import { Closing } from './website/Closing'
import { getArt } from '@/content/art'
import { getCopy, routes, type Locale, type ServiceSlug } from '@/content/copy'

/*
  Each service opens with its own work and continues differently:
  automation → an exception to the process, websites → a second project with another design choice,
  apps → the same installation from staff and client. The FAQ only keeps questions the work leaves open.
*/
export function ServicePage({ slug, locale = 'nl' }: { slug: ServiceSlug; locale?: Locale }) {
  const t = getCopy(locale)
  const art = getArt(locale)
  const c = t.services[slug]
  const others = t.solutions.filter(item => item.href !== routes[slug][locale])
  const keep = slug === 'automatisering' ? art.automation.faqKeep : slug === 'webdevelopment' ? art.websites.faqKeep : art.apps.faqKeep
  const faq = keep.map(index => c.faq[index]).filter(Boolean)
  const tone = slug === 'appdevelopment' ? 'ink' : 'paper'

  return (
    <ArtShell locale={locale} page={slug} tone={tone}>
      {slug === 'automatisering' && <><RequestDemo locale={locale} /><ExceptionExample locale={locale} /></>}
      {slug === 'webdevelopment' && <><KlaasKipShowcase locale={locale} /><SecondProject locale={locale} /></>}
      {slug === 'appdevelopment' && <><InstallationDemo locale={locale} /><Perspectives locale={locale} /></>}

      <section className="art-section art-build" aria-labelledby="build-title">
        <div className="web-container">
          <p className="art-label">{t.sectionTitles.build}</p>
          <h2 id="build-title" className="art-display-3">{c.build.title}</h2>
          <ol className="art-build__list">
            {c.build.items.map((item, index) => (
              <li key={item.title}>
                <span className="art-label art-label--muted">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList id="vragen" title={t.ui.faqTitle} items={faq} />

      <nav className="art-related" aria-label={t.ui.solutions}>
        <div className="web-container art-related__inner">
          <p className="art-label art-label--muted">{t.ui.solutions}</p>
          {others.map(item => <a key={item.href} href={item.href}>{item.label} <ArrowUpRight size={18} aria-hidden="true" /></a>)}
        </div>
      </nav>

      <Closing locale={locale} title={c.closing.title} copy={c.closing.copy} service={slug} />
    </ArtShell>
  )
}
