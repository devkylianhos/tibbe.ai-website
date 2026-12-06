/*
  Projecten voor de draaiende rol op de homepage.
  Media: zet per project een beeld of korte loopvideo in /public/work/.
  - image: 1920x1200 webp (16:10). Wordt automatisch geoptimaliseerd.
  - video: mp4 (H.264), 6-10 sec, zonder geluid, max ~2 MB, 1600px breed.
  Zonder media toont de rol een typografische kaart in de accentkleur.
  Vul type en line aan met wat je echt hebt gebouwd.
*/
export type WorkItem = {
  slug: string
  name: string
  type: string
  line: string
  accent: string
  url?: string
  image?: string
  video?: string
}

export const work: WorkItem[] = [
  {
    slug: 'masterpullz',
    name: 'Masterpullz',
    type: 'Creative hub · Dashboard',
    line: 'Een creative hub en een operating system dashboard.',
    accent: '#c4692f',
    url: 'https://masterpullz.com',
  },
  {
    slug: 'pora-en-co',
    name: 'Pora en Co',
    type: 'Automatisering',
    line: 'Een automatisch blogsysteem.',
    accent: '#7a8f5a',
    url: 'https://poraenco.nl',
  },
  {
    slug: 'klaas-kip',
    name: 'Klaas Kip',
    type: 'Webdevelopment',
    line: 'Website met assortiment, openingstijden en afhaalpunt in Westbeemster.',
    accent: '#2f4a3f',
    url: 'https://www.klaaskip.nl',
    image: '/work/klaas-kip.webp',
  },
  {
    slug: 'schreuder-stucadoors',
    name: 'Schreuder Stucadoors',
    type: 'Webdevelopment',
    line: 'Website voor stucwerk binnen en buiten in Noord-Holland.',
    accent: '#24467d',
    url: 'https://www.schreuderstucadoors.nl',
    image: '/work/schreuder-stucadoors.webp',
  },
  {
    slug: 'installatiedossier',
    name: 'Installatiedossier',
    type: 'App development',
    line: 'Digitaal installatiedossier met QR-code, klaar voor Wkb, SCIOS, NEN 1010 en BRL 100.',
    accent: '#e07a3f',
    url: 'https://installatiedossier.nl',
    image: '/work/installatiedossier.webp',
  },
]
