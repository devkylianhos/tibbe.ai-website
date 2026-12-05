// Client work shown in the homepage project gallery.
// image: full-page screenshot in /public/visuals/projects (tall, 1440px wide).
// Without an image the screen shows a neutral title card.
export type Project = {
  slug: string
  name: string
  kind: string
  url?: string
  image?: string
}

export const projects: Project[] = [
  { slug: 'masterpullz', name: 'Masterpullz', kind: 'Webshop' },
  { slug: 'sd-heat-exchangers', name: 'SD Heat Exchangers', kind: 'Website' },
  { slug: 'klaas-kip', name: 'Klaas Kip', kind: 'Website', url: 'https://klaaskip.nl' },
  { slug: 'schreuder-stucadoors', name: 'Schreuder Stucadoors', kind: 'Website' },
]
