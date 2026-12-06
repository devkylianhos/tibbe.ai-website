import type { Metadata } from 'next'
import { ServicePage } from '@/components/ServicePage'
import { alternates, getCopy } from '@/content/copy'

/* Bestaande route behouden. Webshops vallen onder webdevelopment; canonical wijst naar /websites. */
const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.webdevelopment.title },
  description: seo.webdevelopment.description,
  alternates: alternates('webdevelopment', 'nl'),
}

export default function Page() {
  return <ServicePage slug="webdevelopment" locale="nl" />
}
