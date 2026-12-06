import type { Metadata } from 'next'
import { KennismakenPage } from '@/components/KennismakenPage'
import { alternates, getCopy } from '@/content/copy'

/* Bestaande campagneroute behouden. Toont de afspraakpagina; canonical wijst naar /kennismaken. */
const { seo } = getCopy('nl')

export const metadata: Metadata = {
  title: { absolute: seo.kennismaken.title },
  description: seo.kennismaken.description,
  alternates: alternates('kennismaken', 'nl'),
  robots: { index: false, follow: true },
}

export default function Page() {
  return <KennismakenPage locale="nl" />
}
