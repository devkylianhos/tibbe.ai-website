import { ArrowDown } from 'lucide-react'
import { Headline } from '@/components/art/Headline'
import { Mark } from '@/components/art/Mark'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

export function HomeHero({ locale }: { locale: Locale }) {
  const h = getArt(locale).home
  return (
    <section id="top" className="art-hero art-hero--home" aria-labelledby="home-title">
      <div className="web-container">
        <p className="art-label">{h.label}</p>
        <div className="art-hero__brand">
          <Headline id="home-title" lines={h.lines} />
          <div className="art-hero__mark"><Mark size={165} /></div>
        </div>
        <div className="art-hero__intro">
          <p className="art-body">{h.intro[0]}<br />{h.intro[1]}</p>
          <a className="art-button" href="#werk">{h.cta} <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
