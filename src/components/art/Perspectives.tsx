import { getArt } from '@/content/art'
import type { Locale } from '@/content/copy'

/** The same installation seen by a staff member and by the client. Example. */
export function Perspectives({ locale }: { locale: Locale }) {
  const p = getArt(locale).apps.perspectives
  return (
    <section className="art-section art-perspectives" aria-labelledby="perspectives-title">
      <div className="web-container">
        <p className="art-label">{p.label}</p>
        <h2 id="perspectives-title" className="art-display-3">{p.title}</h2>
        <div className="art-perspectives__grid">
          {p.roles.map(role => (
            <article key={role.role} className="art-role">
              <p className="art-label art-label--muted">{role.role}</p>
              <h3>{role.title}</h3>
              <ol>{role.points.map((point, i) => <li key={point}><span className="art-label">0{i + 1}</span>{point}</li>)}</ol>
            </article>
          ))}
        </div>
        <p className="art-note">{p.note}</p>
      </div>
    </section>
  )
}
