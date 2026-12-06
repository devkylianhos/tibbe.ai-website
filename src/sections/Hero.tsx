import { MotionToggle } from '../components/website/MotionProvider'
import { ParticleField } from '../components/website/ParticleField'
import { SplitText, splitLength } from '../components/website/SplitText'
import '@/styles/particle-logo.css'
import '@/styles/hero-field.css'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ActionLink, SectionLabel } from '../components/website/Primitives'
import { getCopy, routes, type Locale } from '@/content/copy'

export function Hero({ locale }: { locale: Locale }) {
  const { home: { hero }, ui } = getCopy(locale)
  return (
    <section id="top" className="web-hero web-hero--cinema agency-hero hero--field" aria-labelledby="hero-title">
      <div className="web-container web-hero__grid">
        <div className="web-hero__copy">
          <SectionLabel>{hero.label}</SectionLabel>
          <h1 id="hero-title">
            <SplitText text={hero.lines[0]} />
            <SplitText text={hero.lines[1]} start={splitLength(hero.lines[0])} />
          </h1>
          <p className="web-hero__lead">{hero.intro}</p>
          <div className="web-actions">
            <ActionLink href={routes.kennismaken[locale]}>{ui.cta}</ActionLink>
            <a className="web-text-link hero-text-link" href={hero.link.href}>
              {hero.link.label} <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <p className="web-hero__note">{hero.helper}</p>
        </div>
      </div>
      <ParticleField />
      <div className="web-container web-hero__bottom">
        <span>{hero.label}</span>
        <a href="#werk">{ui.seeWork} <ArrowDown size={14} aria-hidden="true" /></a>
        <MotionToggle />
      </div>
    </section>
  )
}
