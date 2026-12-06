'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/content/projects'
import '@/styles/project-gallery.css'

// Errormade-style stage: one large device on a quiet backdrop, the project
// list underneath. Hover or focus a name to put that project on screen.
export function ProjectGallery() {
  const [active, setActive] = useState(0)
  const current = projects[active]
  return (
    <section id="projecten" className="web-section project-gallery" aria-labelledby="projects-title">
      <span id="praktijk" className="agency-anchor" aria-hidden="true" />
      <div className="web-container">
        <div className="web-section-intro" data-reveal>
          <h2 id="projects-title">Gebouwd<br />door Tibbe</h2>
          <p>Een selectie van ons werk. Kies een project en bekijk het op het scherm.</p>
        </div>
      </div>

      <div className="project-stage" data-cursor={current.url ? 'Bekijk site' : undefined}>
        <div className="project-device" aria-live="polite">
          <div className="project-device__screen">
            {projects.map((project, i) => (
              <div key={project.slug} className="project-device__page" data-active={i === active}>
                {project.image ? (
                  <Image src={project.image.src} alt={`${project.kind} voor ${project.name}`} width={project.image.width} height={project.image.height} sizes="(max-width: 760px) 86vw, 960px" className={`project-device__shot ${project.image.fit === 'cover' ? 'project-device__shot--cover' : ''}`} priority={i === 0} />
                ) : (
                  <div className="project-device__placeholder"><span>{project.kind}</span><strong>{project.name}</strong></div>
                )}
              </div>
            ))}
          </div>
          <div className="project-device__chin" />
          <div className="project-device__stand" />
          <div className="project-device__foot" />
        </div>
        <span className="project-stage__index" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      </div>

      <div className="web-container">
        <ol className="project-list">
          {projects.map((project, i) => {
            const inner = <>
              <span className="project-list__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="project-list__name">{project.name}</span>
              <span className="project-list__kind">{project.kind}</span>
              {project.url && <ArrowUpRight className="project-list__arrow" size={20} aria-hidden="true" />}
            </>
            const props = {
              className: 'project-list__item',
              'data-active': i === active,
              onMouseEnter: () => setActive(i),
              onFocus: () => setActive(i),
            }
            return <li key={project.slug}>
              {project.url
                ? <a {...props} href={project.url} target="_blank" rel="noopener">{inner}</a>
                : <button {...props} type="button" onClick={() => setActive(i)} aria-pressed={i === active}>{inner}</button>}
            </li>
          })}
        </ol>
      </div>
    </section>
  )
}
