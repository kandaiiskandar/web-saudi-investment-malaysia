# Image Audit — Phase 3.1

**Date:** 2026-12-09 · **Auditor:** Claude (local session on the owner's Mac) · **Source folder:** `~/Downloads/web-image-saudi/` (read only — no file was renamed, modified, moved or deleted)

## 1. Summary

All eight files are valid baseline/progressive JPEGs in sRGB, with no alpha channel, no visible watermark and no embedded text other than illegible pseudo-figures on the charts in 03. Every image matches the slot it was intended for, so **the mapping was kept unchanged**.

**Material finding on provenance.** macOS download metadata (`kMDItemWhereFroms`) records every file as downloaded from `https://images.openai.com/static-rsc-4/…` with the referrer `https://chatgpt.com/`. The files therefore came out of a ChatGPT session. That host serves both images that ChatGPT generates and third-party images it shows from web search, so the metadata alone cannot tell which these are. The visual evidence points both ways:

- 01, 02, 03, 05 and 06 show traits typical of AI generation: 1536 × 1024 is a native size of OpenAI's image model (01, 06), 03 has unreadable invented numbers on the charts, and 02 renders a real Riyadh skyline (Kingdom Centre, Al Faisaliah) with invented surrounding buildings.
- 04, 07 and 08 look like conventional stock photography or a stock vector illustration (08 is 2059 × 1456, a typical stock-library export size). If they were found through web search, a third party probably owns them.

No creator, licence, credit, IPTC/XMP rights field or C2PA manifest was found in any file (byte search for `c2pa`, `xmp`, `iptc`, `copyright`, `credit`, `getty`, `istock`, `shutterstock`, `openai`, `dall`, `midjourney`, `firefly`, `rights`: no matches).

**Consequence:** the brief authorises these images for local integration and review only. Their production rights stay **pending** (`C-27`–`C-30` in the typed config), and the release gate keeps blocking `npm run build`. Before release the owner needs, for each file, either (a) confirmation that it was generated in the owner's own ChatGPT account (with the applicable OpenAI terms, and a decision on whether to disclose AI-generated imagery), or (b) a licence from the actual rights holder. If the origin cannot be established, replace the image.

## 2. Inventory

| # | File | Format / MIME | Pixels | Aspect | Size | SHA-256 (first 16) |
|---|------|---------------|--------|--------|-----:|--------------------|
| 01 | `01.jpeg` | JPEG baseline · `image/jpeg` | 1536 × 1024 | 3:2 | 202,271 B | `03caf5af722db03d` |
| 02 | `02.jpeg` | JPEG baseline | 1600 × 900 | 16:9 | 193,207 B | `3fcd8ae311ec3359` |
| 03 | `03.jpeg` | JPEG progressive | 1920 × 1080 | 16:9 | 120,460 B | `a95bed3f07623b37` |
| 04 | `04.jpeg` | JPEG baseline | 2048 × 1152 | 16:9 | 79,141 B | `d423c31e87be6cdb` |
| 05 | `05.jpeg` | JPEG baseline | 900 × 702 | 1.28:1 | 44,045 B | `0f97dc85ddfdebef` |
| 06 | `06.jpeg` | JPEG baseline | 1536 × 1024 | 3:2 | 342,703 B | `b24c789aaa2fc30f` |
| 07 | `07.jpeg` | JPEG progressive | 1920 × 1080 | 16:9 | 220,592 B | `f318de24e3893277` |
| 08 | `08.jpeg` | JPEG progressive | 2059 × 1456 | 1.41:1 | 217,121 B | `71385799b02f496b` |

All: sRGB IEC61966-2.1 profile, 8-bit, 3 components, created on disk 2026-12-09 01:02–01:04 MYT. Full hashes are reproducible with `shasum -a 256 ~/Downloads/web-image-saudi/*`.

## 3. Per-image assessment

| # | Visual content | Quality / artefacts | Watermark / text / branding | Cropping suitability | Colour | Intended slot → verdict |
|---|----------------|--------------------|-----------------------------|----------------------|--------|--------------------------|
| 01 | Night-lit world map on a globe, blue and amber network arcs | Clean, slight noise in black areas; 1536 px wide limits the hero to 1536 px of real detail (upscaled ≈ 1.25× at 1920 px) | None | Good for 12:5 (rows 230–870) and for a 4:3 mobile crop | Deep blue / amber, fits navy palette | Hero → **matches** |
| 02 | Riyadh skyline at dusk, Kingdom Centre in the centre | Good; invented buildings and some smeared detail at full size (typical of AI imagery) | No watermark. **Depicts a real landmark**: implies a Saudi location, acceptable for "About SIG" but a client decision (OQ 19) | 3:2 crop around the tower works | Warm orange sky against navy | About SIG card → **matches** (note landmark) |
| 03 | Hand with pen over printed bar charts, blue grade | Good; chart numbers are illegible pseudo-text, which is fine at card size | Pseudo-figures only; no readable claims | 3:2 crop keeping pen and charts | Monochrome blue, very on-brand | Investment Thesis card → **matches** |
| 04 | Frosted glass globe on dark blue, large negative space left | Very clean | None | 3:2 crop shifted right so the globe sits at ≈ 62 % | Navy / white | Where We Are card → **matches** |
| 05 | Glass jigsaw pieces on blue-grey | Clean but **low resolution (900 × 702)**. The 16:5 banner crop is only 900 × 281, so it is upscaled 1.6× at 1440 px and 2.1× at 1920 px and looks soft on large screens | None | 16:5 crop keeps the interlocking pieces; tops and bottoms of outer pieces are cut | Blue-grey, fits | About Us banner → **matches** (resolution limitation) |
| 06 | Glass office towers from below, blue sky | Good; mild AI texture in the facade grids | None | 16:5 crop at rows 180–660 keeps the tower tips | Bright blue / white | Investment Strategy banner → **matches** |
| 07 | Wind farm on green coastal hills, sea and sky | Very good photographic quality | None | 16:5 crop at rows 440–1040 keeps horizon and turbines | Strong green: the only non-blue image; reads as "sustainability" by design | Invest In banner → **matches** |
| 08 | Wireframe/dotted globe on the right, empty navy left | Clean vector-style illustration | None | Wide empty left area suits a text overlay | Navy, on-brand | Social background → **matches** |

## 4. Mapping result

The intended mapping was confirmed visually and used unchanged:

| Source | Placement | Destination basename |
|--------|-----------|----------------------|
| 01 | Hero (12:5 desktop + 4:3 mobile crop) | `hero-global-investment`, `hero-global-investment-mobile` |
| 02 | About SIG card | `card-about-sig` |
| 03 | Investment Thesis card | `card-investment-thesis` |
| 04 | Where We Are card | `card-global-presence` |
| 05 | About Us banner | `banner-strategic-collaboration` |
| 06 | Investment Strategy banner | `banner-corporate-growth` |
| 07 | Invest In banner | `banner-sustainable-future` |
| 08 | Social image background | `og-image.jpg` (composition) |

## 5. Recommendations

1. **Establish provenance before release (blocking).** For each file, record in `docs/implementation/ASSET_STATUS.md` who created it and under what licence. Do not approve `C-27`–`C-30` without written evidence.
2. **Replace or re-source 05** at ≥ 2400 px wide if possible. It is the only image visibly soft on desktop.
3. **01 at ≥ 2400 px** would remove the mild 1.25× upscale on 1920 px screens. 06 is 1536 px wide and is upscaled 1.25× there too.
4. **02 (Riyadh landmark):** confirm with the client that a Saudi skyline is the intended message for the Malaysian site (open question OQ 19); a Kuala Lumpur or neutral skyline is the alternative.
5. **AI disclosure:** if the images are AI-generated, decide whether the site should say so, and check that no image implies a real project, office or asset of the company.
