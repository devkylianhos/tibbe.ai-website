import { Footer } from './Footer'
import { Navigation } from './website/Navigation'
import { Hero } from '../sections/Hero'
import { WorkRotor } from '../sections/WorkRotor'
import { Solutions } from '../sections/Solutions'
import { ProcessExample } from '../sections/ProcessExample'
import { Approach } from '../sections/Approach'
import { FaqList } from './website/FaqList'
import { Closing } from './website/Closing'
import { MotionSurface } from './website/MotionSurface'
import { SmoothScroll } from './website/SmoothScroll'
import { WebsiteMotionProvider } from './website/MotionProvider'
import { getCopy, type Locale } from '@/content/copy'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import '@/styles/work-rotor.css'
import '@/styles/roll.css'
import '@/styles/v6.css'

export function Website({ locale = 'nl' }: { locale?: Locale }) {
  const t = getCopy(locale)
  return (
    <WebsiteMotionProvider locale={locale}>
      <MotionSurface />
      <SmoothScroll />
      <div className="web-scroll-progress" aria-hidden="true" />
      <a className="web-skip" href="#main-content">{t.ui.skip}</a>
      <Navigation locale={locale} page="home" />
      <main id="main-content" tabIndex={-1}>
        <Hero locale={locale} />
        <WorkRotor />
        <Solutions locale={locale} />
        <ProcessExample locale={locale} />
        <Approach locale={locale} />
        <FaqList id="vragen" title={t.ui.faqTitle} items={t.home.faq} />
        <Closing locale={locale} {...t.home.closing} />
      </main>
      <Footer locale={locale} />
    </WebsiteMotionProvider>
  )
}
