// The four kinds of post (design/olivia-eze/HANDOFF.md, section 3). Each has its own folder of posts,
// its own Pages CMS form, tag colours (site.css .kind-tag--<slug>) and page layout.
export const kinds = [
  {
    slug: 'articles',
    collection: 'articles',
    name: 'Articles',
    blurb: 'Clear, evidence-based guides on dyslexia, ADHD, memory and how children learn.',
    tileLink: 'Browse articles',
    listIntro: 'Plain guides on how children learn, newest first. Pick a topic to narrow the list.',
  },
  {
    slug: 'stories',
    collection: 'stories',
    name: 'Stories',
    blurb: 'Personal reflections, classroom moments and stories from readers, told with care.',
    tileLink: 'Read the stories',
    listIntro: 'Personal reflections and classroom moments. Names and details are always changed.',
  },
  {
    slug: 'school-life',
    collection: 'schoolLife',
    name: 'School life',
    blurb: "Notes from my MSc, what I'm reading, and practical tips for the school year.",
    tileLink: 'See school notes',
    listIntro: "Short notes from my MSc: what I learned, what to try in class, and what I'm reading.",
  },
  {
    slug: 'fitness',
    collection: 'fitness',
    name: 'Fitness',
    blurb: 'My workouts, walks and routines, and how I fit moving into a busy week.',
    tileLink: 'See fitness posts',
    listIntro: 'My workouts, walks and routines. What works for me, not medical advice.',
  },
] as const;

export type Kind = (typeof kinds)[number];
export type KindSlug = Kind['slug'];
export type CollectionName = Kind['collection'];

export function getKind(slug: KindSlug): Kind {
  return kinds.find((k) => k.slug === slug)!;
}
export function kindOfCollection(collection: CollectionName): Kind {
  return kinds.find((k) => k.collection === collection)!;
}
