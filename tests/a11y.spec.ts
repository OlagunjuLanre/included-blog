import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/', '/articles/', '/articles/early-signs-reading-difficulty-5-to-7/', '/articles/what-happens-in-an-assessment/',
  '/topics/spotting-the-signs/', '/topics/field-notes-and-research/', '/about/', '/contact/', '/subscribe/',
  '/where-to-get-help/', '/search/', '/privacy/', '/404.html',
];
const widths = [360, 768, 1280];

for (const route of routes) {
  for (const width of widths) {
    test(`${route} at ${width}px: axe, no sideways scroll, 44px targets`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      // Buttons, fields and nav links (inline text links are exempt under WCAG 2.5.8).
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('button, input:not([type=hidden]), select, textarea, .ob-btn, .site-nav a, .share a, .chip-row a')]
          .filter((el) => el.offsetParent !== null && getComputedStyle(el).display !== 'none')
          .filter((el) => { const r = el.getBoundingClientRect(); return r.height < 44 || r.width < 44; })
          .map((el) => el.outerHTML.slice(0, 80)),
      );
      expect(small).toEqual([]);
    });
  }

  test(`${route} survives WCAG 1.4.12 text spacing`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 900 });
    await page.goto(route);
    await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
    const clipped = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('main *, header *, footer *')]
        .filter((el) => el.children.length === 0 && el.textContent?.trim() && !el.closest('.visually-hidden'))
        .filter((el) => { const s = getComputedStyle(el); return (s.overflow === 'hidden' || s.overflowY === 'hidden') && el.scrollHeight > el.clientHeight + 1; })
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(clipped).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  });
}

test('no italics or all caps anywhere', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((el) => { const s = getComputedStyle(el); return s.fontStyle === 'italic' || s.textTransform === 'uppercase'; })
        .map((el) => el.tagName),
    );
    expect(bad, route).toEqual([]);
  }
});

test('signs and assessment articles carry the fixed "not a diagnosis" note after the lede', async ({ page }) => {
  for (const slug of ['early-signs-reading-difficulty-5-to-7', 'what-happens-in-an-assessment']) {
    await page.goto(`/articles/${slug}/`);
    const note = page.getByRole('complementary', { name: 'General information, not a diagnosis' });
    await expect(note).toContainText('Only a qualified professional can assess a child.');
    expect(await page.evaluate(() => document.querySelector('.lede')?.nextElementSibling?.classList.contains('ob-note'))).toBe(true);
  }
});

test('search finds an article', async ({ page }) => {
  await page.goto('/search/?q=reading');
  await expect(page.getByRole('link', { name: /early signs of a reading difficulty/ })).toBeVisible();
});

test('the signs checklist sits after the first section', async ({ page }) => {
  await page.goto('/articles/early-signs-reading-difficulty-5-to-7/');
  const order = await page.evaluate(() => {
    const body = document.querySelector('.article-body')!;
    return [...body.children].map((el) => (el.classList.contains('ob-checklist') ? 'checklist' : el.tagName)).filter((x) => x === 'H2' || x === 'checklist');
  });
  expect(order.slice(0, 3)).toEqual(['H2', 'checklist', 'H2']);
});
