import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

export function FeaturedWork({ locale }: { locale: Locale }) {
  const f = getArt(locale).home.featured
  return (
    <section id="werk" className="art-featured" aria-labelledby="featured-title">
      <div className="web-container art-featured__grid">
        <div className="art-featured__copy">
          <p className="art-label art-label--light">{f.label}</p>
          <h2 id="featured-title" className="art-display-2">{f.title[0]}<br />{f.title[1]}</h2>
          <p className="art-body art-body--light">{f.copy[0]}<br />{f.copy[1]}</p>
          <a className="art-link art-link--light" href="https://www.schreuderstucadoors.nl" target="_blank" rel="noopener">
            {f.link} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <a className="art-featured__media" href="https://www.schreuderstucadoors.nl" target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          <Image src="/work/schreuder-stucadoors.webp" alt={f.alt} width={1920} height={1200} priority sizes="(max-width: 960px) 100vw, 772px" />
        </a>
      </div>
    </section>
  )
}
