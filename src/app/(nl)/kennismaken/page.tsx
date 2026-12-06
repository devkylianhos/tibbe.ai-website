import type { Metadata } from 'next'
import { KennismakenPage } from '@/components/KennismakenPage'
import { alternates, getCopy } from '@/content/copy'

const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.kennismaken.title },
  description: seo.kennismaken.description,
  alternates: alternates('kennismaken', 'nl'),
  openGraph: { title: seo.kennismaken.title, description: seo.kennismaken.description, url: alternates('kennismaken', 'nl').canonical },
}

export default function Page() {
  return <KennismakenPage locale="nl" />
}
