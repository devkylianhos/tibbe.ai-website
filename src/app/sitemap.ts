import type { MetadataRoute } from 'next'
import { routes, SITE_URL, type PageKey } from '@/content/copy'

const priority: Record<PageKey, number> = { home: 1, automatisering: .8, webdevelopment: .8, appdevelopment: .8, kennismaken: .7 }

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(routes) as PageKey[]).flatMap(page => (['nl', 'en'] as const).map(locale => ({
    url: `${SITE_URL}${routes[page][locale] === '/' ? '' : routes[page][locale]}`,
    changeFrequency: 'monthly' as const,
    priority: locale === 'nl' ? priority[page] : priority[page] - .1,
    alternates: { languages: { nl: `${SITE_URL}${routes[page].nl === '/' ? '' : routes[page].nl}`, en: `${SITE_URL}${routes[page].en}` } },
  })))
  return [
    ...pages,
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: .3 },
    { url: `${SITE_URL}/cookies`, changeFrequency: 'yearly', priority: .3 },
    { url: `${SITE_URL}/voorwaarden`, changeFrequency: 'yearly', priority: .3 },
  ]
}
