# PROJECT STATUS – Kuvataideseura Arttiimi ry

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Kuvataideseura Arttiimi ry (registered association, Kuopio) |
| Original website | https://kuvataideseuraarttiimi.blogspot.com/ (Blogger) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/kuvataideseura-arttiimi-demo |
| Live demo | https://samijturunen01.github.io/kuvataideseura-arttiimi-demo/ |
| Starter | Hades Design Technical Starter v2.3.0, initialised 2026-12-04 |

## Project-specific requirements and user instructions
- Prompt: "Read C:\VERKKOSIVUT\Prompt.md … Target website: https://kuvataideseuraarttiimi.blogspot.com/ … Build the Apollo package." No extra module.
- The target is an association: "conversion" = membership applications first; studio rental, groups, exhibition visits second.

## Conversion strategy
Primary: membership application (/jasenyys#hae, form preselected `jasenyys`, or email). Secondary: studio inquiry (/tilat), group/Ikinuoret inquiry, exhibition visits, contact, directions. Details: docs/CONVERSION_STRATEGY.md.

## Brand kit
- **Logo colours** (measured from `source-assets/original/blog/arttiimi-logo-original.jpeg`, saturated cores per hue bucket): red #E30906, orange #F25011, amber #F6A725, yellow #F5EB29, green #12AF1A, teal #0D8188, blue #0264A6, deep blue #013C86, rose #FD1648, violet #AE84DD; wordmark black. The logo is designed for a white background → light site.
- **Tokens** (`src/styles/index.css` @theme): paper #FAF7F1 (white tinted toward the logo yellow), paper-deep #F2ECE0, line #D9CFBE, ink #17172B (black tinted toward deep blue), ink-soft #4B4A5E, ink-mute #6A6878, night #101634 (deep blue darkened, dark sections), all ten logo colours as `logo-*`; derived text variants red-ink #B80705, orange-ink #C2410C, green-ink #0B7A12, teal-ink #0A6D73, violet-ink #7046B0, rose-ink #C3103A. Primary CTA = deep blue #013C86 (9.9:1 on paper); on night sections = logo yellow.
- **Fonts**: Libre Bodoni – Bodoni serif with sturdier hairlines (replaced Bodoni Moda, whose display-size hairlines were too thin to read) echoing the solid "TIIMI"; Jost – geometric sans echoing the letter-spaced "KUVATAIDESEURA / KUOPIO" (used as `.kicker`, 0.32em tracking). Neither appears in earlier Hades projects.
- **Motifs**: (1) the watercolour disc → hero bloom, organic `.disc` / `.blot` frames, `.dab` bullets; (2) the disc's colour order → `Spectrum` divider of watercolour dabs; (3) the outlined "ART" letters → `.outline-type` numerals (years, 01–04, 1979).
- **Brand in the wild**: posters use the logo with partner logos, painted artwork full-bleed, bright typography; events in museum log barns (aitat), the library, KYS corridor, street painting.
- **Voice**: warm, slightly formal association Finnish; "Arttiimi"/"arttiimilaiset"; reader = sinä; "Lämpimästi tervetuloa!" kept.

## Creative direction
**"Märkää märälle" (wet-on-wet)** – gallery-white paper, ink typography, and the logo's watercolour spectrum bleeding into it. Signature hero moment: the logo-coloured watercolour disc blooms (radial mask + scale + desaturate→saturate, 1.45 s, once) around a real Arttiimi photo framed in an organic disc; small paint drops land. H1/CTA/nav static from first paint. `html.intro` only; reduced motion = final state.

## Current phase
Phase 13 – deployment (see Deployment status).

## Completed
- Research (blog feed, Facebook + 73 page photos, Instagram, Maps: no profile, YTJ: no ID) → docs/CONTENT_SOURCES.md.
- Brand kit, assets, image pipeline, favicon, OG image, transparent logo.
- Pages: Etusivu, Näyttelyt, Toiminta, Työtila, Jäsenyys (FAQ + FAQPage JSON-LD), Yhdistys, Yhteystiedot, Tietosuojaseloste, 404.
- Contact/membership form with topics and conditional fields; Site.js mirrors it.
- Artwork gallery with `<dialog>` lightbox; click-to-load map + directions.
- Customer tests `tests/site/arttiimi.spec.ts`; docs; customer report MD + PDF (visual QA done, 5 pages).

## Remaining
- Production only: content approval, form backend (Apps Script + Turnstile), domain, retention period, artists' consent.

## Design decisions
- No review section: no Google Business Profile exists.
- Partners shown as text (organisations, not product brands).
- Board: names + roles only; contact details only for the topic contacts the association names.
- Event statuses fixed as of 4.12.2026 (Kertomuksia "Nyt esillä" until 5.12.2026) – update `src/data/content.ts` when the programme changes.
- Street-painting photos are Taiteiden Yö **2025** (FB 31.8.2025); the 200+ participants fact is 2026 and shown as text only.

## Known issues
- Kertomuksia ends 5.12.2026 → after that the "Nyt esillä" block is out of date until content is updated.
- Pikkujoulut time conflict (17–19 vs 18) → date only shown.

## Asset permissions
User authorisation (Master Prompt §8) covers logo and association photos. All photos from the association's Facebook page / blog; artworks credited as published. docs/ASSET_PROVENANCE.md.

## Testing status
4.12.2026: `npm run validate` green – lint, typecheck, 134 unit tests, build, check-dist 0 errors / 0 warnings, check:secrets, Playwright 121 passed / 5 skipped (starter conditionals). Customer suite (18 tests desktop+mobile) also passed against the live URL (`LIVE_URL=… npx playwright test tests/site`). Visual review at 1440 and 390 px; overflow checks 360–1440 px. Report PDF visually inspected (5 pages).

## Deployment status
Live on GitHub Pages via Actions (`DEPLOY_ENABLED=true`). Project workflows were changed so Chromium is installed **before** `npm test` (starter 2.3.0's `scripts/report-pdf.test.mjs` needs it; CI failed otherwise) – proposed as a starter fix, starter not modified.

## Next recommended action
Present the demo and report to the association; on approval move to production mode.
