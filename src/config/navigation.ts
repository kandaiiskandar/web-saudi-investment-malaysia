import type { NavEntry } from './types'

/**
 * Single source of every navigation target on the homepage (Rev 2 brief §1.1, §6.3).
 * Menu order is fixed by the brief: About, Investments, Approach, Insights, Gallery, Contact.
 *
 * Only the homepage exists yet, so the six pages are 'planned': they render as inactive text
 * (never dead links). To activate one: build the page, then change its status to 'live'.
 * The prerender validator rejects any rendered internal link whose target file does not exist.
 */

const page = (id: string, label: string): NavEntry => ({
  id,
  label,
  target: { kind: 'page', href: `/${id}/`, status: 'planned' },
})

export const about = page('about', 'About')
export const investments = page('investments', 'Investments')
export const approach = page('approach', 'Approach')
export const insights = page('insights', 'Insights')
export const gallery = page('gallery', 'Gallery')
export const contact = page('contact', 'Contact')

export const headerNav: NavEntry[] = [about, investments, approach, insights, gallery, contact]

/**
 * In-page stand-ins until the Contact and Approach pages exist: the header "Get in Touch"
 * and the hero's primary button scroll to the closing invitation; "How We Work" scrolls to
 * the Our work strip. Switch these to the pages when they go live.
 */
export const getInTouch: NavEntry = { id: 'get-in-touch', label: 'Get in Touch', target: { kind: 'anchor', href: '#contact', status: 'live' } }
export const toContactSection = (label: string): NavEntry => ({ id: 'cta-contact', label, target: { kind: 'anchor', href: '#contact', status: 'live' } })
export const toOurWork = (label: string): NavEntry => ({ id: 'cta-our-work', label, target: { kind: 'anchor', href: '#our-work', status: 'live' } })

export const footerNav: NavEntry[] = headerNav
