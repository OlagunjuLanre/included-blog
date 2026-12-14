# Olivia Eze blog: design handoff

For Claude Code. This brief describes the design changes agreed on the design canvas, so you can apply them to the blog's code.

Design canvas (source of truth for visuals): https://claude.ai/code/artifact/aa98b09c-4837-45f5-b5c2-ec9d0deace46

The look is unchanged: forest green on warm cream, Literata headings, Atkinson Hyperlegible Next body text. What's new:

1. A new personal logo for Olivia Eze (the "W" logo: a thin OE circle plus "OLIVIA EZE" in spaced capitals).
2. Four kinds of post instead of one. Each has its own tag colour and page layout.
3. Three new colour tokens.
4. Olivia's photo in the author box and the home page "About" section.

Apply what fits the codebase. If something below doesn't map to how the site is built, ask before inventing structure.

---

## 1. Logo

Files are in `logo/`. Colour, type, radius and spacing tokens are also in `assets/tokens.css`. All text is converted to outlines, so no font is needed to display them.

| File | Use |
| --- | --- |
| `olivia-eze-logo-horizontal-{green,ink,cream}.svg` | Main logo. Site header, letterheads, email signature |
| `olivia-eze-logo-stacked-{green,ink,cream}.svg` | Square spaces: covers, slides, social posts |
| `olivia-eze-logo-mark-{green,ink,cream}.svg` | The OE circle alone: avatar, small spaces |
| `olivia-eze-favicon.svg`, `olivia-eze-favicon-512.png` | Browser tab icon and touch icon (cream OE on a green disc) |
| `olivia-eze-social-square.png` (1080 × 1080) | Social profile / sharing image |
| `*.png` | Same artwork at 4× for places that can't take SVG |

