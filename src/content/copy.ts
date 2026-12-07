/*
  Tibbe websitecopy in het Nederlands en Engels.
  Bron NL: "Tibbe, volledige websitecopy", versie 6 december 2026. EN is een vertaling daarvan.
  Alle publicatieteksten staan hier. Componenten bevatten geen eigen copy.
*/

export type Locale = 'nl' | 'en'
export type ServiceSlug = 'automatisering' | 'webdevelopment' | 'appdevelopment'
export type PageKey = 'home' | ServiceSlug | 'kennismaken'

export const EMAIL = 'kylian@tibbe.app'
export const MAIL_URL = `mailto:${EMAIL}`
export const SITE_URL = 'https://tibbe.ai'

/* Calendly: boekingslink ontbreekt nog. Vul hier de volledige link in,
   bijvoorbeeld 'https://calendly.com/tibbe/kennismaking'. Leeg = de pagina toont alleen mailen. */
export const CALENDLY_URL: string = ''
/** True once a working booking link is configured. Button copy follows the route that actually exists. */
export const BOOKING_OPEN = CALENDLY_URL !== ''

/* URL per pagina en taal. Gebruikt voor links, taalschakelaar, hreflang en sitemap. */
export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { nl: '/', en: '/en' },
  automatisering: { nl: '/automatisering', en: '/en/automation' },
  webdevelopment: { nl: '/websites', en: '/en/web-development' },
  appdevelopment: { nl: '/appdevelopment', en: '/en/app-development' },
  kennismaken: { nl: '/kennismaken', en: '/en/book-a-call' },
}

const anchor = (locale: Locale, hash: string) => `${locale === 'en' ? '/en' : '/'}#${hash}`

export type ServiceCopy = {
  hero: { label: string; title: string; intro: string; helper: string }
  recognition: { title: string; copy: string; points?: string[] }
  build: { title: string; items: { title: string; copy: string }[] }
  example: { label: string; title: string; copy: string; flow?: string[]; caption?: string; link?: { label: string; href: string } }
  extra?: { title: string; copy: string; points?: { title: string; copy: string }[] }
  steps?: { title: string; items: { title: string; copy: string }[] }
  faq: [string, string][]
  closing: { title: string; copy: string }
}

