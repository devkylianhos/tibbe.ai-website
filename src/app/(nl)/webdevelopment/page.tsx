import type { Metadata } from 'next'
import { ServicePage } from '@/components/ServicePage'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.webdevelopment.title },
  description: seo.webdevelopment.description,
  alternates: alternates('webdevelopment', 'nl'),
  openGraph: { title: seo.webdevelopment.title, description: seo.webdevelopment.description, url: alternates('webdevelopment', 'nl').canonical },
}

export default function Page() {
  return <ServicePage slug="webdevelopment" locale="nl" />
}
