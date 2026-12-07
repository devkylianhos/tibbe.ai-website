import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getArt } from '@/content/art'
import { routes, type Locale } from '@/content/copy'

const items = [
  { slug: 'klaas-kip', name: 'Klaas Kip', image: '/work/klaas-kip.webp', href: (l: Locale) => `${routes.webdevelopment[l]}#ontwerp`, external: false },
  { slug: 'installatiedossier', name: 'Installatiedossier', image: '/work/installatiedossier.webp', href: (l: Locale) => routes.appdevelopment[l], external: false },
  { slug: 'pora-en-co', name: 'Pora en Co', href: () => 'https://poraenco.nl', external: true },
  { slug: 'masterpullz', name: 'Masterpullz', href: () => 'https://masterpullz.com', external: true },
]

/** The rest of the portfolio. Images only where the real, publishable product is visible. */
export function MoreWork({ locale }: { locale: Locale }) {
  const m = getArt(locale).home.more
  return (
    <section className="art-more" aria-labelledby="more-title">
      <div className="web-container">
        <h2 id="more-title" className="art-label">{m.label}</h2>
        <ol className="art-more__list">
          {items.map((item, index) => {
            const text = m.items[item.slug]
            return (
              <li key={item.slug} className={`art-more__item ${item.image ? 'art-more__item--media' : ''}`}>
                {item.image && (
                  <a className="art-more__media" href={item.href(locale)} tabIndex={-1} aria-hidden="true">
                    <Image src={item.image} alt="" width={1920} height={1200} sizes="(max-width: 960px) 100vw, 640px" />
                  </a>
                )}
                <div className="art-more__text">
                  <p className="art-label art-label--muted"><span>0{index + 2}</span> {text.tag}</p>
                  <h3>{item.name}</h3>
                  <p className="art-body">{text.caption}</p>
                  <a className="art-link" href={item.href(locale)} {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}>
                    {text.link} <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
