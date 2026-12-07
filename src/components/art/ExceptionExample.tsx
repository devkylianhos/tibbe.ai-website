import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

/** The same request with a missing field: it does not move on to planning. Static example. */
export function ExceptionExample({ locale }: { locale: Locale }) {
  const a = getArt(locale).automation
  const e = a.exception
  return (
    <section className="art-section art-exception" aria-labelledby="exception-title">
      <div className="web-container art-split">
        <div>
          <p className="art-label">{e.label}</p>
          <h2 id="exception-title" className="art-display-3">{e.title}</h2>
          <p className="art-body">{e.copy}</p>
          <p className="art-note">{e.note}</p>
        </div>
        <div className="art-workorder art-workorder--exception" role="group" aria-label={`${a.card.title}, ${e.status}`}>
          <span className="art-workorder__stripe" aria-hidden="true" />
          <p className="art-label">{a.card.label}</p>
          <h3 className="art-workorder__title">{a.card.title}</h3>
          <p className="art-workorder__sub">{a.card.subtitle}</p>
          <dl className="art-rows">
            <div><dt>{a.card.rows[0][0]}</dt><dd>{a.card.rows[0][1]}</dd></div>
            <div className="is-missing"><dt>{e.field}</dt><dd>{e.missing}</dd></div>
          </dl>
          <p className="art-workorder__status art-workorder__status--hold"><span className="art-workorder__dot" aria-hidden="true" />{e.status}</p>
        </div>
      </div>
    </section>
  )
}
