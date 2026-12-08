import type { Governed } from '../config/types'
import { OWNER_APPROVAL_2026_12_09 } from '../config/ownerApproval'

/**
 * Corporate copy captured verbatim from the original Saudi Investment Group homepage
 * (docs/discovery/content-inventory.json, captured 2026-12-08).
 *
 * Scope: every block below describes the ORIGINAL Saudi Investment Group. None of it is
 * confirmed for the Malaysian entity. All blocks are draft until the client (and, where
 * noted, counsel) approve them — see CONTENT_APPROVAL_MATRIX.md C-05..C-09.
 */

const SRC = (id: string) => `discovery:${id} (saudi-investment-group.com, captured 2026-12-08)`

export interface AboutParagraph {
  /** Leading words shown in bold (the original emphasised the company name). */
  lead?: string
  text: string
}

export interface ScopedBlock<T> extends Governed<T> {
  /** 'sig-global' = describes the original Saudi Investment Group; 'malaysia' = confirmed Malaysian fact. */
  scope: 'sig-global' | 'malaysia'
}

export const aboutUs: ScopedBlock<AboutParagraph>[] = [
  {
    value: {
      lead: 'Saudi Investment Group (SIG)',
      text: ' is a leading global investment vehicle with assets under management in the sectors of healthcare, sports & leisure, real estate (commercial & residential).',
    },
    approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-05', note: '"Leading global" and AUM claims unverified; counsel review (OQ 4, 5).' },
    source: SRC('home-about-p1'),
    scope: 'sig-global',
  },
  {
    value: {
      text: 'SIG offers a range of alternative and traditional investment strategies to investors (institutional and private) around the world.',
    },
    approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-06', note: 'May describe a regulated activity in Malaysia; counsel review.' },
    source: SRC('home-about-p2'),
    scope: 'sig-global',
  },
  {
    value: {
      text: 'Founded in 2014, the Company seeks to provide its investors with risk-adjusted returns in a management structure that closely aligns the interests of investors and managers. SIG has continued to evolve from a dedicated private equity investment firm to a diversified asset management company.',
    },
    approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-07', note: '2014 refers to the Saudi entity.' },
    source: SRC('home-about-p3'),
    scope: 'sig-global',
  },
]

export interface StrategyContent {
  heading: string
  subheading: string
  /** Paragraph lines, rendered with a line break between them (as on the original). */
  lines: string[]
  focus: string[]
}

/** C-08 (paragraph, verbatim incl. "easily meltdown" — copy-edit pending OQ 11) and C-09 (list). */
export const investmentStrategy: ScopedBlock<StrategyContent> = {
  value: {
    heading: 'Investment Strategy',
    subheading: 'The Strategy',
    lines: [
      'SIG’s principals believe that attractive opportunities are found not by slavishly following the latest fashions in investing, but rather by solid due diligence and attention to fundamentals.',
      'Thus, it largely avoided global investment trends that easily meltdown and continues to invest in:',
    ],
    focus: [
      'Healthcare (which in the past had represented and will continue to represent the largest single segment of SIG’s investment portfolio)',
      'Real Estate (residential & commercial)',
    ],
  },
  approval: { ...OWNER_APPROVAL_2026_12_09, matrixId: 'C-08/C-09', note: 'Verbatim; portfolio claim in list item 1 needs approval.' },
  source: `${SRC('home-strategy-p')}; ${SRC('home-strategy-list')}`,
  scope: 'sig-global',
}

/** Wording of the review note that attributes About Us to the original group (D-22). */
export const ABOUT_SCOPE_NOTE =
  'Describes the original Saudi Investment Group (saudi-investment-group.com). Not confirmed for the Malaysian entity.'
