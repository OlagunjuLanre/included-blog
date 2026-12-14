export const site = {
  name: 'Olivia Eze',
  tagline: 'Educational psychology, in plain words',
  description:
    'Plain guides on how children learn, stories from the classroom, MSc notes and staying active. For parents and teachers in Nigeria and the UK.',
  locale: 'en-GB',
  author: {
    name: 'Olivia Eze',
    // Fixed wording (design/olivia-eze/HANDOFF.md, section 8). The protected UK title (see the kit brief) is a
    // protected title in the UK and "psychologist" alone misleads. Change only when her status does.
    role: 'MSc Psychology of Education student and founder of includEd',
    photo: { small: '/images/olivia-eze-144.webp', large: '/images/olivia-eze-280.webp' },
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
    { href: '/stories/', label: 'Stories' },
    { href: '/school-life/', label: 'School life' },
    { href: '/fitness/', label: 'Fitness' },
    { href: '/about/', label: 'About Olivia' },
  ],
} as const;
