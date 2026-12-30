import { projects } from './projects'

/* What stands in front of the wall, one scene for every stretch of text on the left.
   `desk` is the page on the screen (its picture is 1600 pixels wide unless `w` says otherwise, and there is a
   copy of 1080 for small screens), `phone` the page or app on the phone, `bar` the colour a website gives the
   phone's status area (app captures already include it), `to` how far the page scrolls on while its text is read,
   in percent of the picture's height. */
export const scenes = [
  {
    id: 'hero',
    paint: 'sage',
    desk: { src: '/senyu-desktop.webp', w: 2000, href: '#senyu', tone: '#fbfaf3', alt: 'SenYu home page: Find your racket. Own your game.' },
    phone: { src: '/evocoat-signin.webp', href: '#evocoat', alt: 'EvoCoat mobile app, sign-in screen' },
  },
  ...projects.map(p => ({ id: p.id, href: p.href, ...p.scene })),
  { id: 'about', paint: 'sand', pose: 'person' },
]
