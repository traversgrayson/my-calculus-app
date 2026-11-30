export type HeaderNavLink = {
  href: string
  title: string
  children?: HeaderNavLink[]
}

const headerNavLinks: HeaderNavLink[] = [
  { href: '/', title: 'Home' },
  { href: '/biography', title: 'Biography' },
  { href: '/contact', title: 'Contact' },
  {
    href: '/nccc-resources',
    title: 'NCCC Resources',
    children: [
      { href: '/nccc-resources/lessons', title: 'Lessons' },
      { href: '/nccc-resources/math-warm-ups', title: 'Math Warm-Ups' },
    ],
  },
  { href: '/newtons-method', title: "Newton's Method" },
]

export default headerNavLinks
