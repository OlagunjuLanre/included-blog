# NewsletterSignup

The email sign-up, on every article and the home page (PRD F3). The newsletter is the blog's most important channel.

- **Card** (`ob-signup`): `surface`, `line` border. Title, one line on what they'll get and how often, a labelled email field, a full-width primary button, and the reassurance line.
- **Band** (`ob-signup--band`): `brand` fill, for the home page and footer.
- **Error:** `danger` border on the field plus a bold message with a "!" marker, so it never relies on red alone. Say what to fix.
- **Success:** tells the reader to confirm by email, because sign-up is double opt-in (PRD privacy requirement).

One field only: asking for names cuts sign-ups and Ghost doesn't need one. The label stays visible above the field; placeholder text is never the only label. The reassurance line ("Unsubscribe in one click. Your email is never shared.") reflects the PRD's GDPR and NDPA commitments, so keep it true.

**Ghost:** use Ghost's own Signup card and theme sign-up forms (they handle double opt-in). The Code Injection CSS restyles `.kg-signup-card` and the Source theme's subscribe section to match.
