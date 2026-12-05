import { MotionToggle } from '../components/website/MotionProvider'
import { ParticleLogo } from '../components/website/ParticleLogo'
import '@/styles/particle-logo.css'
import { ArrowDown, Check } from 'lucide-react'
import { ActionLink, SectionLabel } from '../components/website/Primitives'
import { SplitLetters } from '../components/website/SplitLetters'

export function Hero() {
  return (
    <>
      <section id="top" className="web-hero web-hero--cinema agency-hero hero--particle-logo" aria-labelledby="hero-title">
        <div className="web-container web-hero__grid">
          <div className="web-hero__copy">
            <SectionLabel>Jouw digitale partner voor het MKB</SectionLabel>
            <h1 id="hero-title">
              <span className="motion-line"><span><SplitLetters text="Websites en webshops" /></span></span>
              <span className="motion-line"><span><SplitLetters text="die werken" offset={18} /></span></span>
              <span className="agency-hero__second"><SplitLetters text="Ook achter de schermen" offset={27} /></span>
            </h1>
            <p className="web-hero__lead">
              We ontwerpen en bouwen je website of webshop. En koppelen aanvragen, bestellingen en klantvragen aan je dagelijkse werk. Met automatisering en AI waar dat echt helpt.
            </p>
            <div className="web-actions">
              <ActionLink>Bespreek je project</ActionLink>
            </div>
            <p className="web-hero__note">Met Kylian. Over jouw plannen en een passende eerste stap.</p>
          </div>
          <ParticleLogo />
        </div>
        <div className="web-container web-hero__bottom">
          <span>WEBSITES · WEBSHOPS · AUTOMATISERING</span>
          <a href="#mogelijkheden">
            Ontdek wat Tibbe doet <ArrowDown size={14} aria-hidden="true" />
          </a>
          <MotionToggle />
        </div>
      </section>
      <div className="web-principle-strip">
        <div className="web-container">
          <span>Van eerste contact tot opvolging.</span>
          <span>
            <Check aria-hidden="true" size={16} /> Passend bij jouw bedrijf
          </span>
          <span>
            <Check aria-hidden="true" size={16} /> Aangesloten op je software
          </span>
          <span>
            <Check aria-hidden="true" size={16} /> Je team houdt de regie
          </span>
        </div>
      </div>
    </>
  )
}
