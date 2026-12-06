import { getCopy, type Locale } from '@/content/copy'
import { ProcessLine } from '../components/website/ProcessLine'
import { SectionLabel } from '../components/website/Primitives'

export function ProcessExample({ locale }: { locale: Locale }) {
  const { home: { process }, ui } = getCopy(locale)
  return (
    <section className="web-section v6-process" aria-labelledby="process-title">
      <div className="web-container">
        <div className="v6-split" data-reveal>
          <div>
            <SectionLabel>{process.label}</SectionLabel>
            <h2 id="process-title" className="v6-title">{process.title}</h2>
          </div>
          <p className="v6-lead">{process.intro}</p>
        </div>
        <div data-reveal><ProcessLine steps={process.steps} label={ui.sampleProcess} /></div>
        <p className="v6-caption" data-reveal>{process.caption}</p>
      </div>
    </section>
  )
}
