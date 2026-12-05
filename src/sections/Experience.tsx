import { ServiceShowcase } from '../components/ServiceShowcase'

export function Experience() {
  return <section id="ervaring" className="web-section agency-example"><span id="praktijk" className="agency-anchor" aria-hidden="true" /><div className="web-container">
    <div className="web-section-intro"><h2>Zo kan het<br />eruitzien</h2><p>Een webshop voor je klanten. Automatisering voor het terugkerende werk. Een dashboard voor je team. Probeer het zelf.</p></div>
    <ServiceShowcase stacked />
  </div></section>
}
