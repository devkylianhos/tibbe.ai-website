/*
  Projecten voor de draaiende rol op de homepage.
  Media: zet per project een beeld of korte loopvideo in /public/work/.
  - image: 1920x1200 webp (16:10). Wordt automatisch geoptimaliseerd.
  - video: mp4 (H.264), 6-10 sec, zonder geluid, max ~2 MB, 1600px breed.
  Zonder media toont de rol een typografische kaart in de accentkleur.
  Vul type en line aan met wat je echt hebt gebouwd.
*/
type Text = { nl: string; en: string }

export type WorkItem = {
  slug: string
  name: string
  type: Text
  line: Text
  accent: string
  url?: string
  image?: string
  video?: string
}

export const work: WorkItem[] = [
  {
    slug: 'masterpullz',
    name: 'Masterpullz',
    type: { nl: 'Creative hub · Dashboard', en: 'Creative hub · Dashboard' },
    line: { nl: 'Een creative hub en een operating system dashboard.', en: 'A creative hub and an operating system dashboard.' },
    accent: '#c4692f',
    url: 'https://masterpullz.com',
  },
  {
    slug: 'pora-en-co',
    name: 'Pora en Co',
    type: { nl: 'Automatisering', en: 'Automation' },
    line: { nl: 'Een automatisch blogsysteem.', en: 'An automated blog system.' },
    accent: '#7a8f5a',
    url: 'https://poraenco.nl',
  },
  {
    slug: 'klaas-kip',
    name: 'Klaas Kip',
    type: { nl: 'Webdevelopment', en: 'Web development' },
    line: { nl: 'Website met assortiment, openingstijden en afhaalpunt in Westbeemster.', en: 'Website with product range, opening hours and pickup point in Westbeemster.' },
    accent: '#2f4a3f',
    url: 'https://www.klaaskip.nl',
    image: '/work/klaas-kip.webp',
  },
  {
    slug: 'schreuder-stucadoors',
    name: 'Schreuder Stucadoors',
    type: { nl: 'Webdevelopment', en: 'Web development' },
    line: { nl: 'Website voor stucwerk binnen en buiten in Noord-Holland.', en: 'Website for interior and exterior plastering in North Holland.' },
    accent: '#24467d',
    url: 'https://www.schreuderstucadoors.nl',
    image: '/work/schreuder-stucadoors.webp',
  },
  {
    slug: 'installatiedossier',
    name: 'Installatiedossier',
    type: { nl: 'Appdevelopment', en: 'App development' },
    line: { nl: 'Digitaal installatiedossier met QR-code, klaar voor Wkb, SCIOS, NEN 1010 en BRL 100.', en: 'Digital installation file with a QR code, ready for Wkb, SCIOS, NEN 1010 and BRL 100.' },
    accent: '#e07a3f',
    url: 'https://installatiedossier.nl',
    image: '/work/installatiedossier.webp',
  },
]
