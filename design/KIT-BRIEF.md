# includEd blog: build brief

Olivia's educational psychology blog for parents and teachers in Nigeria and the UK, published as **includEd**. The full product requirements are in `source/PRD_Olivias_Educational_Psychology_Blog.docx`. Read it before planning.

The design is decided: Olivia chose the **Forest editorial** look (forest green, burnt amber and saffron on cream, Literata headings, Atkinson Hyperlegible Next body). Don't propose other looks.

## What's in this folder

| Path | What it is |
| --- | --- |
| `design-system/README.md` | The brand guide: audience, voice, colour, type, layout, imagery, and the rules below in full. Read it first. |
| `design-system/tokens.json` | Source of truth for colours, type styles, spacing and radii, each with a usage note. |
| `design-system/tokens.css` | The same tokens as CSS custom properties, plus a class per type style. |
| `design-system/components/bundle.css` | Plain CSS for all 13 site pieces (classes start `ob-`). |
| `design-system/components/<Piece>/` | `README.md` (when and how to use it) and `preview.html` (a working example; opens in a browser). |
| `design-system/ghost-setup.md` | How to apply all this on Ghost(Pro) Starter with Code Injection and snippets. |
| `assets/logos/` | The includEd logo files (outlined SVG). Never redraw, recolour or rearrange them. |
| `mockups/article-mobile.html`, `mockups/article-desktop.html` | Olivia's approved article page at phone and desktop width. Match these. |

The 13 pieces: Button, PillarTag, ArticleMeta, Prose, DiagnosisNote, HelpPanel, SignsChecklist, NewsletterSignup, AuthorBox, Sources, ArticleCard, SiteHeader, ContactNotice.

## First: confirm the build target

Ask before building, because it changes everything:

1. **Ghost(Pro) Starter** (the PRD's recommendation). Starter runs official themes only, so there is no theme code to write. The work is the Code Injection CSS and snippets in `ghost-setup.md`, applied to the Source theme.
2. **Custom Ghost theme** (Handlebars). Needs a Ghost(Pro) plan above Starter, or self-hosted Ghost. Build the pieces as theme partials using `tokens.css` and `bundle.css`.
3. **Custom site** (the PRD's Phase 3 option). Build from the tokens and pieces, keeping the newsletter on a provider with double opt-in.

## Rules that must hold, whatever the target

Accessibility (WCAG 2.1 AA; some readers are dyslexic):
- Body text 18px, line height 1.6, left-aligned, never justified; lines no wider than 60ch. Nothing smaller than 16px.
- Emphasis is bold only: no italics, no underlines except links, no ALL-CAPS text.
- Links are underlined. Focus ring: 3px `brand` outline, 2px offset.
- Tap targets at least 44 × 44px. Form fields have visible labels; errors use words and a marker, not colour alone.
- Text must survive WCAG 1.4.12 text-spacing overrides: no fixed heights on text containers.
- Use only the token colour pairings in `tokens.json`; they're contrast-checked.

Content and trust:
- Write the name `includEd` (lower-case i, capital E).
- Every article shows a "Last reviewed" date, and a sources list with "Next review due" at the end.
- Articles about signs, assessment or diagnosis carry the "General information, not a diagnosis" note (DiagnosisNote) after the opening paragraph. Its wording is fixed.
- Olivia's title is "MSc Psychology of Education student · Founder of includEd". Never "Educational Psychologist" (a protected title in the UK) or "psychologist".
- No identifiable photos of children. Every image has alt text.

Performance and privacy:
- Mobile-first; test at 360px wide first. Article pages load in under 2.5 seconds on 4G; compress and lazy-load images.
- Only two font families. Load them from Bunny Fonts, a privacy-friendly host (check both families are there), or self-host them.
- Newsletter sign-up is double opt-in; the "Your email is never shared" line must stay true (GDPR and Nigeria's NDPA).

## Placeholders that must not ship

The "Where to get help" text (Nigeria and UK routes), the example sources, and the example article titles and copy in the previews and mockups are stand-ins. Leave clear TODOs for real content.

## Before calling anything done

- Check each page at 360px, 768px and 1280px against the mockups.
- Run the text-spacing check and a mobile Lighthouse audit (performance and accessibility).
- Test a paragraph of Yoruba with tone marks and underdots in both fonts before any Yoruba content goes live.
