import type { Metadata } from 'next'
import { ServicePage } from '@/components/ServicePage'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('en')

export const metadata: Metadata = {
  title: { absolute: seo.automatisering.title },
  description: seo.automatisering.description,
  alternates: alternates('automatisering', 'en'),
  openGraph: { title: seo.automatisering.title, description: seo.automatisering.description, url: alternates('automatisering', 'en').canonical },
}

export default function Page() {
  return <ServicePage slug="automatisering" locale="en" />
}
