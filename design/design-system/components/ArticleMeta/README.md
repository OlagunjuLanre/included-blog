# ArticleMeta

The line under every article title: author, reading time and the date the article was last reviewed.

`meta` (16px) in `ink-muted`, with the author and review date in `ink` bold. The PRD requires a "last reviewed" date on every article (F2); health sites such as the NHS show the same pair of dates so readers can judge how current the advice is. Show the review date even when it equals the publish date.

Write dates in full ("8 December 2026"), never 08/12/26: day-month order differs between readers in Nigeria, the UK and elsewhere, and numbers-only dates are harder to read.

**Ghost:** Ghost has no "last reviewed" field. Use the article's **Updated** date only when the whole article was re-checked, or add the line with the `review-dates` snippet (see Ghost setup).
