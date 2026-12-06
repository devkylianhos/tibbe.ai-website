import type { Metadata } from 'next'
import { Website } from '@/components/Website'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('en')

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: alternates('home', 'en'),
  openGraph: { title: seo.home.title, description: seo.home.description, url: alternates('home', 'en').canonical },
}

export default function Page() {
  return <Website locale="en" />
}
