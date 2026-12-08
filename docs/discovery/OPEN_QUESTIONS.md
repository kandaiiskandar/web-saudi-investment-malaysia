# Open Questions for the Client

Grouped by priority. Items marked **Blocker** must be answered before the homepage can go live with real content; placeholders can be used during development.

## A. Entity and legal (Blockers)

1. What is the Malaysian legal entity name and SSM registration number (e.g. "… Sdn. Bhd.")?
2. What is its relationship to Saudi Investment Group (branch, subsidiary, affiliate, licensee, representative office)? May the site say so?
3. Display name to use consistently: "Saudi Investment Group", "Saudi Investment Group Malaysia", "SIG Malaysia", or other?
4. Does the Malaysian entity hold any Securities Commission Malaysia / Bank Negara licence? If not, the About Us wording "offers … investment strategies to investors" and "assets under management" may need rewording. Please have counsel confirm.
5. Which About Us claims apply to the Malaysian entity: "leading global investment vehicle", AUM sectors, "Founded in 2014", "evolved from a private equity firm to a diversified asset management company"?
6. Copyright line: which entity name, and should the year be current?

## B. Contact details (Blocker)

7. Malaysian office address (or should the Jeddah head office be shown, clearly labelled as Saudi HQ)?
8. Malaysian phone number and email. Which email domain is current: `info@sig.world` (footer) or `info@saudiinvestmentgroup.com` (careers)? Should a `@saudiinvestmentgroupmalaysia.com` address be used?
9. Do you want a contact form on the homepage now, or only an email link until Phase 2?

## C. Content

10. Which sector list is canonical for Malaysia? The source has three different lists (home 12, thesis 11, services 12+). See `CONTENT_INVENTORY.md` §4.
11. May we lightly copy‑edit obvious errors (e.g. "easily meltdown", "Frontier workers", duplicated paragraphs) or must text stay verbatim?
12. "READ MORE" currently points to a 404. Until Phase 2, should it be hidden, inactive, or scroll to a homepage section?
13. Are there a mission/vision statement or Malaysia‑specific achievements to add? (None exists on the source.)
14. Should the homepage say anything about Malaysia/ASEAN focus? Only if you supply the wording.

## D. Brand and assets

15. Can you supply the **original logo master** (SVG/AI/EPS or PNG ≥ 1400 px wide)? The brief mentions a supplied logo, but none was received; the 350 × 90 px web PNG was used for analysis.
16. Is there a reversed (white) logo for dark backgrounds?
17. May a favicon be made from the circular emblem (cropped, not altered)?
18. Do you hold licences for the original photos and videos (hero globe video, Riyadh tower, pen, glass globe, puzzle, businessman, leaves)? If not, we will propose licensed replacements.
19. Keep the Saudi skyline (Kingdom Centre) image, or replace it with a Malaysian/neutral image?
20. Keep autoplay background videos, or switch to still images for speed (recommended on mobile)?

## E. Navigation and scope

21. In Phase 1, should inactive nav items be shown as "coming soon" (non‑clickable), or should they scroll to the matching homepage section?
22. Drop the header webmail link and the Google Translate widget? (Recommended.)
23. Is Bahasa Malaysia (or Arabic) needed in a future phase?
24. Executive team: which people, titles and photos may appear on the Malaysian site, with their consent?

## F. Technical / deployment

25. Please confirm in Hostinger hPanel which branch auto‑deploys (we believe `main`) and that pushing a feature branch will not deploy.
26. Canonical host: `saudiinvestmentgroupmalaysia.com` or `www.saudiinvestmentgroupmalaysia.com`?
27. Analytics (e.g. Google Analytics / Plausible) required? This affects the privacy policy and cookie notice.
28. Should the current Hello World page be set to `noindex` until the new homepage launches?