Rules:
- Default colour is `brand` green (#2D5A3D) on `paper` or `surface`. Use the cream version on green or near-black grounds, and the ink version for black-and-white printing.
- Don't recolour, stretch, add effects, or change the spacing between the circle and the name.
- Minimum size: horizontal logo 160px wide; circle mark 32px.
- Keep clear space around it of at least half the circle's diameter.
- In the site header, use the horizontal logo at about 52px tall, with `alt="Olivia Eze"` and a link to the home page.

Spec, if you need to rebuild it in HTML/CSS (it was designed this way):
- Circle: 1.5px stroke, OE inside in Literata 400, font-size = 30% of the circle's diameter, letter-spacing 0.14em.
- Divider (horizontal version only): 1px wide, 55% of the circle's height, same colour at 50% opacity, 32px gap on each side (at a 112px circle).
- Name: "OLIVIA EZE", Literata 400, letter-spacing 0.32em, font-size about 30% of the circle's diameter.

The includEd logo still exists for the includEd brand. On this blog, Olivia's logo is the one in the header.

## 2. Colour tokens

Existing tokens are unchanged. Add the three marked **new**.

```css
:root {
  --paper: #FBF8EF;        /* page background */
  --surface: #FFFFFF;      /* cards, fields */
  --ink: #1F2A22;          /* body text, 14:1 on paper */
  --ink-muted: #505C53;    /* meta text only */
  --line: #E2DCCB;         /* decorative dividers */
  --field: #7A857C;        /* form field borders */
  --brand: #2D5A3D;        /* links, buttons, focus */
  --brand-tint: #E5EFE6;   /* Articles tag, author box */
  --accent: #9A4F00;       /* sparing highlights */
  --accent-tint: #FCEDD2;  /* Stories tag, "not a diagnosis" callout */
  --sun: #E8A93A;          /* illustration only, never text */
  --danger: #A12C2C;       /* form errors */

  /* new */
  --sun-tint: #F6E2B6;     /* School life tag and "In short" box; text on it is --ink */
  --clay-tint: #F6DDD3;    /* Fitness tag and Fitness page header */
  --clay: #8A3517;         /* Fitness tag text, day labels, pull-quote rule; text on --clay-tint */
}
```

Also used: `#7A3E00` for Stories tag text on `--accent-tint` (darker than `--accent` so it passes contrast). Please check all new pairings against WCAG AA (4.5:1 for text). They were chosen to pass, but confirm with a contrast checker.

## 3. Kinds of post

Add a post type (or Ghost tag / category, whichever the site uses) for each. Use the tag colours in cards, on post pages and in the menu.

| Kind | Tag background | Tag text | What it's for |
| --- | --- | --- | --- |
| Articles | `--brand-tint` | `--brand` | Educational psychology guides. Evidence-based, with sources |
| Stories | `--accent-tint` | `#7A3E00` | Personal and reflective writing, classroom moments |
| School life | `--sun-tint` | `--ink` | MSc notes, reading lists, school tips. Short and scannable |
| Fitness | `--clay-tint` | `--clay` | Olivia's workouts and routines, and staying well |

Tags: pill shape (radius 999px), 16px bold, 4–6px × 14–16px padding. Topic tags (e.g. "Dyslexia") are outlined pills: white background, 1px `--field` border, regular weight. A post can have several topic tags but only one kind.

Post meta: Articles show "Last reviewed <date>". The other three show the published date only.

## 4. Site header and navigation

Menu order: **Articles · Stories · School life · Fitness · About Olivia**, then a green pill **Subscribe** button. The active item gets a 3px `--accent` underline. On phones the menu collapses behind a 44 × 44px menu button.

## 5. Home page

Top to bottom:
1. Header (logo + menu).
2. Hero: eyebrow "Educational psychology, in plain words", H1 "Every child learns differently. Let's understand how.", a short intro, a primary button "Start with the guides" and an outlined button "Read a story".
3. **What you'll find here:** four tiles, one per kind, each tinted in its tag colour with a title, one line and a link. Grid: `repeat(auto-fit, minmax(240px, 1fr))`.
4. **Latest posts:** card grid, `repeat(auto-fit, minmax(250px, 1fr))`. Show the newest posts of any kind, each card styled for its kind (see 6).
5. **Hi, I'm Olivia:** full-width `--brand` band, round photo (140px, 4px cream border), short bio, "More about me" link.
6. Newsletter sign-up: "One calm email a fortnight".
7. Footer: "includEd shares general information, not diagnosis or treatment." plus About / Contact / Privacy links.

## 6. Post cards

All cards: white, 1px `--line` border, 12px radius, 24px padding, title in Literata 600 22/30.
- **Articles:** a 150px `--brand-tint` cover area on top (cover image when available), then tag, title, one-line summary, "8 min read · Reviewed Dec 2026".
- **Stories:** a 6px `--accent` top border instead of an image, tag, title, then a short pull quote in Literata 20/30.
- **School life:** tag on the left, "Week 11" (or similar) on the right, title, three bullet takeaways.
- **Fitness:** tag, title, a row of small outlined day chips (e.g. "Mon · Walk"), one-line summary.

## 7. Post page layouts

All are single column, max 60–65 characters per line, body 18/29. They're designed phone-first (390px wide) on the canvas.

**Articles:** tags → H1 → byline + "Last reviewed" → cover → intro → "General information, not a diagnosis" callout (`--accent-tint`) → H2 sections written as questions → checklist with amber ticks → "Who can help?" with Nigeria first, then the UK → Sources list → author box.

**Stories:** full-width `--accent-tint` header with a 6px `--accent` bottom border, holding the tag (white pill), H1 and byline. Then an opening paragraph in Literata 22/34 → body → pull quote (4px `--accent` left rule, Literata 600 24/34) → "What I took from this" box → privacy note ("Names and details have been changed…") → "Have a story to share?" with an outlined button.

**School life:** tag + "Term 1 · Week 11" → H1 → byline → "In short" box (`--sun-tint`) → "Three things I learned" as a numbered list with green number circles → "Try it in class" → "What I'm reading" card → previous-week / all-notes links.

**Fitness:** full-width `--clay-tint` header with tag (white pill, `--clay` text), H1 and byline → intro → "This week's plan" card (day labels in `--clay` bold, rows split by `--line`) → "How it felt" → pull quote with a 4px `--clay` left rule → "My routine, not medical advice" callout (`--accent-tint`) → author box.

## 8. Author box and photo

Photo: `assets/olivia-photo-square.jpg` (640 × 640, already cropped to her face). Show it as a circle with `object-fit: cover`:
- Author box under posts: 64–72px, 3px `--brand` border, on a `--brand-tint` panel.
- Home page About band: 140px, 4px cream border.

Author line: "Olivia Eze · MSc Psychology of Education student and founder of includEd". Never write "Educational Psychologist" or "psychologist" (a protected title in the UK).

## 9. Accessibility (keep as is)

- Body text 18px minimum, nothing under 16px. Left-aligned, never justified.
- Bold for emphasis. No italics or all-caps in running text (the logo's capitals are fine).
- Links are `--brand` and underlined.
- Tap targets at least 44 × 44px. Focus ring: 3px `--brand` outline, 2px offset.
- Real `<button>`, `<a href>`, `<label>` + `<input>` elements. Icon-only buttons need `aria-label`.
- Every image needs alt text. No identifiable photos of children.

## 10. Placeholders to replace

Sample copy on the canvas is illustrative. Leave these for Olivia to fill in rather than shipping them:
- Sources lists and "What I'm reading" titles (shown as `[SOURCE 1]`, `[PAPER OR BOOK TITLE]`).
- The Fitness week plan and "How it felt" text.
