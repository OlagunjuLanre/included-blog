# includEd blog

Olivia's blog: plain-language guides on learning differences for parents and teachers in Nigeria and the UK.
Built from the PRD and the includEd design kit (both in `design/`) as a **custom static site**: Astro, no server, no database.

## Commands

```bash
npm install
npm run dev            # http://localhost:4321 (search only works after a build)
npm run build          # static site in dist/, plus the Pagefind search index
npm run preview        # serve dist/
npm run test:e2e       # axe-core (WCAG 2.1 AA) on every page at 360, 768 and 1280px, tap targets, text spacing, the diagnosis note, search
npm run check          # types
npm run check:copy     # copy rules: includEd spelling, no protected title, no italics, caps, justified text or dashes
npm run check:launch   # fails until every placeholder from the design kit is replaced
npm run icons          # favicon, touch icon and link-preview image from the logo files
```

## Writing an article

Olivia posts through Pages CMS ([docs/how-to-post.md](docs/how-to-post.md)); the one-time setup is in [docs/setup.md](docs/setup.md).
Each article is a Markdown file in `src/content/articles/`, and the file name becomes the address (`/articles/<file-name>/`).
The form fields are defined in `.pages.yml` and must match `src/content.config.ts`.

```md
---
title: "Is my child dyslexic or just slow to read?"
summary: "One sentence for cards and link previews."
lede: "The opening paragraph, shown large at the top."
pillar: spotting-the-signs        # one of the five pillars in src/lib/pillars.ts
tags: [dyslexia, reading]
format: explainer                 # pillar-guide, explainer or research-brief
publishDate: 2027-02-02
lastReviewed: 2027-02-02
nextReview: ""                    # empty means a year after lastReviewed
checklist:                        # optional; shown before the second "##" heading
  title: "Signs to note, ages 5 to 7"
  items: ["One short line", "Another"]
cover: ""                         # optional, e.g. /uploads/cover.webp; needs coverAlt
sources:
  - citation: "Author, A. (2024)."
    title: "Study title. Journal"
    url: "https://doi.org/..."
reviewedBy: ""
draft: false
---

## A heading that is a question parents search

Short paragraphs. **Bold** for emphasis.
```

What the site adds by itself:

- The "General information, not a diagnosis" note after the lede, on every article in Spotting the signs and Assessment and diagnosis (or any article with `diagnosisNote: true`). Its wording is fixed in `src/components/DiagnosisNote.astro`.
- "Where to get help" at the end of every Assessment and diagnosis article (or `helpPanel: true`).
- Reading time, "Last reviewed", the sources list with "Next review due", share links, the sign-up, the author box and related articles.
- Search index, sitemap, RSS feed, link previews and Article structured data.

Set `draft: true` to keep an article out of the built site. Uploaded pictures go in `public/uploads/` and are shrunk to 1600px wide at build time.

## Before launch

`npm run check:launch` lists everything still to do. Today that is:

1. Replace the four example articles from the design kit (they carry `placeholder: true` and a visible "Placeholder" strip). Have a qualified practitioner review assessment articles and add `reviewedBy`.
2. Research the Nigeria and UK routes to an assessment in `src/lib/help.ts`.
3. Olivia's own story on the About page, her photo (`AuthorBox.astro`), LinkedIn and includEd links (`src/lib/site.ts`).
4. Newsletter: create Olivia's Buttondown account, keep double opt-in on in its settings, and set `PUBLIC_BUTTONDOWN_USERNAME` (see `.env.example`). For now you send each new article from Buttondown by hand (docs/setup.md, "Sending a new article"); its RSS-to-email add-on can take over later.
   Contact: choose a form service and set `PUBLIC_CONTACT_ACTION`, then name it in the privacy policy. Until each is set, its form says it isn't switched on yet. Have the privacy policy checked for GDPR and the NDPA.
5. Buy the domain and set `SITE_URL`.
6. Run a mobile Lighthouse audit on the deployed site, and test a paragraph of Yoruba in both fonts before any Yoruba content.

## Notes

- Fonts are self-hosted (`@fontsource`), so no font company sees readers' visits. Only Literata 600 and Atkinson Hyperlegible Next 400 and 700 load.
- Styles come straight from the kit: `src/styles/tokens.css` and `src/styles/components.css` (the kit's `bundle.css`) are unchanged copies. Page layout is in `src/styles/site.css`.
- Hosting is Vercel (`vercel.json`); every save from Pages CMS to `main` goes live in about a minute.
