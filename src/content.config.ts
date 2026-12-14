import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pillarSlugs } from './lib/pillars';

// Pages CMS saves an empty optional field as "" (or null). Treat that as "not set".
const blank = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema.optional());

// Fields every kind of post has.
const tags = blank(z.array(z.string())).transform((t) => (t ?? []).filter(Boolean));
const list = blank(z.array(z.string())).transform((t) => (t ?? []).filter((x) => x && x.trim()));
const common = {
  title: z.string(),
  /** One sentence, shown on cards and in link previews. */
  summary: z.string(),
  tags,
  publishDate: z.coerce.date(),
  /** Example content from the design kit. Must be replaced before launch (npm run check:launch). */
  placeholder: blank(z.boolean()).transform(Boolean),
  draft: blank(z.boolean()).transform(Boolean),
};

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    /** One sentence, shown on cards and in link previews. */
    summary: z.string(),
    /** The opening paragraph, shown large above the "not a diagnosis" note. */
    lede: z.string(),
    pillar: z.enum(pillarSlugs),
    tags,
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

/** Personal and reflective writing (HANDOFF section 7, Stories). */
const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    ...common,
    /** The first paragraph, shown large. */
    opening: z.string(),
    /** One line from the story: shown on the card and as a pull quote after the second paragraph. */
    pullQuote: blank(z.string()),
    /** "What I took from this": one or two sentences. */
    takeaway: blank(z.string()),
    /** Optional link under the takeaway, usually to a guide. */
    takeawayLink: blank(z.object({ label: blank(z.string()), url: blank(z.string()) })),
  }),
});

/** MSc notes, reading lists, school tips (HANDOFF section 7, School life). */
const schoolLife = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/school-life' }),
  schema: z.object({
    ...common,
    term: blank(z.string()),
    week: blank(z.coerce.number().int().positive()),
    /** "In short": two to four lines, like the module and who it's useful for. */
    inShort: list,
    /** "Three things I learned". The first three also show on the card. */
    learned: list,
    tryInClass: blank(z.string()),
    reading: blank(z.array(z.object({ title: z.string(), detail: blank(z.string()), url: blank(z.string()) })))
      .transform((r) => r ?? []),
  }),
});

/** Workouts, routines and staying well (HANDOFF section 7, Fitness). */
const fitness = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fitness' }),
  schema: z.object({
    ...common,
    intro: z.string(),
    /** "This week's plan": one row a day. `short` is the word on the card chip, like Walk. */
    plan: blank(z.array(z.object({ day: z.string(), activity: z.string(), short: blank(z.string()) })))
      .transform((p) => p ?? []),
    pullQuote: blank(z.string()),
  }),
});

export const collections = { articles, stories, schoolLife, fitness };
