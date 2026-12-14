# Prose

The article body: headings, paragraphs, lists, quotes and links, set for easy reading.

Rules, drawn from the BDA Dyslexia Style Guide, Dyslexia Scotland's 2025 guidance and WCAG 2.1:

- Body 18px, line height 1.6, left-aligned, never justified.
- Lines no wider than **60 characters** (`max-width: 60ch`). Dyslexia Scotland puts the comfortable range at 50–75 and notes shorter lines can suit dyslexic readers; the BDA suggests 60–70.
- `space-6` (24px) after each paragraph; `space-10` (40px) above each `heading-2`.
- Emphasis is **bold**. Italic (`em`) is restyled as bold, because slanted text is harder to read; nothing is underlined except links.
- One idea per paragraph, at most five lines on a phone.
- Use lists for signs, steps and strategies rather than long paragraphs.
- Open with a `lede` (20px): the one-sentence answer, then the detail.

The text must also survive readers' own spacing settings (WCAG 1.4.12): no fixed heights on text containers.

**Ghost:** these rules target `.gh-content` in the Code Injection CSS.