const nl = {
  locale: 'nl' as Locale,
  ui: {
    skip: 'Naar de inhoud',
    home: 'Tibbe, naar de homepage',
    solutions: 'Oplossingen',
    mainNav: 'Hoofdnavigatie',
    mobileNav: 'Mobiele navigatie',
    menuOpen: 'Menu openen',
    menuClose: 'Menu sluiten',
    ctaShort: 'Kennismaken',
    cta: BOOKING_OPEN ? 'Plan een kennismaking' : 'Kennismaken',
    mailKylian: 'Mail Kylian',
    mailFirst: 'Liever eerst mailen? Mail Kylian.',
    language: 'Taal',
    switchTo: 'English',
    switchLabel: 'Bekijk deze pagina in het Engels',
    seeWork: 'Bekijk het werk',
    motionPause: 'Animaties pauzeren',
    motionResume: 'Animaties hervatten',
    motionReduced: 'Verminderde beweging',
    motionReducedLabel: 'Animaties uit volgens je systeemvoorkeur',
    stepWord: 'Stap',
    sampleProcess: 'Voorbeeldproces',
    faqTitle: 'Veelgestelde vragen',
    portrait: 'Kylian, oprichter van Tibbe',
    founderRole: 'Oprichter van Tibbe',
  },
  nav: [
    { label: 'Werk', href: '/#werk' },
    { label: 'Aanpak', href: '/#aanpak' },
  ],
  solutions: [
    { label: 'Automatisering & AI', href: routes.automatisering.nl },
    { label: 'Webdevelopment', href: routes.webdevelopment.nl },
    { label: 'Appdevelopment', href: routes.appdevelopment.nl },
  ],
  footer: {
    description: 'Automatisering, websites en apps die je team werk uit handen nemen.',
    groups: { solutions: 'Oplossingen', tibbe: 'Tibbe', contact: 'Contact' },
    more: [
      { label: 'Werk', href: '/#werk' },
      { label: 'Aanpak', href: '/#aanpak' },
      { label: 'Kennismaken', href: routes.kennismaken.nl },
    ],
    legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Voorwaarden', href: '/voorwaarden' },
    ],
  },
  seo: {
    home: { title: 'Tibbe | Automatisering, websites en apps voor het mkb', description: 'Minder overtypen en zoeken. Tibbe koppelt systemen en bouwt websites en apps voor mkb-bedrijven waar werk over meerdere teams loopt.' },
    automatisering: { title: 'Automatisering & AI voor het mkb | Tibbe', description: 'Automatiseer terugkerend werk en verbind je systemen. Tibbe helpt met gegevensoverdracht, taken en documentverwerking. Bespreek jouw proces.' },
    webdevelopment: { title: 'Websites die aanvragen verder helpen | Tibbe', description: 'Een heldere website, gerichte formulieren en aansluiting op je werkproces. Tibbe bouwt websites voor mkb-bedrijven met meerdere teams.' },
    appdevelopment: { title: 'Webapps en klantportalen op maat | Tibbe', description: 'Breng dossiers, taken en documenten bij elkaar. Tibbe bouwt webapps en portalen voor medewerkers en klanten. Bespreek wat jouw team nodig heeft.' },
    kennismaken: BOOKING_OPEN
      ? { title: 'Plan een kennismaking | Tibbe', description: 'Bespreek met Kylian waar het werk vastloopt. Kies een moment voor een kennismaking over automatisering, je website of een app.' }
      : { title: 'Kennismaken met Tibbe | Tibbe', description: 'Vertel Kylian welk werk elke week terugkomt. Mail over automatisering, je website of een app.' },
  } as Record<PageKey, { title: string; description: string }>,
  work: {
    label: 'Werk',
    title: ['Gebouwd', 'door Tibbe.'],
    visit: 'Bekijk de site',
  },
  home: {
    hero: {
      label: 'Automatisering · Webdevelopment · Appdevelopment',
      lines: ['Minder overtypen.', 'Werk dat doorloopt.'],
      intro: 'Voor mkb-bedrijven waar werk over meerdere teams en systemen loopt. Tibbe automatiseert de overdracht en bouwt websites en apps die aanvragen, dossiers en taken bij elkaar brengen.',
      link: { label: 'Bekijk de mogelijkheden', href: '#oplossingen' },
      helper: 'Vertel waar het werk vastloopt. We kijken waar je kunt beginnen.',
    },
    solutions: {
      title: 'Wat houdt je team op?',
      items: [
        { title: 'Automatisering & AI', copy: 'Je team voert dezelfde gegevens op meerdere plekken in. Wij koppelen systemen en automatiseren terugkerende stappen.', link: 'Bekijk automatisering', href: routes.automatisering.nl },
        { title: 'Webdevelopment', copy: 'Je website levert aanvragen op, maar je team moet ze uitzoeken en doorsturen. Wij bouwen websites die de juiste informatie uitvragen en doorzetten.', link: 'Bekijk webdevelopment', href: routes.webdevelopment.nl },
        { title: 'Appdevelopment', copy: 'Documenten staan in mappen, taken in Excel en updates in de mail. Wij bouwen een app of portaal waarin medewerkers en klanten verder kunnen.', link: 'Bekijk appdevelopment', href: routes.appdevelopment.nl },
      ],
    },
    process: {
      label: 'Illustratief voorbeeld',
      title: 'Van aanvraag naar opvolging.',
      intro: 'Een aanvraag komt binnen. Gegevens gaan naar je CRM, een taak naar de juiste collega en een conceptantwoord staat klaar voor controle.',
      steps: ['Aanvraag ontvangen', 'Gegevens en taak doorgezet', 'Antwoord gecontroleerd'],
      caption: 'Voorbeeldproces. Welke stappen en koppelingen mogelijk zijn, onderzoeken we vooraf.',
    },
    approach: {
      label: 'Aangenaam, Kylian.',
      title: 'Eerst het proces. Dan de software.',
      intro: 'Laat zien hoe het werk nu gaat. Waar iemand gegevens overneemt, op een antwoord wacht of informatie zoekt, beginnen we.',
      steps: [
        { title: 'Het knelpunt scherp', copy: 'We brengen de mensen, systemen en uitzonderingen in kaart. Samen kiezen we wat de eerste versie moet oplossen.' },
        { title: 'Bouwen en toetsen', copy: 'We maken de oplossing en testen die met de mensen die ermee werken. Ook de situaties waarin iets ontbreekt of misgaat.' },
        { title: 'Goed in gebruik', copy: 'Voor de livegang maken we afspraken over toegang, beheer en doorontwikkeling.' },
      ],
    },
    faq: [
      ['Kunnen jullie aansluiten op onze bestaande systemen?', 'We onderzoeken welke gegevens beschikbaar zijn en hoe je systemen kunnen koppelen. Daarna bepalen we wat we kunnen verbinden, aanpassen of nieuw moeten bouwen.'],
      ['Moeten we meteen ons hele proces veranderen?', 'We beginnen met één afgebakend probleem. Zo kunnen we toetsen of de oplossing werkt voordat we verder uitbreiden.'],
      ['Wanneer gebruiken jullie AI?', 'Als de taak daarom vraagt, bijvoorbeeld bij het verwerken van tekst of voorbereiden van antwoorden. Vaste processtappen kunnen vaak met gewone automatisering. We bepalen vooraf welke controles nodig zijn.'],
      ['Wat kost een project?', 'Dat hangt af van de functies, koppelingen en het beheer. Eerst maken we duidelijk wat er gebouwd moet worden. Daarna volgt een voorstel met scope en kosten.'],
    ] as [string, string][],
    closing: {
      title: 'Waar loopt het werk vast?',
      copy: 'In een kennismaking bespreken we het proces, de betrokken systemen en wat je wilt verbeteren.',
    },
  },
  services: {
    automatisering: {
      hero: {
        label: 'Automatisering & AI',
        title: 'Dezelfde gegevens. Niet steeds hetzelfde werk.',
        intro: 'Van aanvraag naar CRM, van akkoord naar planning, van document naar dossier. Tibbe verbindt de stappen die je team nu handmatig afhandelt.',
        helper: 'Neem één terugkerend proces als vertrekpunt.',
      },
      recognition: {
        title: 'Hoe vaak gaat dezelfde informatie door iemands handen?',
        copy: 'Een collega kopieert een aanvraag. Een ander vult de planning aan. Daarna moet iemand controleren of alles klopt. Bij iedere overdracht kan werk blijven liggen.',
        points: [
          'Gegevens worden opnieuw ingevoerd in je CRM, planning of administratie.',
          'Goedkeuringen en uitzonderingen verdwijnen tussen de e-mails.',
          'Je team zoekt documenten uit voordat het verder kan.',
        ],
      },
      build: {
        title: 'Maak de volgende stap onderdeel van het proces.',
        items: [
          { title: 'Systemen koppelen', copy: 'Gegevens doorgeven tussen de systemen die je gebruikt, met afspraken over welke bron leidend is.' },
          { title: 'Taken en goedkeuringen', copy: 'Werk doorzetten naar de juiste persoon. Met een zichtbare status en een route voor uitzonderingen.' },
          { title: 'Documenten en berichten verwerken', copy: 'Informatie uit documenten of berichten voorbereiden voor verdere verwerking. Waar nodig met AI en een menselijke controle.' },
        ],
      },
      example: {
        label: 'Illustratief voorbeeld',
        title: 'Een aanvraag hoeft geen rondje langs drie inboxen.',
        copy: 'De aanvraag komt binnen via je website. De gegevens worden gecontroleerd en doorgezet. De verantwoordelijke collega krijgt een taak. Ontbreekt er informatie, dan wordt dat zichtbaar voordat het proces verdergaat.',
        flow: ['Ontvangen', 'Controleren', 'Doorzetten', 'Opvolgen'],
        caption: 'De precieze stappen hangen af van je systemen en werkafspraken.',
      },
      extra: {
        title: 'Spreek ook af wat er gebeurt als het misgaat.',
        copy: 'Een koppeling kan uitvallen. Gegevens kunnen ontbreken. We bepalen vooraf welke meldingen nodig zijn, wie uitzonderingen oppakt en hoe je de verwerking kunt controleren.',
      },
      steps: {
        title: 'Begin waar het meeste handwerk zit.',
        items: [
          { title: 'In kaart', copy: 'Welke stappen herhalen zich, wie voert ze uit en waar ontstaan fouten?' },
          { title: 'Afbakenen', copy: 'Welke overdracht pakken we eerst aan en hoe beoordelen we het resultaat?' },
          { title: 'Testen', copy: 'Werkt het ook bij dubbele gegevens, ontbrekende velden en uitzonderingen?' },
          { title: 'In gebruik', copy: 'Wie houdt toezicht en hoe worden wijzigingen beheerd?' },
        ],
      },
      faq: [
        ['Is automatisering hetzelfde als AI?', 'Nee. Voor vaste regels en gegevensoverdracht is AI vaak niet nodig. We zetten AI in als de taak daar baat bij heeft, en bepalen hoe de uitkomst wordt gecontroleerd.'],
        ['Kunnen jullie ons CRM of ERP koppelen?', 'Dat onderzoeken we aan de hand van de beschikbare koppelmogelijkheden, rechten en gegevens. We beloven een koppeling pas nadat de haalbaarheid is gecontroleerd.'],
        ['Kan ons team de controle houden?', 'We bepalen samen welke stappen automatisch mogen verlopen en waar iemand moet controleren of goedkeuren.'],
        ['Hoe weten we of het iets oplevert?', 'Vooraf kiezen we wat we vergelijken, bijvoorbeeld verwerkingstijd, handmatige stappen of herstelwerk. Zo beoordelen we de oplossing op het proces dat je wilt verbeteren.'],
      ],
      closing: { title: 'Welk werk komt elke week terug?', copy: 'Laat zien wat je team nu handmatig doet. We bespreken welke stap je kunt automatiseren.' },
    },
    webdevelopment: {
      hero: {
        label: 'Webdevelopment',
        title: 'Een betere website. Ook voor het werk erachter.',
        intro: 'Maak je aanbod duidelijk, help bezoekers de juiste aanvraag te doen en geef je team de informatie om die op te volgen.',
        helper: 'Bespreek je huidige website en wat die moet gaan opleveren.',
      },
      recognition: {
        title: 'Een aanvraag is pas het begin.',
        copy: 'Als een bezoeker niet weet welke dienst past, komt er een onduidelijke vraag binnen. Als het formulier te weinig uitvraagt, moet je team alsnog bellen. En als alles in één inbox belandt, begint daarna het sorteren.',
      },
      build: {
        title: 'Van helder aanbod naar bruikbare aanvraag.',
        items: [
          { title: 'Structuur en inhoud', copy: 'Pagina’s die duidelijk maken wat je doet, voor wie het bedoeld is en welke stap de bezoeker kan zetten.' },
          { title: 'Ontwerp en development', copy: 'Een website vanuit je merk, met aandacht voor leesbaarheid, mobiele bediening en laadsnelheid.' },
          { title: 'Formulieren en koppelingen', copy: 'Gerichte vragen en een passende overdracht naar je CRM of werkproces, afgestemd op de beschikbare systemen.' },
        ],
      },
      example: {
        label: 'Illustratief voorbeeld',
        title: 'Je team ontvangt meer dan een naam en e-mailadres.',
        copy: 'De bezoeker kiest een dienst en beschrijft de situatie. Het formulier vraagt de benodigde gegevens uit. De aanvraag komt met die context bij de juiste collega terecht.',
        flow: ['Dienst kiezen', 'Situatie toelichten', 'Aanvraag doorzetten'],
      },
      extra: {
        title: 'Verbeter wat werkt. Bouw opnieuw waar dat nodig is.',
        copy: 'We bekijken je huidige inhoud, techniek en aanvraagroute. Daarna bepalen we welke onderdelen bruikbaar blijven en waar een nieuwe aanpak nodig is.',
      },
      faq: [
        ['Kunnen jullie onze huidige website verbeteren?', 'Ja. We bekijken eerst waar het probleem zit: in de inhoud, het ontwerp, de techniek of de opvolging. Daarna bepalen we of aanpassen of opnieuw bouwen de beste route is.'],
        ['Kunnen we zelf inhoud aanpassen?', 'Als dat nodig is, nemen we beheer via een CMS mee in de scope. We spreken af welke onderdelen je team zelf kan beheren.'],
        ['Nemen jullie vindbaarheid mee?', 'We nemen paginastructuur, metadata en technische indexeerbaarheid mee in de bouwafspraken. Bij een vervanging brengen we bestaande URL’s in kaart en maken we een redirectplan. Posities in zoekmachines zijn geen garantie.'],
        ['Kunnen formulieren naar ons CRM?', 'Dat hangt af van de beschikbare koppelmogelijkheden. We onderzoeken dit vooraf en spreken af welke gegevens worden doorgestuurd en hoe fouten worden opgevangen.'],
      ],
      closing: { title: 'Waar stopt je website met helpen?', copy: 'Bij het uitleggen van je aanbod, het aanvragen of de opvolging? Laten we die route samen bekijken.' },
    },
    appdevelopment: {
      hero: {
        label: 'Appdevelopment',
        title: 'Het dossier, de taak en de volgende stap. Op één plek.',
        intro: 'Tibbe bouwt webapps en portalen voor werk dat nu verspreid staat over Excel, e-mail en losse mappen. Voor je medewerkers, je klanten of allebei.',
        helper: 'Begin bij de mensen die er dagelijks mee moeten werken.',
      },
      recognition: {
        title: 'Hoeveel moet iemand zoeken voordat het werk verder kan?',
        copy: 'De laatste versie van een document. De status van een aanvraag. De collega die akkoord moet geven. Als die informatie verspreid staat, blijft je team vragen en doorsturen.',
      },
      build: {
        title: 'Een eigen plek voor je werkproces.',
        items: [
          { title: 'Klantportalen', copy: 'Een plek waar klanten informatie kunnen aanleveren, documenten kunnen bekijken en de voortgang van hun aanvraag kunnen volgen.' },
          { title: 'Interne apps', copy: 'Taken, dossiers en werkafspraken bij elkaar, met de gegevens die een medewerker nodig heeft om verder te kunnen.' },
          { title: 'Dossier- en documentomgevingen', copy: 'Documenten en statussen gekoppeld aan een klant, project of object. Met toegangsrechten die passen bij de gebruikers.' },
        ],
      },
      example: {
        label: 'Concept · Installatiedossier',
        title: 'Eén installatie. Het dossier erbij.',
        copy: 'Dit concept brengt documenten, keuringen en onderhoud samen in één portaal. Het laat zien hoe informatie rond een object kan worden georganiseerd.',
        caption: 'Conceptpresentatie; geen geverifieerd klantresultaat.',
        link: { label: 'Bekijk het concept', href: 'https://installatiedossier.nl' },
      },
      extra: {
        title: 'Eerst de dagelijkse handeling. Dan de functies.',
        copy: 'We brengen in kaart wie de app gebruikt en wat die persoon moet kunnen doen. Daarna ontwerpen we de belangrijkste handelingen en bepalen we welke functies in de eerste versie thuishoren.',
        points: [
          { title: 'Rollen', copy: 'Wie mag welke informatie bekijken of aanpassen?' },
          { title: 'Gegevens', copy: 'Welke informatie komt uit bestaande systemen?' },
          { title: 'Gebruik', copy: 'Wat moet werken op desktop, tablet en mobiel?' },
        ],
      },
      faq: [
        ['Wat voor apps bouwen jullie?', 'Deze dienst richt zich op webapps en portalen die je via een browser gebruikt. Als je vraag specifieke telefoonfuncties of distributie via appstores vereist, onderzoeken we eerst welke techniek en expertise nodig zijn.'],
        ['Moeten we ons bestaande systeem vervangen?', 'Niet automatisch. Soms ontbreekt vooral een goede interface voor medewerkers of klanten. We onderzoeken wat we kunnen aansluiten en waar een nieuw onderdeel nodig is.'],
        ['Kunnen klanten en medewerkers dezelfde app gebruiken?', 'Dat kan als de functies en toegangsrechten daarop worden ingericht. We bepalen per rol welke informatie en handelingen beschikbaar zijn.'],
        ['Wie beheert de app na oplevering?', 'Daar maken we vooraf afspraken over. Denk aan gebruikersbeheer, updates, hosting en het oplossen van fouten. Beheer is een expliciet onderdeel van het voorstel.'],
      ],
      closing: { title: 'Welk overzicht mist je team?', copy: 'Laat zien hoe dossiers, taken en updates nu worden bijgehouden. We bespreken wat één app daarin kan verbeteren.' },
    },
  } as Record<ServiceSlug, ServiceCopy>,
  sectionTitles: { build: 'Wat we bouwen', example: 'Voorbeeld', steps: 'Aanpak', faq: 'Veelgestelde vragen' },
  kennismaken: {
    label: 'Kennismaken',
    title: 'Laat zien waar het werk vastloopt.',
    intro: 'Plan een gesprek met Kylian. We bespreken hoe het nu gaat, welke systemen je gebruikt en wat je wilt verbeteren. Je hoeft nog geen uitgewerkt plan te hebben.',
    agendaTitle: 'Dit bespreken we.',
    agenda: [
      'Waar je team tijd verliest of werk moet herstellen.',
      'Welke mensen en systemen bij het proces betrokken zijn.',
      'Of en hoe Tibbe kan helpen.',
    ],
    planner: {
      title: 'Kies een moment dat past.',
      copy: 'Selecteer een beschikbare datum en tijd in de agenda hieronder.',
      privacyBefore: 'Je boekt via Calendly. Lees hoe we met je gegevens omgaan in ons ',
      privacyLink: 'privacybeleid',
      gateCopy: 'Open de afspraakplanner om beschikbare tijden te bekijken.',
      gateButton: 'Open de afspraakplanner',
      direct: 'Boek rechtstreeks via Calendly',
      loading: 'De beschikbare tijden worden geladen.',
      error: 'De agenda kan nu niet worden geladen. Open Calendly rechtstreeks of mail Kylian om een afspraak te maken.',
      noTime: 'Geen geschikt moment gevonden? Mail Kylian.',
      unavailable: 'De online agenda staat nog niet open. Mail Kylian, dan plannen we samen een moment.',
    },
    alt: {
      title: 'Liever eerst iets toelichten?',
      copy: 'Mail kort waar je tegenaan loopt. Een link naar je website of een beschrijving van het proces is genoeg.',
    },
  },
}

