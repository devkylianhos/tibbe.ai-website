import { Footer } from './Footer'
import { Navigation } from './website/Navigation'
import { Hero } from '../sections/Hero'
import { Capabilities } from '../sections/Capabilities'
import { Experience } from '../sections/Experience'
import { FAQ, Process } from '../sections/Story'
import { MotionSurface } from './website/MotionSurface'
import { WebsiteMotionProvider } from './website/MotionProvider'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import { Contact } from '../sections/Contact'
import { WorkRotor } from '../sections/WorkRotor'
import { SmoothScroll } from './website/SmoothScroll'
import '@/styles/work-rotor.css'
import '@/styles/roll.css'
import { Founder } from '../sections/Founder'

export function Website() {
  return (
    <WebsiteMotionProvider>
      <MotionSurface />
      <SmoothScroll />
      <div className="web-scroll-progress" aria-hidden="true" />
      <a className="web-skip" href="#main-content">
        Naar de inhoud
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <WorkRotor />
        <Capabilities />
        <Experience />
        <Process />
        <Founder />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </WebsiteMotionProvider>
  )
}
