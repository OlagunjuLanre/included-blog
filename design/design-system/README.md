# includEd Blog

Plain-language guidance on educational psychology and learning differences, for parents and teachers in Nigeria and the UK.

> **Name.** For now the blog is published as **includEd**, under the includEd logo. This system is called "includEd Blog" only to tell it apart from the includEd brand system. Always write the name `includEd`: lower-case *i*, capital *E*.

This system was built from the PRD and uses the includEd logo. There is no photography yet, and every colour and type value is a starting proposal to be tested with Olivia. It is meant to sit comfortably inside a Ghost theme (Ghost(Pro) Starter is the PRD's recommended platform) and in Canva for cover images and PDF checklists.

## Who it's for

- **A worried parent** reading on a mid-range Android phone, arriving from a WhatsApp link, possibly with reading difficulties of their own.
- **A busy classroom teacher** looking for a strategy they can use tomorrow.
- **Schools, NGOs, recruiters and peers** checking whether Olivia is credible.

Every choice below favours the first reader. If it is easy for her, it works for everyone else.

## Principles

1. **Readable first.** Accessibility is the brand, not a constraint on it. Some readers share the conditions the blog describes, so large type, generous spacing and high contrast are non-negotiable (WCAG 2.1 AA).
2. **Trusted, and warm.** Serif headings and a deep forest green read like a journal you can rely on; cream paper and amber keep it warm. Reassuring, never alarming.
3. **Evidence you can see.** Sources, "last reviewed" dates and the "not a diagnosis" note are part of the design, not small print.
4. **Light on the phone.** Few fonts, few images, no decorative effects. Pages load in under 2.5 seconds on 4G.

## Voice and content fundamentals

- Write like a knowledgeable friend: short sentences, everyday words, one idea per paragraph.
- Headings are the questions parents actually search: "Is my child dyslexic or just slow to read?"
- Never diagnose. Use "signs that may point to…", never "your child has…".
- Person-first or identity-first language as the community prefers ("a child with ADHD", "dyslexic learners"); avoid deficit words like "suffers from" or "problem child".
- State Olivia's title accurately: "MSc Psychology of Education student and founder of includEd". Never "Educational Psychologist" (protected in the UK) and never "psychologist" alone.
- Where Nigeria and the UK differ, give both routes, Nigeria first.

## Colour

Built for one light theme. Every text pairing below passes AA; most pass AAA. The warm off-white ground with dark, not black, text follows the BDA's advice to avoid pure white backgrounds and Dyslexia Scotland's note that stark black on white adds glare.

| Use | Token | Notes |
| --- | --- | --- |
| Page | `paper` | Warm cream; reduces glare for readers with visual stress |
| Cards, fields | `surface` | |
| Text | `ink` | 14.0:1 on `paper` |
| Meta, captions | `ink-muted` | 6.6:1 on `paper`; never for body copy |
| Links, buttons, focus | `brand` | Deep forest green, 7.5:1 on `paper` |
| Tags, author box, help panel | `brand-tint` | `ink` or `brand` text on it |
| Key highlights | `accent` | Burnt amber, sparingly: about one use per screen |
| "Not a diagnosis" callout | `accent-tint` | `ink` text on it |
| Illustration only | `sun` | Never as a text colour |
| Dividers | `line` | Decorative only |
| Form field borders | `field` | 3.8:1, enough to see where to type |
| Form errors | `danger` | Always with a "!" and words |

Links are `brand` **and underlined**, so they never rely on colour alone. Focus rings: 3px `brand` outline, 2px offset, `radius-sm`.

**The includEd logo and these colours.** The blog now carries the includEd name and logo, and the logo keeps its own blue, coral, sky and mustard: never recolour it. Olivia chose the Forest editorial look (December 2026): forest green, burnt amber and saffron on cream, with Literata headings. Give the logo a plain `paper` or `surface` ground and keep `brand` and `accent` fills away from it.

## Typography

Two free fonts:

- **Literata** (`display`) for headings, at weight 600. A book serif made for long reading on screens, it gives the blog its editorial, trustworthy voice. Headings are short, so the serif never slows reading; all running text stays in the easy-read sans.
- **Atkinson Hyperlegible Next** (`body`) for everything else. Made by the Braille Institute so that easily confused letters (b/d, I/l/1, 0/O) look different. The 2025 "Next" version has seven weights and covers over 150 languages, against 27 for the original. Test Yoruba tone marks and underdots before publishing any Yoruba content.

**Why not a "dyslexia font"?** Controlled studies and a 2026 meta-analysis found no consistent reading benefit from OpenDyslexic or Dyslexie, and dyslexic children didn't prefer them. Current guidance (Dyslexia Scotland, 2025) says spacing matters more than the typeface. So this system uses clear mainstream fonts and spends its effort on size, spacing and line length.

Rules, from the PRD, the BDA Dyslexia Style Guide and WCAG 2.1:

- Body text is `body`: 18px on 29px leading (≈1.6), letter spacing +0.01em. Nothing on the site is smaller than `meta` (16px).
- Always left-aligned. Never justified, never centred for more than two lines.
- Lines at most 60 characters (`max-width: 60ch`).
- Emphasis with `body-bold`. No italics, no underlines except links, no ALL-CAPS.
- Paragraphs of up to five lines on a phone, `space-6` apart.
- Headings at least 20% larger than body text and bold (BDA).
- `display` drops to `heading-1` on screens under 600px wide.
- Layouts must survive readers' own spacing settings (WCAG 1.4.12): no fixed heights on text.

## Layout and spacing

- Mobile first: a single column with `space-4` side margins. On wider screens, centre the 65ch column; no sidebars on article pages.
- `space-6` between paragraphs and inside cards; `space-10` above each `heading-2` and between home-page sections.
- Cards and callouts use `radius-md`; buttons and pillar tags use `radius-pill`; fields use `radius-sm`.
- Tap targets are at least 44 × 44px.

## Site pieces

Each piece is a component with a live preview and guidelines: Button, PillarTag, ArticleMeta, Prose, DiagnosisNote, HelpPanel, SignsChecklist, NewsletterSignup, AuthorBox, Sources, ArticleCard, SiteHeader and ContactNotice. Their styles are plain CSS in `components/bundle.css` (classes start `ob-`), so they work in any site, not only in React.

**Putting them on Ghost:** Ghost(Pro) Starter only runs official themes, so these pieces arrive through Code Injection CSS, editor cards and snippets rather than theme files. The Ghost setup section has the paste-ready code and the snippets to create.

Every page keeps three trust signals visible: the "last reviewed" date, the "not a diagnosis" note on signs and diagnosis articles, and the sources list.

## Imagery and iconography

- Logo: the includEd lockup (`assets/Logos/includEd-logo.svg`) in the site header, at least 120px wide. Use the reverse version on dark grounds and the mark alone for the favicon and social avatars. The includEd brand book's rules apply: keep clear space of one shape's width, don't rearrange or recolour the shapes, and don't redraw the wordmark.
- No identifiable photos of children, ever (PRD ethics). Prefer simple illustrations, objects (books, pencils, a classroom) or hands, in the palette's colours.
- Every image needs alt text. Compress and lazy-load all images.
- Cover images (made in Canva): `paper` or `brand-tint` ground, one `sun` or `accent` shape, the article title in Literata. Keep text on images to the title only.
- Icons: none chosen yet. When needed, use one simple outline set at 24px with a 2px stroke in `ink` or `brand`, always next to a text label.

## Still to decide

- The blog's long-term name and domain (includEd for now).
- includEd's palette, to confirm this one is distinct.
- Whether a dark theme is wanted (not in the PRD; leave out at launch).
- Which components to build first if the site later moves off Ghost to a custom build (PRD Phase 3).
