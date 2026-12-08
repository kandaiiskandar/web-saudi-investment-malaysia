# AEO & GEO Readiness Audit

AEO = answer‑engine optimisation (featured snippets, voice answers). GEO = generative‑engine optimisation (how AI assistants and AI search summarise an entity). This audit records what the reference site offers and what could help machines understand the new site. **No ranking or AI‑visibility outcome is guaranteed.** No FAQs or facts have been invented.

Checked 2026-12-08.

## Assessment of the reference site

| Criterion | Finding | Rating |
|-----------|---------|--------|
| Clear corporate entity identification | Name appears as "SAUDI INVESTMENT GROUP" (title/logo) and "Saudi Investment Group (SIG)" in copy. No legal entity name, registration number, or jurisdiction stated anywhere | Weak |
| Consistent company naming | Mixed: all‑caps display name, "SIG", "Saudi Investment Group", "the Company", "SAUDI INVESTMENT GROUP (SIG)". Two different email domains (sig.world, saudiinvestmentgroup.com) and a third web domain (saudi-investment-group.com) | Inconsistent |
| Concise factual descriptions | About Us gives founding year (2014), activity (investment vehicle / asset management), sectors. Contains marketing superlatives ("leading global") | Partial |
| Structured corporate information | Address only in footer as line breaks; no `<address>`, no phone, no table of facts | Weak |
| Machine‑readable content | Text is server‑rendered HTML (good). No JSON‑LD, microdata, or Open Graph description | Weak |
| Semantic headings | No H1; generic H2s ("ABOUT US"); "SIG" alone as top heading | Weak |
| Accessible HTML text | Text is real HTML (not images). Zoom disabled; card images lack alt | Partial |
| Clear sector descriptions | Sector names only, no description; three conflicting sector lists across pages | Weak |
| Verified corporate relationships | Bios mention other companies (BAB Holdings, Finergy Petroleum, Ferti World, EZW, etc.) but no formal parent/subsidiary statement. Relationship between the Saudi entity and the Malaysian site is **not stated anywhere** | Missing |
| Structured data | None | Missing |
| Authoritative external profiles (`sameAs`) | No LinkedIn or other social profiles linked | Missing |

## Recommendations for the Malaysian site (subject to client‑confirmed facts)

1. **One canonical entity statement** near the top of the homepage, in plain HTML, e.g. "*[Confirmed legal name]* is *[confirmed relationship]* of Saudi Investment Group, *[confirmed activity]* based in *[confirmed city]*, Malaysia." This needs client input — do not publish until confirmed.
2. **Consistent naming:** pick one display form (e.g. "Saudi Investment Group Malaysia") and one short form ("SIG Malaysia"/"SIG"), use them identically in title, H1, logo alt, JSON‑LD `name`/`alternateName`, footer and copyright.
3. **Make the Saudi/Malaysia relationship explicit** (branch, subsidiary, affiliate, licensee, representative office). AI systems otherwise merge or confuse the two entities, and may attribute the Jeddah address or AUM claims to the Malaysian company.
4. **JSON‑LD `Organization`** (only confirmed fields): `name`, `legalName`, `alternateName`, `url`, `logo`, `description`, `foundingDate` (Malaysian entity), `address` (`PostalAddress`), `email`, `telephone`, `areaServed`, `parentOrganization` (with the Saudi site URL if that relationship is confirmed), `sameAs` (official LinkedIn etc. if they exist). Add `WebSite` and, for the homepage, `WebPage`.
5. **Sector list** as a semantic `<ul>` with one confirmed sentence each (only if the client provides them). Reconcile the three conflicting lists first.
6. **Factual tone:** prefer verifiable facts (year, location, sectors, ticket size if approved) over superlatives. Remove or substantiate "leading global" and AUM wording.
7. **Contact block** in `<address>` with `mailto:`/`tel:` links.
8. **Proper headings:** H1 with the entity name; descriptive H2s ("About Saudi Investment Group Malaysia", "Investment strategy", "Sectors we invest in").
9. **FAQ:** only if the client supplies approved Q&A. None is proposed here.
10. **`llms.txt`** (optional, emerging convention, low cost): a short plain‑text summary of the confirmed entity facts and page list at `/llms.txt`. Benefit is uncertain; treat as optional.
11. **Disclaimer visibility:** a short "This website is for information only and is not an offer…" line in the footer (from the original disclaimer, after legal review) helps answer engines avoid presenting the site as an investment offer.
