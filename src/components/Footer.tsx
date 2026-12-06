import { ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { MotionToggle } from './website/MotionProvider'
import { ViewportVideo } from './website/ViewportVideo'
import { EMAIL, getCopy, MAIL_URL, routes, type Locale } from '@/content/copy'
import '@/styles/particle-visuals.css'

export function Footer({ locale = 'nl' }: { locale?: Locale }) {
  const { footer, solutions, ui } = getCopy(locale)
  return (
    <footer className="web-footer web-footer--scenic">
      <div className="web-container">
        <div className="web-footer__top">
          <div className="web-footer__brand">
            <a href={`${routes.home[locale]}#top`} aria-label={ui.home}><Logo /></a>
            <p>{footer.description}</p>
            <address className="web-footer__company">
              <strong>Tibbe</strong><br />
              Parelweg 11<br />
              1812 RS Alkmaar<br />
              KvK 80015298
            </address>
          </div>
          <nav aria-label={footer.groups.solutions}>
            <h2>{footer.groups.solutions}</h2>
            {solutions.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <nav aria-label={footer.groups.tibbe}>
            <h2>{footer.groups.tibbe}</h2>
            {footer.more.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <nav aria-label={footer.groups.contact}>
            <h2>{footer.groups.contact}</h2>
            <a href={routes.kennismaken[locale]}>{ui.cta} <ArrowUpRight aria-hidden="true" size={14} /></a>
            <a href={MAIL_URL}>{EMAIL}</a>
          </nav>
        </div>
        <div className="web-footer__bottom">
          <span>© {new Date().getFullYear()} Tibbe</span>
          <div>
            {footer.legal.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </div>
          <a href={MAIL_URL}>{EMAIL}</a>
        </div>
      </div>
      <div className="web-container web-footer__motion"><MotionToggle /></div>
      <div className="web-footer__scene" aria-hidden="true">
        <ViewportVideo src="/visuals/tibbe-horses.mp4" poster="/visuals/tibbe-horses.jpg" />
      </div>
    </footer>
  )
}
