import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/', '/articles/', '/articles/early-signs-reading-difficulty-5-to-7/', '/articles/what-happens-in-an-assessment/',
  '/topics/spotting-the-signs/', '/topics/field-notes-and-research/', '/about/', '/contact/', '/subscribe/',
  '/where-to-get-help/', '/search/', '/privacy/', '/404.html',
  '/stories/', '/stories/the-boy-who-read-the-pictures-first/',
  '/school-life/', '/school-life/working-memory/',
  '/fitness/', '/fitness/staying-active-through-exam-season/',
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
        [...document.querySelectorAll<HTMLElement>('button, input:not([type=hidden]), select, textarea, .ob-btn, .site-nav a, .share a, .chip-row a, .post-pager a, .site-footer a, a.topic-pill')]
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

// Tag colours from the Olivia Eze handoff (section 3). Text needs 4.5:1 on its background (WCAG AA).
test('kind tags and tinted boxes pass AA contrast', () => {
  const lum = (hex: string) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const pairs: [string, string, string][] = [
    ['Articles tag', '#2d5a3d', '#e5efe6'], ['Stories tag', '#7a3e00', '#fcedd2'],
    ['School life tag', '#1f2a22', '#f6e2b6'], ['Fitness tag', '#8a3517', '#f6ddd3'],
    ['Stories tag on white', '#7a3e00', '#ffffff'], ['Fitness tag on white', '#8a3517', '#ffffff'],
    ['Fitness day labels', '#8a3517', '#ffffff'], ['Meta text on Fitness header', '#505c53', '#f6ddd3'],
    ['Meta text on Stories header', '#505c53', '#fcedd2'], ['Links on School life tile', '#1f2a22', '#f6e2b6'],
    ['Cream text on the green band', '#ffffff', '#2d5a3d'],
  ];
  for (const [name, fg, bg] of pairs) expect(ratio(fg, bg), name).toBeGreaterThanOrEqual(4.5);
});

test('the header shows Olivia\'s logo and the menu button says what it does', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Olivia Eze' }).first()).toBeVisible();
  const btn = page.getByRole('button', { name: 'Open menu' });
  await btn.click();
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  for (const label of ['Articles', 'Stories', 'School life', 'Fitness', 'About Olivia', 'Search', 'Subscribe'])
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: label, exact: true })).toBeVisible();
});

test('the home page shows a card for every kind of post', async ({ page }) => {
  await page.goto('/');
  for (const kind of ['articles', 'stories', 'school-life', 'fitness'])
    await expect(page.locator(`.post-card--${kind}`).first()).toBeVisible();
});

test('a story places its pull quote after the second paragraph and keeps the privacy note', async ({ page }) => {
  await page.goto('/stories/the-boy-who-read-the-pictures-first/');
  const order = await page.evaluate(() => [...document.querySelector('.post-body')!.children].map((el) => (el.matches('.pull-quote') ? 'quote' : el.tagName)));
  expect(order.slice(0, 3)).toEqual(['P', 'P', 'quote']);
  await expect(page.getByText('Names and details have been changed to protect the child\'s privacy.')).toBeVisible();
});

test('a fitness post always carries the "not medical advice" note', async ({ page }) => {
  await page.goto('/fitness/staying-active-through-exam-season/');
  await expect(page.getByRole('complementary', { name: 'My routine, not medical advice' })).toBeVisible();
});

test('the author line never uses the protected title', async ({ page }) => {
  await page.goto('/articles/early-signs-reading-difficulty-5-to-7/');
  const box = page.getByRole('complementary', { name: 'About the author' });
  await expect(box).toContainText('MSc Psychology of Education student and founder of includEd');
  await expect(box).not.toContainText(/psychologist/i);
});
