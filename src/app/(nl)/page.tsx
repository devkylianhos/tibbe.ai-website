import type { Metadata } from 'next'
import { Website } from '@/components/Website'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: alternates('home', 'nl'),
  openGraph: { title: seo.home.title, description: seo.home.description, url: '/' },
}

export default function Home() {
  return <Website locale="nl" />
}
