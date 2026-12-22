export const site = {
  name: 'Danylo Vasiur',
  role: 'Graphic designer',
  title: 'Danylo Vasiur — Portfolio',
  description: 'Portfolio of graphic designer Danylo Vasiur',
  url: 'https://danylovasiurportfolio.xyz',
  email: 'vasurdana@gmail.com',
  location: 'Krakow, Poland',
  availability: 'Freelance Projects & Full-Time',
} as const

export const nav = [
  { label: 'about', href: '/about-me' },
  { label: 'font', href: '/tatra' },
  { label: 'contacts', href: '/contact-us' },
] as const

export const footerPages = [
  { label: 'home', href: '/' },
  { label: 'about', href: '/about-me' },
] as const

/** `label` is used in running copy, `short` in the lowercase footer list. */
export const socials = [
  { label: 'Instagram', short: 'instagram', href: 'https://www.instagram.com/koty_koty_myszi/' },
  { label: 'Behance', short: 'behance', href: 'https://www.behance.net/daniavasur' },
  {
    label: 'Linked In',
    short: 'linkedin',
    href: 'https://www.linkedin.com/in/danylo-vasiur-7a9604324/',
  },
] as const

export const experience = [
  {
    company: 'Honored agency',
    roles: ['Presentation design', 'no-code web development'],
    note: "Working mostly with film directors and developing pitch-decks, director's treatments and framer based web sites",
    period: '2026 - now',
  },
  {
    company: 'DoGood inc.',
    roles: ['UX/UI'],
    note: 'collaborated with project manager and team lead designing a web site for charity start up',
    period: '2024-2026',
  },
] as const

export type Exhibition = {
  title: string
  place: string
  award?: string
  note: string
  year: string
  href: string
  poster: {
    kind: 'image'
    src: string
    ratio: number
    alt: string
  }
}

export const exhibitions: readonly Exhibition[] = [
  {
    title: 'Plakaton, Admind Agency',
    place: 'Warsaw, Poland',
    note: '10-hour poster design marathon under the theme "Przenikanie" (Interplay) with WATCH DOCS',
    year: '2025',
    href: 'https://plakaton.admindagency.com',
    poster: {
      kind: 'image',
      src: '/media/exhibitions/plakaton-przenikanie.jpg',
      ratio: 0.705,
      alt: 'Przenikanie poster for Plakaton 2025',
    },
  },
  {
    title: 'Taiwan–Korea International Student Poster Design Competition',
    place: 'Kaohsiung & Tainan, Taiwan',
    award: 'Silver Award',
    note: 'poster "Collaboration" exhibited at Kaohsiung Public Library and STUST Library',
    year: '2026',
    href: 'https://www.instagram.com/p/Dg1h_vCn9SN/?img_index=2',
    poster: {
      kind: 'image',
      src: '/media/exhibitions/taiwan-korea-collaboration.jpg',
      ratio: 0.706,
      alt: 'Collaboration poster — Silver Award at Taiwan–Korea International Student Poster Design Competition',
    },
  },
  {
    title: 'Art Poster: Embroidery',
    place: 'Goethe-Institut Gallery, Hong Kong',
    note: 'Exhibited poster "Through the Centuries!" curated by The Ukrainian Society of Hong Kong',
    year: '2026',
    href: 'https://www.instagram.com/p/DcubsNAkqzG/?img_index=10',
    poster: {
      kind: 'image',
      src: '/media/exhibitions/hk-embroidery.jpg',
      ratio: 0.709,
      alt: 'Through the Centuries! poster exhibited at Goethe-Institut Hongkong Gallery',
    },
  },
]
