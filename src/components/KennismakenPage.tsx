import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { ArtShell } from './art/ArtShell'
import { Headline } from './art/Headline'
import { Planner } from './website/Planner'
import { getArt } from '@/content/art'
import { BOOKING_OPEN, EMAIL, getCopy, MAIL_URL, type Locale } from '@/content/copy'

/*
  Artboard 16. Mail is the main action while mail is the available way to plan.
  Once a working Calendly link is configured, the planner appears and mail becomes the alternative.
*/
export function KennismakenPage({ locale = 'nl' }: { locale?: Locale }) {
  const t = getCopy(locale)
  const b = getArt(locale).book
  const k = t.kennismaken
  return (
    <ArtShell locale={locale} page="kennismaken">
      <section className="art-book" aria-labelledby="book-title">
        <div className="web-container art-book__grid">
          <figure className="art-book__portrait">
            <Image src="/kylian-founder.jpg" alt={t.ui.portrait} width={1633} height={2449} priority sizes="(max-width: 960px) 90vw, 471px" />
            <figcaption><strong>{b.name}</strong><span className="art-label">{b.role}</span></figcaption>
          </figure>
          <div className="art-book__copy">
            <p className="art-label">{b.label}</p>
            <Headline id="book-title" lines={b.lines} className="art-headline--book" />
            <p className="art-body art-body--lg">{b.intro}</p>
            <hr className="art-rule" />
            {BOOKING_OPEN ? (
              <>
                <h2 className="art-book__sub">{b.plannerTitle}</h2>
                <Planner locale={locale} />
                <p className="art-book__fine">{k.planner.privacyBefore}<a href="/privacy">{k.planner.privacyLink}</a>.</p>
                <p className="art-book__alt">
                  <a className="art-link" href={MAIL_URL}>{t.ui.mailKylian} <ArrowUpRight size={18} aria-hidden="true" /></a>
                  <span className="art-book__mail">{EMAIL}</span>
                </p>
              </>
            ) : (
              <>
                <a className="art-button" href={MAIL_URL}>{t.ui.mailKylian} <ArrowUpRight size={18} aria-hidden="true" /></a>
                <p className="art-book__mail">{EMAIL}</p>
              </>
            )}
          </div>
        </div>
      </section>
    </ArtShell>
  )
}
