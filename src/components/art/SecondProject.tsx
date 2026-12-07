import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

export function SecondProject({ locale }: { locale: Locale }) {
  const s = getArt(locale).websites.second
  return (
    <section className="art-section art-second" aria-labelledby="second-title">
      <div className="web-container art-second__grid">
        <a className="art-second__media" href="https://www.schreuderstucadoors.nl" target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
          <Image src="/work/schreuder-stucadoors.webp" alt={s.alt} width={1920} height={1200} sizes="(max-width: 960px) 100vw, 760px" />
        </a>
        <div>
          <p className="art-label">{s.label}</p>
          <h2 id="second-title" className="art-display-3">{s.name}</h2>
          <p className="art-label art-label--muted">{s.choice}</p>
          <p className="art-body">{s.copy}</p>
          <a className="art-link" href="https://www.schreuderstucadoors.nl" target="_blank" rel="noopener">{s.link} <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
