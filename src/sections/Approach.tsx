import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getCopy, routes, type Locale } from '@/content/copy'
import { SectionLabel } from '../components/website/Primitives'

export function Approach({ locale }: { locale: Locale }) {
  const { home: { approach }, ui } = getCopy(locale)
  return (
    <section id="aanpak" className="web-section v6-approach" aria-labelledby="approach-title">
      <span id="werkwijze" className="agency-anchor" aria-hidden="true" />
      <span id="oprichter" className="agency-anchor" aria-hidden="true" />
      <div className="web-container v6-approach__grid">
        <figure className="v6-approach__portrait" data-reveal>
          <Image src="/kylian-founder.jpg" alt={ui.portrait} width={1633} height={2449} sizes="(max-width: 960px) 80vw, 420px" />
          <figcaption><strong>Kylian</strong><span>{ui.founderRole}</span></figcaption>
        </figure>
        <div>
          <div data-reveal>
            <SectionLabel>{approach.label}</SectionLabel>
            <h2 id="approach-title" className="v6-title">{approach.title}</h2>
            <p className="v6-lead">{approach.intro}</p>
          </div>
          <ol className="v6-steps" data-motion-stagger>
            {approach.steps.map((step, index) => (
              <li key={step.title}>
                <span className="web-mono">{ui.stepWord} {index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <a className="web-text-link" href={routes.kennismaken[locale]} data-reveal>
            {ui.cta} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
