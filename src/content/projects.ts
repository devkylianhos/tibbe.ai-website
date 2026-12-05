// Client work shown in the homepage project gallery.
// image: screenshot in /public/visuals/projects, 1440px wide. A tall
// full-page screenshot scrolls slowly on the screen; fit 'cover' fills the
// screen instead (for product photography).
export type Project = {
  slug: string
  name: string
  kind: string
  url?: string
  image?: { src: string; width: number; height: number; fit?: 'scroll' | 'cover' }
}

export const projects: Project[] = [
  { slug: 'masterpullz', name: 'Masterpullz', kind: 'Website', url: 'https://masterpullz.com/', image: { src: '/visuals/projects/masterpullz.jpg', width: 1440, height: 909 } },
  { slug: 'sd-heat-exchangers', name: 'SD Heat Exchangers', kind: 'Productbeelden', image: { src: '/visuals/projects/sd-heat-exchangers.jpg', width: 1200, height: 1200, fit: 'cover' } },
  { slug: 'klaas-kip', name: 'Klaas Kip', kind: 'Website', url: 'https://www.klaaskip.nl/', image: { src: '/visuals/projects/klaas-kip.jpg', width: 1440, height: 909 } },
  { slug: 'schreuder-stucadoors', name: 'Schreuder Stucadoors', kind: 'Website', url: 'https://www.schreuderstucadoors.nl/', image: { src: '/visuals/projects/schreuder-stucadoors.jpg', width: 1440, height: 5200 } },
]
