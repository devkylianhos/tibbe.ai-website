import { ArrowUpRight } from 'lucide-react'
import { getCopy, MAIL_URL, routes, type Locale } from '@/content/copy'
import { ActionLink } from './Primitives'

/** Closing call to action, shared by the homepage and the service pages. */
export function Closing({ title, copy, locale }: { title: string; copy: string; locale: Locale }) {
  const { ui } = getCopy(locale)
  return (
    <section id="contact" className="v6-closing" aria-labelledby="closing-title">
      <div className="web-container v6-closing__inner" data-reveal>
        <h2 id="closing-title">{title}</h2>
        <p>{copy}</p>
        <div className="v6-closing__actions">
          <ActionLink href={routes.kennismaken[locale]}>{ui.cta}</ActionLink>
          <a className="web-text-link" href={MAIL_URL}>{ui.mailFirst} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
