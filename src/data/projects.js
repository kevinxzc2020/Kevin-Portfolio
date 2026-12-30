// The seven products on the page, in the order they appear
const senyu = {
  id: 'senyu',
  name: 'SenYu',
  note: 'My badminton marketplace, in development.',
  lead: 'A peer-to-peer marketplace for secondhand badminton rackets. I created it and build all of it myself, from the storefront and APIs to payments and administration.',
  points: [
    'Order flows for self-arranged, Stripe-managed, and platform-inspected trades.',
    'Checkout, seller payouts, and membership workflows integrated with Stripe.',
    'Claude-powered listing tools, recommendations, search, and dispute support.',
    'Real-time messaging, refunds, and marketplace administration.',
  ],
  built: 'React, Node.js, MongoDB, Stripe, Socket.IO, and Claude AI',
  href: 'https://senyubadminton.com',
  place: 'SenYu',
  scene: {
    paint: 'butter',
    pose: 'low',
    desk: { src: '/senyu-verified-desktop.webp', w: 2000, tone: '#fbfaf3', alt: 'SenYu’s Verified Trade page: Sell with confidence. Buy with peace of mind.' },
    phone: { src: '/senyu-mobile.webp', bar: '#fbfaf3', alt: 'SenYu’s home page on a phone' },
  },
}

const clocodile = {
  id: 'clocodile',
  name: 'Clocodile',
  note: 'The booking site for my private car service. Live.',
  lead: 'I own the business, built the site, and run both day to day. It brings in revenue.',
  points: [
    'Bookings, driver applications, and customer reviews.',
    'A multilingual website and an administration dashboard for daily operations.',
  ],
  built: 'Next.js, TypeScript, and Supabase',
  href: 'https://clocoexp.com',
  place: 'Clocodile',
  scene: {
    paint: 'slate',
    desk: { src: '/clocodile-desktop.webp', to: 56.6, tone: '#123a63', alt: 'Clocodile home page: Private rides in Orlando' },
    phone: { src: '/clocodile-mobile.webp', to: 43.7, bar: '#fff', alt: 'Clocodile on a phone, with the ride price form' },
  },
}

const store = {
  id: 'store',
  name: 'National Supplys',
  note: 'My employer’s online store. Live.',
  lead: 'The online store of National Supplys Co., where I’m an engineer. I work on it full stack, from the Next.js storefront to the Medusa admin behind it.',
  points: [
    'Stripe membership flows across storefront and admin, including checkout, trials, self-service cancellation, and account sync.',
    'Admin tools for draft orders, store credit, a customer inbox, discount rules, email campaigns, and analytics.',
    'ShipStation live shipping rates and Google Merchant sync.',
    'Migration tooling that moves a Shopify store to Medusa.',
  ],
  built: 'Next.js, Medusa, Node.js, TypeScript, and Stripe',
  href: 'https://www.nationalsupplys.com/',
  place: 'the store',
  scene: {
    paint: 'blush',
    desk: { src: '/store-desktop.webp', to: 46.6, tone: '#fff', alt: 'National Supply Co. online store, paint spray gun category' },
    phone: { src: '/store-mobile.webp', to: 44.5, bar: '#ff3520', alt: 'The same category on a phone' },
  },
}

const evocoat = {
  id: 'evocoat',
  name: 'EvoCoat',
  note: 'My employer’s paint color app.',
  lead: 'Made at National Supplys Co. I rebuilt EvoCoat’s web platform as a mobile app in Flutter: color search, formulas, toner pricing, mixing calculations, and label printing.',
  points: [
    'Connected a spectrometer over Wi-Fi and matched its color readings to existing formulas.',
    'Shipped iOS release builds through Codemagic, TestFlight, and App Store Connect.',
  ],
  built: 'Flutter and Dart',
  scene: {
    paint: 'lake',
    pose: 'trio',
    phone: { src: '/evocoat-formula.webp', to: 20, bar: '#18344b', alt: 'EvoCoat color formula with its variants' },
    left: { src: '/evocoat-signin.webp', alt: 'EvoCoat sign-in screen' },
    right: { src: '/evocoat-toners.webp', to: 20, bar: '#18344b', alt: 'EvoCoat toner weights and mixing volume' },
  },
}

const picopico = {
  id: 'picopico',
  name: 'PicoPico',
  note: 'A club website for a client, in development.',
  lead: 'The website of a pickleball and badminton club, built full stack, with a public preview.',
  points: [
    'Court booking, memberships with QR member cards, and events with waiting lists.',
    'An installable staff app for front-desk operations, with role-based access.',
  ],
  built: 'Next.js, TypeScript, PostgreSQL, Drizzle, Tailwind CSS, and Three.js',
  href: 'https://pico-pico-nine.vercel.app',
  place: 'the preview',
  scene: {
    paint: 'court',
    desk: { src: '/pico-desktop.webp', to: 48.4, tone: '#454843', alt: 'PicoPico home page: an aerial view of the courts with the words Play. Relax. Enjoy.' },
    phone: { src: '/pico-mobile.webp', to: 49.7, bar: '#3c3f38', alt: 'PicoPico’s home page on a phone' },
  },
}

const miyaji = {
  id: 'miyaji',
  name: 'Miyaji Sushi & Hibachi',
  note: 'A restaurant website, made as a demo. Live.',
  lead: 'I designed and developed it, with online pickup ordering.',
  points: [
    'An ink-brush visual design with a seasonal menu, omakase, sushi bar, and hibachi sections.',
    'A full menu page and a pickup ordering flow with a cart.',
    'Structured restaurant data for search, and a responsive layout.',
  ],
  built: 'HTML5, CSS3, and JavaScript, and hosted on Vercel',
  href: 'https://miyaji-sushi-demo.vercel.app/',
  place: 'the demo',
  scene: {
    paint: 'rice',
    desk: { src: '/miyaji-desktop.webp', to: 48.7, tone: '#ebeae4', alt: 'Miyaji Sushi & Hibachi home page: a piece of sushi on a broad stroke of black ink' },
    phone: { src: '/miyaji-mobile.webp', to: 49.7, bar: '#eceae5', alt: 'Miyaji’s home page on a phone' },
  },
}

const threeH = {
  id: 'threeh',
  name: '3H Pharmaceuticals',
  note: 'My previous employer’s website. Live.',
  lead: 'The company’s corporate website, built and launched on Shopify between May and August 2026 to replace its old Wix site.',
  points: [
    'I designed the page layouts and built custom Liquid templates, without third-party themes or apps.',
    'The website remains live and is operated by the company.',
  ],
  built: 'Shopify, Liquid, HTML5, CSS3, and JavaScript',
  href: 'https://3h.life',
  place: '3h.life',
  scene: {
    paint: 'coral',
    desk: { src: '/3h-desktop.webp', to: 45.6, tone: '#fff', alt: '3H Pharmaceuticals home page: red gummies on a deep blue surface' },
    phone: { src: '/3h-mobile.webp', to: 41.2, bar: '#fff', alt: '3H’s home page on a phone' },
  },
}

export const projects = [senyu, clocodile, store, evocoat, picopico, miyaji, threeH]
