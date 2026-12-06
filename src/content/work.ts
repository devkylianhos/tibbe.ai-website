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
    line: 'Een creative hub en een operating system dashboard, gebouwd door Tibbe.',
    accent: '#c4692f',
  },
  {
    slug: 'sd-heat-exchangers',
    name: 'SD Heat Exchangers',
    type: 'Website',
    line: 'Website ontworpen en gebouwd door Tibbe.',
    accent: '#3f7fa6',
  },
  {
    slug: 'klaas-kip',
    name: 'Klaas Kip',
    type: 'Website',
    line: 'Website voor Klaas Kip in Westbeemster.',
    accent: '#b8862e',
    url: 'https://klaaskip.nl',
  },
  {
    slug: 'schreuder-stucadoors',
    name: 'Schreuder Stucadoors',
    type: 'Website',
    line: 'Website ontworpen en gebouwd door Tibbe.',
    accent: '#8a8172',
  },
]
