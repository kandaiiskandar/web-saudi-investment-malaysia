import type { Approval, ReleaseCategory } from '../config/types'
import { copyrightHolder, displayName, legalName, relationshipWording, shortName, tagline } from '../config/site'
import { aboutUs, investmentStrategy } from '../data/company'
import { sectorIconsApproval, sectorsApproval } from '../data/investmentSectors'
import { malaysianContact, saudiHeadquarters } from '../data/contact'
import { pageDescription, pageTitle, socialImageAlt, structuredDataApproval } from '../config/seo'
import { allImageSlots, favicon, logo, socialImage } from '../config/images'
import { aboutTeam, closing, footerDescription, hero, ourWork, workingName } from '../data/homepage'

export interface ReleaseItem {
  id: string
  category: ReleaseCategory
  label: string
  /** Read straight from the typed config/data object. `undefined` is treated as not approved. */
  approval: Approval | undefined
}

/**
 * Every governed item that must be approved before a production build may succeed.
 * Built directly from the typed configuration and content data — not from rendered HTML.
 */
export function getReleaseManifest(): ReleaseItem[] {
  return [
    // Rev 2 homepage copy (brief 11 Dec 2026) — pending Sheikh approval (brief §1.3).
    { id: 'home-working-name', category: 'corporate-display-name', label: 'Working name "SIG Malaysia" (logo alt, footer)', approval: workingName.approval },
    { id: 'home-hero', category: 'corporate-identity-relationship', label: 'Homepage hero (support role, intro, buttons)', approval: hero.approval },
    { id: 'home-about-team', category: 'about-us', label: 'Homepage: About the team', approval: aboutTeam.approval },
    { id: 'home-our-work', category: 'investment-strategy', label: 'Homepage: Our work in Malaysia (four functions)', approval: ourWork.approval },
    { id: 'home-closing', category: 'contact-information', label: 'Homepage: closing invitation', approval: closing.approval },
    { id: 'home-footer-description', category: 'about-us', label: 'Footer standing description', approval: footerDescription.approval },
    { id: 'display-name', category: 'corporate-display-name', label: 'Display name (H1, title, logo alt, JSON-LD)', approval: displayName.approval },
    { id: 'short-name', category: 'corporate-display-name', label: 'Short name "SIG"', approval: shortName.approval },
    { id: 'tagline', category: 'corporate-display-name', label: 'Tagline', approval: tagline.approval },
    { id: 'legal-name', category: 'corporate-identity-relationship', label: 'Malaysian legal entity name', approval: legalName.approval },
    { id: 'relationship', category: 'corporate-identity-relationship', label: 'Saudi–Malaysia relationship wording', approval: relationshipWording.approval },
    ...aboutUs.map((block, i) => ({
      id: `about-p${i + 1}`,
      category: 'about-us' as const,
      label: `About Us paragraph ${i + 1}`,
      approval: block.approval,
    })),
    { id: 'strategy', category: 'investment-strategy', label: 'Investment Strategy text and focus list', approval: investmentStrategy.approval },
    { id: 'sectors', category: 'investment-sectors', label: '12 investment sectors (applicability to Malaysia)', approval: sectorsApproval },
    { id: 'sector-icons', category: 'investment-sectors', label: 'Replacement sector icons', approval: sectorIconsApproval },
    { id: 'saudi-hq', category: 'contact-information', label: 'Saudi HQ address in footer', approval: saudiHeadquarters.approval },
    { id: 'malaysian-contact', category: 'contact-information', label: 'Malaysian contact details', approval: malaysianContact.approval },
    { id: 'copyright-holder', category: 'copyright-holder', label: 'Copyright holder', approval: copyrightHolder.approval },
    { id: 'meta-title', category: 'metadata-claims', label: 'Page title', approval: pageTitle.approval },
    { id: 'meta-description', category: 'metadata-claims', label: 'Meta / social description', approval: pageDescription.approval },
    { id: 'social-image-alt', category: 'metadata-claims', label: 'Social image alt text', approval: socialImageAlt.approval },
    { id: 'structured-data', category: 'metadata-claims', label: 'Structured data graph', approval: structuredDataApproval.approval },
    { id: 'logo', category: 'logo', label: 'Logo master + usage', approval: logo.rights.approval },
    { id: 'favicon', category: 'logo', label: 'Favicon', approval: favicon.rights.approval },
    ...allImageSlots.map((slot) => ({
      id: `media-${slot.id}`,
      category: 'media-rights' as const,
      label: `Image rights: ${slot.description}`,
      approval: slot.rights.approval,
    })),
    { id: 'media-social-image', category: 'media-rights', label: 'Image rights: social sharing image', approval: socialImage.rights.approval },
  ]
}
