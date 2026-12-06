import { ArrowUpRight } from 'lucide-react'
import { getCopy, type Locale } from '@/content/copy'

export function Solutions({ locale }: { locale: Locale }) {
  const { solutions } = getCopy(locale).home
  return (
    <section id="oplossingen" className="web-section v6-solutions" aria-labelledby="solutions-title">
      <span id="mogelijkheden" className="agency-anchor" aria-hidden="true" />
      <div className="web-container">
        <h2 id="solutions-title" className="v6-title" data-reveal>{solutions.title}</h2>
        <ol className="v6-solutions__list" data-motion-stagger>
          {solutions.items.map((item, index) => (
            <li key={item.href}>
              <a href={item.href} className="v6-solution">
                <span className="web-mono v6-solution__nr">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span className="v6-solution__link">{item.link} <ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
