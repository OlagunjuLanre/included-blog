export const pillars = [
  {
    slug: 'understanding-learning-differences',
    name: 'Understanding learning differences',
    blurb: 'What dyslexia, dyscalculia, dysgraphia, ADHD, autism and processing differences are, and the myths about them.',
    cover: 'accent' as const,
  },
  {
    slug: 'spotting-the-signs',
    name: 'Spotting the signs',
    blurb: 'Signs to note at each age, checklists for parents and teachers, and when to ask for help.',
    cover: 'brand' as const,
  },
  {
    slug: 'assessment-and-diagnosis',
    name: 'Assessment and diagnosis explained',
    blurb: 'What an assessment involves, who can do one, how to get one in Nigeria and the UK, and how to read a report.',
    cover: 'brand' as const,
  },
  {
    slug: 'support-at-home-and-school',
    name: 'Support at home and school',
    blurb: 'Strategies that work, classroom adjustments, and how to work with a school.',
    cover: 'brand' as const,
  },
  {
    slug: 'field-notes-and-research',
    name: 'Field notes and research',
    blurb: 'Research in plain words, stories from includEd, and an African lens on the field.',
    cover: 'accent' as const,
  },
] as const;

export type PillarSlug = (typeof pillars)[number]['slug'];
export const pillarSlugs = pillars.map((p) => p.slug) as [PillarSlug, ...PillarSlug[]];

export function getPillar(slug: PillarSlug) {
  const p = pillars.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown pillar: ${slug}`);
  return p;
}

/** Articles in these pillars always carry the "not a diagnosis" note (kit brief). */
export const needsDiagnosisNote: PillarSlug[] = ['spotting-the-signs', 'assessment-and-diagnosis'];
/** Articles in these pillars always end with "Where to get help". */
export const needsHelpPanel: PillarSlug[] = ['assessment-and-diagnosis'];
