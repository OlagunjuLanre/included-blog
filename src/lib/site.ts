export const site = {
  name: 'includEd',
  tagline: 'Plain guides on learning differences, for parents and teachers.',
  description:
    'Clear, evidence-based guides on dyslexia, ADHD, dyscalculia and other learning differences, for parents and teachers in Nigeria and the UK.',
  locale: 'en-GB',
  author: {
    name: 'Olivia',
    initial: 'O',
    // Fixed wording (design-system/components/AuthorBox). The protected UK title (see the kit brief) is a
    // protected title in the UK and "psychologist" alone misleads. Change only when her status does.
    role: 'MSc Psychology of Education student · Founder of includEd',
    shortBio: 'I write plain guides on learning differences for parents and teachers.',
    // TODO: real links before launch.
    linkedin: '',
    includedUrl: '',
  },
  // Newsletter: Buttondown. Its embed form takes a POST and sends the confirmation email (double opt-in).
  newsletterAction: import.meta.env.PUBLIC_BUTTONDOWN_USERNAME
    ? `https://buttondown.com/api/emails/embed-subscribe/${import.meta.env.PUBLIC_BUTTONDOWN_USERNAME}`
    : '',
  contactAction: import.meta.env.PUBLIC_CONTACT_ACTION || '',
  nav: [
    { href: '/articles/', label: 'Articles' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
    { href: '/search/', label: 'Search' },
  ],
} as const;
