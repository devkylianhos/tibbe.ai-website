import { Footer } from './Footer'
import { Navigation } from './website/Navigation'
import { Hero } from '../sections/Hero'
import { Capabilities } from '../sections/Capabilities'
import { Experience } from '../sections/Experience'
import { FAQ, Process } from '../sections/Story'
import { MotionSurface } from './website/MotionSurface'
import { PremiumMotion } from './website/PremiumMotion'
import { WebsiteMotionProvider } from './website/MotionProvider'
import '@/styles/premium-motion.css'
import '@/styles/particle-visuals.css'
import '@/styles/agency.css'
import '@/styles/premium-layer.css'
import { Contact } from '../sections/Contact'
import { ProjectGallery } from './ProjectGallery'
import { Founder } from '../sections/Founder'

export function Website() {
  return (
    <WebsiteMotionProvider>
      <MotionSurface />
      <PremiumMotion />
      <div className="web-scroll-progress" aria-hidden="true" />
      <a className="web-skip" href="#main-content">
        Naar de inhoud
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Capabilities />
        <ProjectGallery />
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
