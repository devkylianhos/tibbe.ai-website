import { MotionToggle } from '../components/website/MotionProvider'
import { ParticleField } from '../components/website/ParticleField'
import { SplitText, splitLength } from '../components/website/SplitText'
import '@/styles/particle-logo.css'
import '@/styles/hero-field.css'
import { ArrowDown, Check } from 'lucide-react'
import { ActionLink, SectionLabel } from '../components/website/Primitives'

export function Hero() {
  return (
    <>
      <section id="top" className="web-hero web-hero--cinema agency-hero hero--field" aria-labelledby="hero-title">
        <div className="web-container web-hero__grid">
          <div className="web-hero__copy">
            <SectionLabel>Jouw digitale partner voor het MKB</SectionLabel>
            <h1 id="hero-title">
              <SplitText text="Websites en webshops" />
              <SplitText text="die werken" start={splitLength('Websites en webshops')} />
              <SplitText className="agency-hero__second" text="Ook achter de schermen" start={splitLength('Websites en webshops die werken') + 4} />
            </h1>
            <p className="web-hero__lead">
              We ontwerpen en bouwen je website of webshop. En koppelen aanvragen, bestellingen en klantvragen aan je dagelijkse werk. Met automatisering en AI waar dat echt helpt.
            </p>
            <div className="web-actions">
              <ActionLink>Bespreek je project</ActionLink>
            </div>
            <p className="web-hero__note">Met Kylian. Over jouw plannen en een passende eerste stap.</p>
          </div>
        </div>
        <ParticleField />
        <p className="hero-field__hint" aria-hidden="true">Beweeg door het logo. Klik voor een golf.</p>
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