export type SiteCopy = typeof nl

const en: SiteCopy = {
  locale: 'en',
  ui: {
    skip: 'Skip to content',
    home: 'Tibbe, go to the homepage',
    solutions: 'Solutions',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    ctaShort: BOOKING_OPEN ? 'Book a call' : 'Get in touch',
    cta: BOOKING_OPEN ? 'Book an intro call' : 'Get in touch',
    mailKylian: 'Email Kylian',
    mailFirst: 'Prefer to email first? Email Kylian.',
    language: 'Language',
    switchTo: 'Nederlands',
    switchLabel: 'View this page in Dutch',
    seeWork: 'See the work',
    motionPause: 'Pause animations',
    motionResume: 'Resume animations',
    motionReduced: 'Reduced motion',
    motionReducedLabel: 'Animations off, following your system setting',
    stepWord: 'Step',
    sampleProcess: 'Sample process',
    faqTitle: 'Frequently asked questions',
    portrait: 'Kylian, founder of Tibbe',
    founderRole: 'Founder of Tibbe',
  },
  nav: [
    { label: 'Work', href: '/en#werk' },
    { label: 'Approach', href: '/en#aanpak' },
  ],
  solutions: [
    { label: 'Automation & AI', href: routes.automatisering.en },
    { label: 'Web development', href: routes.webdevelopment.en },
    { label: 'App development', href: routes.appdevelopment.en },
  ],
  footer: {
    description: 'Automation, websites and apps that take work off your team’s hands.',
    groups: { solutions: 'Solutions', tibbe: 'Tibbe', contact: 'Contact' },
    more: [
      { label: 'Work', href: '/en#werk' },
      { label: 'Approach', href: '/en#aanpak' },
      { label: BOOKING_OPEN ? 'Book a call' : 'Get in touch', href: routes.kennismaken.en },
    ],
    legal: [
      { label: 'Privacy (Dutch)', href: '/privacy' },
      { label: 'Cookies (Dutch)', href: '/cookies' },
      { label: 'Terms (Dutch)', href: '/voorwaarden' },
    ],
  },
  seo: {
    home: { title: 'Tibbe | Automation, websites and apps for SMEs', description: 'Less retyping and searching. Tibbe connects systems and builds websites and apps for SMEs where work runs across several teams.' },
    automatisering: { title: 'Automation & AI for SMEs | Tibbe', description: 'Automate recurring work and connect your systems. Tibbe helps with data handover, tasks and document processing. Talk through your process.' },
    webdevelopment: { title: 'Websites that move enquiries forward | Tibbe', description: 'A clear website, focused forms and a connection to your workflow. Tibbe builds websites for SMEs with several teams.' },
    appdevelopment: { title: 'Custom web apps and client portals | Tibbe', description: 'Bring files, tasks and documents together. Tibbe builds web apps and portals for staff and clients. Talk through what your team needs.' },
    kennismaken: BOOKING_OPEN
      ? { title: 'Book an intro call | Tibbe', description: 'Talk to Kylian about where work gets stuck. Pick a time for an intro call about automation, your website or an app.' }
      : { title: 'Get in touch with Tibbe | Tibbe', description: 'Tell Kylian which work comes back every week. Email about automation, your website or an app.' },
  },
  work: {
    label: 'Work',
    title: ['Built', 'by Tibbe.'],
    visit: 'Visit the site',
  },
  home: {
    hero: {
      label: 'Automation · Web development · App development',
      lines: ['Less retyping.', 'Work that keeps moving.'],
      intro: 'For SMEs where work runs across several teams and systems. Tibbe automates the handover and builds websites and apps that bring enquiries, files and tasks together.',
      link: { label: 'See what we build', href: '#oplossingen' },
      helper: 'Tell us where work gets stuck. We’ll look at where you can start.',
    },
    solutions: {
      title: 'What is holding your team back?',
      items: [
        { title: 'Automation & AI', copy: 'Your team enters the same data in several places. We connect systems and automate recurring steps.', link: 'Explore automation', href: routes.automatisering.en },
        { title: 'Web development', copy: 'Your website brings in enquiries, but your team has to sort and forward them. We build websites that ask for the right information and pass it on.', link: 'Explore web development', href: routes.webdevelopment.en },
        { title: 'App development', copy: 'Documents sit in folders, tasks in Excel and updates in email. We build an app or portal where staff and clients can move forward.', link: 'Explore app development', href: routes.appdevelopment.en },
      ],
    },
    process: {
      label: 'Illustrative example',
      title: 'From enquiry to follow-up.',
      intro: 'An enquiry comes in. The details go to your CRM, a task goes to the right colleague and a draft reply is ready for review.',
      steps: ['Enquiry received', 'Details and task passed on', 'Reply reviewed'],
      caption: 'Sample process. We check up front which steps and integrations are possible.',
    },
    approach: {
      label: 'Nice to meet you, I’m Kylian.',
      title: 'Process first. Then software.',
      intro: 'Show us how the work runs today. We start where someone copies data, waits for an answer or searches for information.',
      steps: [
        { title: 'Pin down the bottleneck', copy: 'We map the people, systems and exceptions. Together we choose what the first version should solve.' },
        { title: 'Build and test', copy: 'We build the solution and test it with the people who use it. Including the cases where something is missing or goes wrong.' },
        { title: 'Ready for daily use', copy: 'Before going live, we agree on access, maintenance and further development.' },
      ],
    },
    faq: [
      ['Can you connect to our existing systems?', 'We look at which data is available and how your systems can connect. Then we decide what we can link, adapt or need to build new.'],
      ['Do we have to change our whole process at once?', 'We start with one clearly defined problem. That way we can check the solution works before we expand.'],
      ['When do you use AI?', 'When the task calls for it, for example processing text or preparing replies. Fixed process steps can often be handled with regular automation. We decide up front which checks are needed.'],
      ['What does a project cost?', 'That depends on the features, integrations and maintenance. First we make clear what needs to be built. Then you get a proposal with scope and cost.'],
    ],
    closing: {
      title: 'Where does work get stuck?',
      copy: 'In an intro call we talk through the process, the systems involved and what you want to improve.',
    },
  },
  services: {
    automatisering: {
      hero: {
        label: 'Automation & AI',
        title: 'The same data. Not the same work every time.',
        intro: 'From enquiry to CRM, from approval to planning, from document to file. Tibbe connects the steps your team now handles by hand.',
        helper: 'Start with one recurring process.',
      },
      recognition: {
        title: 'How often does the same information pass through someone’s hands?',
        copy: 'One colleague copies an enquiry. Another updates the planning. Then someone has to check it all adds up. Every handover is a chance for work to stall.',
        points: [
          'Data is entered again in your CRM, planning or admin.',
          'Approvals and exceptions get lost between emails.',
          'Your team sorts through documents before it can move on.',
        ],
      },
      build: {
        title: 'Make the next step part of the process.',
        items: [
          { title: 'Connecting systems', copy: 'Passing data between the systems you use, with clear agreements on which source leads.' },
          { title: 'Tasks and approvals', copy: 'Routing work to the right person. With a visible status and a path for exceptions.' },
          { title: 'Processing documents and messages', copy: 'Preparing information from documents or messages for further processing. With AI and a human check where needed.' },
        ],
      },
      example: {
        label: 'Illustrative example',
        title: 'An enquiry doesn’t need a tour of three inboxes.',
        copy: 'The enquiry comes in through your website. The details are checked and passed on. The responsible colleague gets a task. If information is missing, that shows up before the process continues.',
        flow: ['Receive', 'Check', 'Pass on', 'Follow up'],
        caption: 'The exact steps depend on your systems and working agreements.',
      },
      extra: {
        title: 'Also agree on what happens when things go wrong.',
        copy: 'An integration can fail. Data can be missing. We decide up front which alerts are needed, who picks up exceptions and how you can check the processing.',
      },
      steps: {
        title: 'Start where the most manual work is.',
        items: [
          { title: 'Map it', copy: 'Which steps repeat, who does them and where do errors occur?' },
          { title: 'Scope it', copy: 'Which handover do we tackle first and how do we judge the result?' },
          { title: 'Test it', copy: 'Does it also work with duplicate data, missing fields and exceptions?' },
          { title: 'Run it', copy: 'Who keeps an eye on it and how are changes managed?' },
        ],
      },
      faq: [
        ['Is automation the same as AI?', 'No. Fixed rules and data handover often don’t need AI. We use AI when the task benefits from it, and decide how the outcome is checked.'],
        ['Can you connect our CRM or ERP?', 'We look into that based on the available integration options, permissions and data. We only promise an integration after checking it is feasible.'],
        ['Can our team stay in control?', 'Together we decide which steps can run automatically and where someone has to check or approve.'],
        ['How do we know it pays off?', 'Up front we choose what to compare, such as processing time, manual steps or rework. That way we judge the solution on the process you want to improve.'],
      ],
      closing: { title: 'What work comes back every week?', copy: 'Show us what your team does by hand today. We’ll discuss which step you can automate.' },
    },
    webdevelopment: {
      hero: {
        label: 'Web development',
        title: 'A better website. For the work behind it, too.',
        intro: 'Make your offer clear, help visitors send the right enquiry and give your team the information to follow it up.',
        helper: 'Talk through your current website and what it should deliver.',
      },
      recognition: {
        title: 'An enquiry is only the start.',
        copy: 'If a visitor doesn’t know which service fits, a vague question comes in. If the form asks too little, your team still has to call. And if everything lands in one inbox, the sorting starts after that.',
      },
      build: {
        title: 'From a clear offer to a usable enquiry.',
        items: [
          { title: 'Structure and content', copy: 'Pages that make clear what you do, who it is for and what step the visitor can take.' },
          { title: 'Design and development', copy: 'A website built from your brand, with care for readability, mobile use and loading speed.' },
          { title: 'Forms and integrations', copy: 'Focused questions and a fitting handover to your CRM or workflow, matched to the systems available.' },
        ],
      },
      example: {
        label: 'Illustrative example',
        title: 'Your team gets more than a name and an email address.',
        copy: 'The visitor picks a service and describes the situation. The form asks for the details needed. The enquiry reaches the right colleague with that context.',
        flow: ['Pick a service', 'Describe the situation', 'Pass on the enquiry'],
      },
      extra: {
        title: 'Improve what works. Rebuild where needed.',
        copy: 'We review your current content, technology and enquiry route. Then we decide which parts stay useful and where a new approach is needed.',
      },
      faq: [
        ['Can you improve our current website?', 'Yes. First we find where the problem is: in the content, design, technology or follow-up. Then we decide whether adjusting or rebuilding is the best route.'],
        ['Can we edit content ourselves?', 'If needed, we include management through a CMS in the scope. We agree which parts your team can manage itself.'],
        ['Do you take search visibility into account?', 'We include page structure, metadata and technical indexability in the build agreements. When replacing a site, we map existing URLs and make a redirect plan. Search rankings are not guaranteed.'],
        ['Can forms go to our CRM?', 'That depends on the integration options available. We check this up front and agree which data is sent and how errors are handled.'],
      ],
      closing: { title: 'Where does your website stop helping?', copy: 'At explaining your offer, at the enquiry or at the follow-up? Let’s look at that route together.' },
    },
    appdevelopment: {
      hero: {
        label: 'App development',
        title: 'The file, the task and the next step. In one place.',
        intro: 'Tibbe builds web apps and portals for work that is now spread across Excel, email and loose folders. For your staff, your clients or both.',
        helper: 'Start with the people who will use it every day.',
      },
      recognition: {
        title: 'How much does someone have to search before work can move on?',
        copy: 'The latest version of a document. The status of a request. The colleague who has to approve. When that information is scattered, your team keeps asking and forwarding.',
      },
      build: {
        title: 'A dedicated place for your workflow.',
        items: [
          { title: 'Client portals', copy: 'A place where clients can submit information, view documents and follow the progress of their request.' },
          { title: 'Internal apps', copy: 'Tasks, files and working agreements together, with the data a staff member needs to move forward.' },
          { title: 'File and document environments', copy: 'Documents and statuses linked to a client, project or object. With access rights that fit the users.' },
        ],
      },
      example: {
        label: 'Concept · Installatiedossier',
        title: 'One installation. Its file alongside.',
        copy: 'This concept brings documents, inspections and maintenance together in one portal. It shows how information around an object can be organised.',
        caption: 'Concept presentation; not a verified client result.',
        link: { label: 'View the concept', href: 'https://installatiedossier.nl' },
      },
      extra: {
        title: 'Daily tasks first. Then the features.',
        copy: 'We map who uses the app and what that person needs to be able to do. Then we design the key actions and decide which features belong in the first version.',
        points: [
          { title: 'Roles', copy: 'Who may view or change which information?' },
          { title: 'Data', copy: 'Which information comes from existing systems?' },
          { title: 'Use', copy: 'What has to work on desktop, tablet and mobile?' },
        ],
      },
      faq: [
        ['What kind of apps do you build?', 'This service focuses on web apps and portals you use in a browser. If your needs call for specific phone features or app store distribution, we first look at which technology and expertise are needed.'],
        ['Do we need to replace our existing system?', 'Not automatically. Often what’s missing is a good interface for staff or clients. We look at what we can connect and where a new component is needed.'],
        ['Can clients and staff use the same app?', 'Yes, if the features and access rights are set up for it. We decide per role which information and actions are available.'],
        ['Who maintains the app after delivery?', 'We agree on that up front. Think of user management, updates, hosting and fixing bugs. Maintenance is an explicit part of the proposal.'],
      ],
      closing: { title: 'What overview is your team missing?', copy: 'Show us how files, tasks and updates are tracked today. We’ll discuss what one app could improve.' },
    },
  },
  sectionTitles: { build: 'What we build', example: 'Example', steps: 'Approach', faq: 'Frequently asked questions' },
  kennismaken: {
    label: 'Book a call',
    title: 'Show us where work gets stuck.',
    intro: 'Book a call with Kylian. We talk about how things run now, which systems you use and what you want to improve. You don’t need a worked-out plan.',
    agendaTitle: 'What we’ll discuss.',
    agenda: [
      'Where your team loses time or has to redo work.',
      'Which people and systems are involved in the process.',
      'Whether and how Tibbe can help.',
    ],
    planner: {
      title: 'Pick a time that suits you.',
      copy: 'Select an available date and time in the calendar below.',
      privacyBefore: 'You book through Calendly. Read how we handle your data in our ',
      privacyLink: 'privacy policy (Dutch)',
      gateCopy: 'Open the scheduler to see available times.',
      gateButton: 'Open the scheduler',
      direct: 'Book directly on Calendly',
      loading: 'Loading available times.',
      error: 'The calendar can’t load right now. Open Calendly directly or email Kylian to arrange a time.',
      noTime: 'No suitable time? Email Kylian.',
      unavailable: 'Online booking isn’t open yet. Email Kylian and we’ll find a time together.',
    },
    alt: {
      title: 'Prefer to explain first?',
      copy: 'Send a short email about what you’re running into. A link to your website or a description of the process is enough.',
    },
  },
}

export const copy: Record<Locale, SiteCopy> = { nl, en }
export const getCopy = (locale: Locale) => copy[locale]
export const homeAnchor = anchor

/** Alternates for metadata: canonical plus hreflang for both languages. */
export function alternates(page: PageKey, locale: Locale) {
  return {
    canonical: routes[page][locale],
    languages: { 'nl-NL': routes[page].nl, en: routes[page].en, 'x-default': routes[page].nl },
  }
}
