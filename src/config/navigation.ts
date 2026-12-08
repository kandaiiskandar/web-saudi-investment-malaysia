import type { NavEntry } from './types'

/**
 * Single source of every navigation target on the homepage.
 * To activate a future page: build the page, then change its status from 'planned' to 'live'.
 * The prerender validator rejects any rendered internal link whose target file does not exist.
 */

export const headerNav: NavEntry[] = [
  { id: 'home', label: 'Home', target: { kind: 'page', href: '/', status: 'live' } },
  { id: 'investment-thesis', label: 'Investment Thesis', target: { kind: 'page', href: '/investment-thesis/', status: 'planned' } },
  { id: 'where-we-are', label: 'Where We Are', target: { kind: 'page', href: '/where-we-are/', status: 'planned' } },
  { id: 'executive-team', label: 'Executive Team', target: { kind: 'page', href: '/executive-team/', status: 'planned' } },
  // C-24 / D-13: inactive until Malaysian contact details (C-15) or the Saudi HQ block (C-13) is approved.
  { id: 'contact-us', label: 'Contact Us', target: { kind: 'page', href: '/contact-us/', status: 'planned' } },
]

export const featureCards: NavEntry[] = [
  { id: 'about-sig', label: 'About SIG', target: { kind: 'anchor', href: '#about', status: 'live' } },
  { id: 'investment-thesis', label: 'Investment Thesis', target: { kind: 'page', href: '/investment-thesis/', status: 'planned' } },
  { id: 'where-we-are', label: 'Where We Are', target: { kind: 'page', href: '/where-we-are/', status: 'planned' } },
]

/** Investment Strategy "Read more" — never points at the original 404 URL /investment-strategy/. */
export const readMore: NavEntry = {
  id: 'read-more',
  label: 'Read more',
  target: { kind: 'page', href: '/investment-thesis/', status: 'planned' },
}

export interface FooterGroup {
  id: string
  heading: string
  items: NavEntry[]
}

export const footerNavGroups: FooterGroup[] = [
  {
    id: 'about-sig',
    heading: 'About SIG',
    items: [
      { id: 'home', label: 'Home', target: { kind: 'page', href: '/', status: 'live' } },
      { id: 'about-us', label: 'About Us', target: { kind: 'anchor', href: '#about', status: 'live' } },
    ],
  },
  {
    id: 'the-company',
    heading: 'The Company',
    items: [
      { id: 'careers', label: 'Careers', target: { kind: 'page', href: '/careers/', status: 'planned' } },
      // Target TBD (merge with Executive Team or separate page) — FUTURE_PAGE_ARCHITECTURE.md §1.
      { id: 'leadership-team', label: 'Leadership Team', target: { kind: 'page', href: '/executive-team/', status: 'planned' } },
      { id: 'contact-us', label: 'Contact Us', target: { kind: 'page', href: '/contact-us/', status: 'planned' } },
      { id: 'disclaimer', label: 'Disclaimer', target: { kind: 'page', href: '/disclaimer/', status: 'planned' } },
      { id: 'privacy-policy', label: 'Privacy Policy', target: { kind: 'page', href: '/privacy-policy/', status: 'planned' } },
    ],
  },
  {
    id: 'investment-strategy',
    heading: 'Investment Strategy',
    items: [
      { id: 'investment-strategy', label: 'Investment Strategy', target: { kind: 'page', href: '/investment-thesis/', status: 'planned' } },
      { id: 'sig-services', label: 'SIG Services', target: { kind: 'page', href: '/where-we-are/', status: 'planned' } },
    ],
  },
]
