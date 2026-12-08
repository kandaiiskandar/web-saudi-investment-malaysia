import { SITE_ORIGIN, SITE_URL, LOCALE, displayName, legalName, shortName } from '../config/site'
import { pageDescription, pageTitle } from '../config/seo'
import { logo, socialImage } from '../config/images'
import type { Approval } from '../config/types'
import type { HeadMode } from './renderHead'

/**
 * Organization / WebSite / WebPage JSON-LD (SEO_AEO_GEO_SPECIFICATION.md §5).
 *
 * A field is emitted only when its source value is approved. In draft/development mode
 * draft values for name, alternateName, logo and the page name are also emitted so the
 * structure can be reviewed — never in production. No address, registration, licence,
 * rating, FAQ or parentOrganization is emitted until approved (none are approved).
 */
export function buildStructuredData(mode: HeadMode) {
  const allow = (a: Approval) => a.status === 'approved' || (mode !== 'production' && a.status === 'draft')
  const orgId = `${SITE_ORIGIN}/#organization`
  const siteId = `${SITE_ORIGIN}/#website`

  const organization: Record<string, unknown> = { '@type': 'Organization', '@id': orgId, url: SITE_URL }
  if (allow(displayName.approval)) organization.name = displayName.value
  if (allow(shortName.approval)) organization.alternateName = shortName.value
  if (legalName.value && legalName.approval.status === 'approved') organization.legalName = legalName.value
  if (allow(logo.rights.approval)) {
    organization.logo = { '@type': 'ImageObject', url: `${SITE_ORIGIN}${logo.path}`, width: logo.width, height: logo.height }
  }

  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': siteId,
    url: SITE_URL,
    inLanguage: LOCALE.htmlLang,
    publisher: { '@id': orgId },
  }
  if (allow(displayName.approval)) website.name = displayName.value

  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${SITE_ORIGIN}/#webpage`,
    url: SITE_URL,
    inLanguage: LOCALE.htmlLang,
    isPartOf: { '@id': siteId },
    about: { '@id': orgId },
  }
  if (allow(pageTitle.approval)) webpage.name = pageTitle.value
  if (pageDescription.approval.status === 'approved') webpage.description = pageDescription.value
  if (allow(socialImage.rights.approval)) webpage.primaryImageOfPage = `${SITE_ORIGIN}${socialImage.path}`

  // The pending social image is still referenced in drafts so the tag set can be reviewed.
  if (mode !== 'production' && !webpage.primaryImageOfPage) webpage.primaryImageOfPage = `${SITE_ORIGIN}${socialImage.path}`

  return { '@context': 'https://schema.org', '@graph': [organization, website, webpage] }
}
