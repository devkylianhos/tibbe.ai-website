import type { Metadata } from 'next'
import { ServicePage } from '@/components/ServicePage'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.appdevelopment.title },
  description: seo.appdevelopment.description,
  alternates: alternates('appdevelopment', 'nl'),
  openGraph: { title: seo.appdevelopment.title, description: seo.appdevelopment.description, url: alternates('appdevelopment', 'nl').canonical },
}

export default function Page() {
  return <ServicePage slug="appdevelopment" locale="nl" />
}
