import type { Approval } from '../config/types'
import type { SectorIconName } from '../components/common/SectorIcon'
import { OWNER_APPROVAL_2026_12_09 } from '../config/ownerApproval'

export interface Sector {
  id: string
  /** Exact original label. No descriptions are added. */
  label: string
  icon: SectorIconName
}

/** C-10 — the 12 sectors from the original homepage, in original order. Pending confirmation for Malaysia. */
export const sectorsApproval: Approval = {
  ...OWNER_APPROVAL_2026_12_09,
  matrixId: 'C-10',
  note: 'Original SIG list; which sectors apply to the Malaysian entity is unconfirmed (OQ 10).',
}

/** C-11 — replacement icons (visual change from the original FontAwesome glyphs). */
export const sectorIconsApproval: Approval = {
  ...OWNER_APPROVAL_2026_12_09,
  matrixId: 'C-11',
  note: 'Lucide (ISC) icons chosen for semantic accuracy; design change awaiting client sign-off.',
}

export const SECTORS_SOURCE = 'discovery:home-invest-in-sectors (saudi-investment-group.com, captured 2026-12-08)'

export const investmentSectors: Sector[] = [
  { id: 'healthcare', label: 'Healthcare', icon: 'stethoscope' },
  { id: 'real-estate', label: 'Real Estate', icon: 'building' },
  { id: 'sports', label: 'Sports', icon: 'trophy' },
  { id: 'marine-oil', label: 'Marine Services & Oil Trading', icon: 'ship' },
  { id: 'technology', label: 'Technology', icon: 'cpu' },
  { id: 'agriculture', label: 'Agriculture', icon: 'wheat' },
  { id: 'renewable-energy', label: 'Renewable Energy', icon: 'wind' },
  { id: 'financial-services', label: 'Financial Services', icon: 'landmark' },
  { id: 'commodities', label: 'Commodities (mainly in physical trading)', icon: 'package' },
  { id: 'food-beverages', label: 'Food & Beverages', icon: 'utensils' },
  { id: 'hospitality', label: 'Hospitality', icon: 'bed-double' },
  { id: 'mines-minerals', label: 'Mines & Minerals', icon: 'pickaxe' },
]
