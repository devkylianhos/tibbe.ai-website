'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '../Logo'
import { getCopy, routes, type Locale, type PageKey } from '@/content/copy'

/* Hash links are absolute (/#werk) so they work from every page. Native anchors on purpose:
   repeated clicks on the homepage keep scrolling to the section. */
export function Navigation({ surface = 'overlay', locale = 'nl', page = 'home', tone = 'ink' }:
  { homeLinks?: boolean; surface?: 'overlay' | 'solid'; locale?: Locale; page?: PageKey; tone?: 'paper' | 'ink' }) {
  const t = getCopy(locale)
  const { ui, solutions } = t
  const primaryNav = t.nav
  const other: Locale = locale === 'nl' ? 'en' : 'nl'
  const booking = routes.kennismaken[locale]
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 961px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])
  useEffect(() => {
    if (!menu) return
    const outside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenu(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [menu])

  const close = () => { setOpen(false); setMenu(false) }

  return (
    <header
      className={`web-nav web-nav--${tone} ${scrolled || surface === 'solid' ? 'web-nav--scrolled' : ''}`}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        if (menu) setMenu(false)
        if (open) { setOpen(false); trigger.current?.focus() }
      }}
    >
      <div className="web-container web-nav__inner">
        <a href={`${routes.home[locale]}#top`} aria-label={ui.home} className="web-brand" onClick={close}>
          <Logo inverse={tone === 'ink'} />
        </a>
        <nav aria-label={ui.mainNav} className="web-nav__desktop">
          <div className="nav-menu" ref={menuRef}
            onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setMenu(true)}
            onMouseLeave={() => window.matchMedia('(hover: hover)').matches && setMenu(false)}>
            <button type="button" className="nav-menu__trigger" aria-expanded={menu} aria-controls="nav-solutions"
              onClick={(event) => {
                // Keyboard toggles; a mouse click on a hover device keeps the hover-opened menu open.
                const keyboard = event.detail === 0
                const hover = window.matchMedia('(hover: hover)').matches
                setMenu(value => (keyboard || !hover ? !value : true))
              }}>
              {ui.solutions} <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id="nav-solutions" className="nav-menu__panel" hidden={!menu}>
              {solutions.map((item, index) => (
                <a key={item.href} href={item.href} onClick={close}>
                  <span className="web-mono">0{index + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          {primaryNav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="web-nav__lang" href={routes[page][other]} hrefLang={other} lang={other} aria-label={ui.switchLabel}>
          {other.toUpperCase()}
        </a>
        <a className="web-nav__cta" href={booking} onClick={close}>
          <span className="web-nav__cta-long">{ui.cta}</span>
          <span className="web-nav__cta-short">{ui.ctaShort}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          ref={trigger}
          className="web-menu-toggle"
          aria-label={open ? ui.menuClose : ui.menuOpen}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label={ui.mobileNav} className="web-nav__mobile" hidden={!open}>
        <p className="nav-mobile__group web-mono">{ui.solutions}</p>
        {solutions.map(item => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
        {primaryNav.map(item => (
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
        <a href={booking} onClick={close}>
          {ui.cta}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a href={routes[page][other]} hrefLang={other} lang={other} onClick={close}>
          {ui.switchTo}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
