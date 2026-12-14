// TODO before launch: the real routes to an assessment, researched and checked (PRD F13).
// While `placeholder` is true, npm run check:launch fails.
export const helpIsPlaceholder = true;

export const help = [
  {
    id: 'nigeria',
    name: 'In Nigeria',
    summary: 'Example text: the routes to an assessment in Nigeria, written in two or three plain sentences.',
    places: [] as { name: string; what: string; url?: string }[],
  },
  {
    id: 'uk',
    name: 'In the UK',
    summary: 'Example text: the routes to an assessment in the UK, written in two or three plain sentences.',
    places: [] as { name: string; what: string; url?: string }[],
  },
];
