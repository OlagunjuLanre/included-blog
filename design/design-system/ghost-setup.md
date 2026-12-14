# Ghost setup

How to put this system on Ghost(Pro) Starter, the plan the PRD recommends.

## What Starter allows

On Ghost(Pro), the Starter plan runs **official Ghost themes only**: no uploaded or edited theme files. Changes come from three places instead:

1. **Design settings**: accent colour, logo, and the heading and body font menus.
2. **Code Injection** (Settings → Code Injection → Site header): custom CSS and font links on every page.
3. **Editor cards and snippets**: the Callout, Signup, Button and HTML cards, saved as reusable snippets.

That's enough for everything in this system. If Olivia later needs new page layouts (a custom home page or reading paths), that needs a custom theme, which means a higher Ghost plan or the custom build the PRD lists for Phase 3.

## 1. Theme and design settings

- Theme: **Source** (official, free, works with Starter, supports Ghost's font settings and the Signup card).
- Publication logo: upload `includEd-logo.svg` from the Logos assets (export a PNG at 2× if Ghost won't take the SVG). Publication icon: `includEd-mark-reverse.svg` as a square PNG.
- Accent colour: the `brand` hex from `tokens.json`.
- Typography: leave both menus on **Theme default**. The fonts load from Code Injection (step 2), because Ghost's own font menu is a fixed list.
- Colour scheme: **Light**. There is no dark theme yet.

## 2. Code Injection: site header

Paste this into Settings → Code Injection → **Site header**. It loads the two fonts and maps the tokens onto Ghost's classes. The values are the Forest editorial look Olivia chose.

Fonts come from **Bunny Fonts**, a privacy-focused mirror of Google Fonts that says it doesn't log visitors' IP addresses. That fits the PRD's GDPR and NDPA requirements. Before launch, check that both families appear on fonts.bunny.net. If either is missing, use the same link from Google Fonts and mention it in the privacy policy.

```html
<link rel="preconnect" href="https://fonts.bunny.net">
<link rel="stylesheet" href="https://fonts.bunny.net/css?family=atkinson-hyperlegible-next:400,700|literata:600&display=swap">
<style>
:root {
  --paper:#fbf8ef; --surface:#ffffff; --ink:#1f2a22; --ink-muted:#505c53;
  --line:#e2dccb; --field:#7a857c; --brand:#2d5a3d; --brand-tint:#e5efe6;
  --accent:#9a4f00; --accent-tint:#fcedd2; --sun:#e8a93a; --danger:#a12c2c;
  --gh-font-heading: Literata, Georgia, serif;
  --gh-font-body: "Atkinson Hyperlegible Next", Verdana, sans-serif;
  --ghost-accent-color: var(--brand);
}
body { background: var(--paper); color: var(--ink); font-family: var(--gh-font-body); }
h1, h2, h3, h4 { font-family: var(--gh-font-heading); color: var(--ink); }

/* Article body */
.gh-content { font-size: 18px; line-height: 1.6; letter-spacing: .01em; }
.gh-content > p, .gh-content > ul, .gh-content > ol { max-width: 60ch; }
.gh-content p, .gh-content li { text-align: left; }
.gh-content h2 { font-size: 24px; line-height: 1.33; margin-top: 40px; }
.gh-content h3 { font-size: 20px; line-height: 1.4; }
.gh-content em { font-style: normal; font-weight: 700; }
.gh-content a { color: var(--brand); text-decoration: underline; text-underline-offset: 3px; }
.gh-content blockquote { border-left: 4px solid var(--accent); font-style: normal; }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }

/* "Not a diagnosis" note = every Callout card */
.kg-callout-card { background: var(--accent-tint) !important; color: var(--ink); border-radius: 12px; padding: 24px; }
.kg-callout-card .kg-callout-text { font-size: 1em; line-height: 1.6; }
.kg-callout-card a { color: var(--ink); font-weight: 700; text-decoration: underline; }

/* Buttons and sign-up */
.kg-btn, .gh-button, button[type="submit"] { border-radius: 999px; min-height: 48px; font-weight: 700; }
.kg-btn-accent, .gh-button { background: var(--brand); color: #fff; }
.kg-signup-card input, .gh-form input { border: 2px solid var(--field); border-radius: 4px; min-height: 48px; font-size: 18px; }
</style>
```

Theme class names can change between Source versions. After pasting, check an article page and a post with a Callout card on a phone, and adjust any selector that doesn't take.

## 3. Snippets to create once

Create each as a post block, select it, and save it as a snippet (the bookmark icon). Insert with `/` and the snippet's name.

| Snippet | Made from | Component |
| --- | --- | --- |
| `not-a-diagnosis` | Callout card with the fixed wording | DiagnosisNote |
| `where-to-get-help` | HTML card with the `ob-help` markup | HelpPanel |
| `signs-checklist` | HTML card with the `ob-checklist` markup | SignsChecklist |
| `sources-and-review` | HTML card with the `ob-sources` markup | Sources |
| `subscribe` | Signup card, "Get the next article" | NewsletterSignup |

HTML-card snippets need the matching `ob-` rules from `components/bundle.css` added to the Code Injection block. Add only the ones in use, to keep the page light.

## 4. Check before launch

- **Phone width 360px.** The most common phone screen in Nigeria is 360 pixels wide (StatCounter, 2026). Test there first.
- **Text spacing.** Run the WCAG text-spacing bookmarklet on an article: nothing should overlap or be cut off.
- **Speed.** Lighthouse on mobile; the article page loads in under 2.5 seconds on 4G (PRD).
- **Yoruba characters.** Before any Yoruba content (PRD F16), test a paragraph with tone marks and underdots in both fonts.
