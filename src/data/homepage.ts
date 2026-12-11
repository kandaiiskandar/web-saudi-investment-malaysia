import type { Approval, Governed } from '../config/types'
import { OWNER_APPROVAL_2026_12_11 } from '../config/ownerApproval'

/**
 * Homepage copy from "SIG Malaysia — Website content proposal", Rev 2 (11 December 2026),
 * section 02 (Home) and 6.3 (Footer), supplied by the project owner in the project chat on
 * 2026-12-11. Text is reproduced exactly; nothing is added beyond eyebrow labels that reuse
 * the brief's own section names.
 *
 * Status: APPROVED by the owner on 2026-12-11 ("approve all"). Originally pending: The brief is an "English master copy for review": §1.3 says the project
 * lead presents the name, logo treatment, mandate wording and homepage preview to Sheikh for
 * approval. Until that approval is recorded here (approvedBy / approvedOn / evidence), the
 * production build is blocked by the release gate and only the local preview can be built.
 */

const BRIEF = (section: string) => `SIG_Malaysia_Website_Brief_Rev2.pdf §${section} (11 Dec 2026)`
/** Approved by the owner on 2026-12-11 ("approve all"); see OWNER_APPROVAL_2026_12_11. */
const approved = (matrixId: string, note: string): Approval => ({ ...OWNER_APPROVAL_2026_12_11, matrixId, note })
const REVIEW_NOTE = 'Rev 2 brief copy; awaiting Sheikh approval of the homepage preview (brief §1.3).'

/** Working name for the private preview (brief §1.3). */
export const WORKING_NAME = 'SIG Malaysia'

export interface CtaLink {
  label: string
  /** Brief destination page. */
  page: 'About' | 'Approach' | 'Contact'
}

export const hero: Governed<{ eyebrow: string; title: string; titleEmphasis: string; intro: string; primary: CtaLink; secondary: CtaLink }> = {
  value: {
    eyebrow: WORKING_NAME,
    title: 'Supporting Saudi Investment Group in ',
    titleEmphasis: 'Malaysia',
    intro:
      'We help Saudi Investment Group understand Malaysian opportunities. We meet local businesses, gather the facts behind their proposals and coordinate the next steps when SIG wishes to take a closer look.',
    primary: { label: 'Introduce an Opportunity', page: 'Contact' },
    secondary: { label: 'How We Work', page: 'Approach' },
  },
  approval: approved('H-01', REVIEW_NOTE),
  source: BRIEF('2.1'),
}

export const aboutTeam: Governed<{ eyebrow: string; title: string; titleEmphasis: string; text: string; link: CtaLink }> = {
  value: {
    eyebrow: 'About the team',
    title: 'A local point of contact for ',
    titleEmphasis: 'Malaysian businesses',
    text: 'If you have a project to introduce, our team can help you explain what you are building, how far it has progressed and what you are seeking from SIG. We prepare a concise brief so the group can decide whether to explore it further.',
    link: { label: 'Meet SIG Malaysia', page: 'About' },
  },
  approval: approved('H-02', REVIEW_NOTE),
  source: BRIEF('2.2'),
}

export interface WorkFunction {
  id: string
  title: string
  text: string
}

/** Replaces the group's statistics strip (brief §1.2). */
export const ourWork: Governed<{ heading: string; items: WorkFunction[] }> = {
  value: {
    heading: 'Our work in Malaysia',
    items: [
      { id: 'research', title: 'Research', text: 'We check the project background and identify questions that need a local answer.' },
      { id: 'introductions', title: 'Introductions', text: 'We bring the project owner and relevant technical or commercial contacts into the conversation.' },
      { id: 'site-visits', title: 'Site visits', text: 'We arrange access, prepare the agenda and bring together the people who know the site.' },
      { id: 'follow-up', title: 'Follow-up', text: 'We record outstanding questions and coordinate responses with the project team.' },
    ],
  },
  approval: approved('H-03', REVIEW_NOTE),
  source: BRIEF('2.3'),
}

export const closing: Governed<{ eyebrow: string; title: string; titleEmphasis: string; titleEnd: string; text: string; button: CtaLink }> = {
  value: {
    eyebrow: 'Get in Touch',
    title: 'Have a ',
    titleEmphasis: 'Malaysian',
    titleEnd: ' project to introduce?',
    text: 'Tell us where the project is based, who is leading it and what kind of partnership you have in mind.',
    button: { label: 'Contact the Malaysia Team', page: 'Contact' },
  },
  approval: approved('H-04', REVIEW_NOTE),
  source: BRIEF('2.4'),
}

export const footerDescription: Governed<string> = {
  value:
    'SIG Malaysia supports Saudi Investment Group through local research, project introductions and coordination with Malaysian partners.',
  approval: approved('H-05', REVIEW_NOTE),
  source: BRIEF('6.3'),
}

/** Working name used in the header logo alt text and footer copyright (brief §1.3). */
export const workingName: Governed<string> = {
  value: WORKING_NAME,
  approval: approved('H-06', 'Proposed working name for the private preview; Sheikh approves the final name and logo treatment (brief §1.3).'),
  source: BRIEF('1.3'),
}

/** Group website, linked from the footer (brief §6.3, §6.4). */
export const GROUP_SITE = { label: 'Saudi Investment Group', href: 'https://saudiinvestment.group/' } as const
