import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pillarSlugs } from './lib/pillars';

// Pages CMS saves an empty optional field as "" (or null). Treat that as "not set".
const blank = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema.optional());

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    /** One sentence, shown on cards and in link previews. */
    summary: z.string(),
    /** The opening paragraph, shown large above the "not a diagnosis" note. */
    lede: z.string(),
    pillar: z.enum(pillarSlugs),
    tags: blank(z.array(z.string())).transform((t) => (t ?? []).filter(Boolean)),
    format: z.enum(['pillar-guide', 'explainer', 'research-brief']).default('explainer'),
    publishDate: z.coerce.date(),
    lastReviewed: z.coerce.date(),
    nextReview: blank(z.coerce.date()),
    /** Path under /public, e.g. /covers/reading-signs.webp. Leave out for the drawn cover. */
    cover: blank(z.string()),
    coverAlt: blank(z.string()),
    /** Signs checklist, placed after the first section (src/lib/remark-checklist.mjs). */
    checklist: blank(z.object({ title: blank(z.string()), items: blank(z.array(z.string())) })),
    /** Force the note on for an article outside the signs and assessment pillars. */
    diagnosisNote: blank(z.boolean()).transform(Boolean),
    helpPanel: blank(z.boolean()).transform(Boolean),
    sources: z
      .array(z.object({ citation: z.string(), title: z.string(), url: blank(z.url()) }))
      .min(1, 'Every article needs at least one source (PRD editorial standards).'),
    /** "Name, qualification" of the practitioner who reviewed it. */
    reviewedBy: blank(z.string()),
    /** Example content from the design kit. Must be replaced before launch (npm run check:launch). */
    placeholder: blank(z.boolean()).transform(Boolean),
    draft: blank(z.boolean()).transform(Boolean),
  }).refine((a) => !a.cover || !!a.coverAlt, { message: 'A cover image needs coverAlt text.', path: ['coverAlt'] }),
});

export const collections = { articles };
