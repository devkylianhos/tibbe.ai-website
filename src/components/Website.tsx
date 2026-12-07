import { ArtShell } from './art/ArtShell'
import { HomeHero } from '../sections/art/HomeHero'
import { FeaturedWork } from '../sections/art/FeaturedWork'
import { MoreWork } from '../sections/art/MoreWork'
import { Solutions } from '../sections/Solutions'
import { Approach } from '../sections/Approach'
import { FaqList } from './website/FaqList'
import { Closing } from './website/Closing'
import { getCopy, type Locale } from '@/content/copy'

/** Homepage, artboard 15: promise, then Schreuder directly under the intro, then the rest of the work. */
export function Website({ locale = 'nl' }: { locale?: Locale }) {
  const t = getCopy(locale)
  return (
    <ArtShell locale={locale} page="home">
      <HomeHero locale={locale} />
      <FeaturedWork locale={locale} />
      <MoreWork locale={locale} />
      <Solutions locale={locale} />
      <Approach locale={locale} />
      <FaqList id="vragen" title={t.ui.faqTitle} items={t.home.faq} />
      <Closing locale={locale} {...t.home.closing} />
    </ArtShell>
  )
}
