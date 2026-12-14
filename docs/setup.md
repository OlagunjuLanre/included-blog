# One-time setup (Lanre)

After this, Olivia posts through Pages CMS with an email invitation and never needs GitHub, Vercel or you.
How it fits together: Pages CMS saves her post to the GitHub repo, Vercel sees the change and rebuilds the site (about a minute), and you send each new post to subscribers from Buttondown by hand (section 4).

## 1. GitHub

1. Create a private repo (for example `included-blog`) under your account.
2. Push this folder to it on `main`.

## 2. Vercel

1. New project, import the repo. Vercel reads `vercel.json`: Astro, `npm run build`, output `dist`.
2. Environment variables (Production and Preview):
   - `SITE_URL`: the site's address (the vercel.app address until the domain is bought).
   - `PUBLIC_BUTTONDOWN_USERNAME`: Olivia's Buttondown username.
   - `PUBLIC_CONTACT_ACTION`: the contact form endpoint, once a service is chosen.
3. Settings → Git: production branch `main`. Every save from Pages CMS lands on `main` and goes live.
4. Settings → Notifications: turn on email for failed deployments, so you hear if a build breaks.
5. Later: add Olivia's domain under Settings → Domains and update `SITE_URL`.

## 3. Pages CMS

1. Sign in at app.pagescms.org with GitHub and install its GitHub App on the repo only.
2. Open the repo. It reads `.pages.yml` and shows four kinds of post: Articles, Stories, School life and Fitness.
3. Collaborators → Invite collaborator → Olivia's email address. She signs in with that address; she doesn't need a GitHub account.
4. Try it yourself first: create a test article with the draft switch on, save, check Vercel builds, then delete it.

`.pages.yml` keeps front matter it doesn't show (`settings.content.merge: true`). Its required fields match `src/content.config.ts`, so a save from the form can't fail the build. If you add a field to one, add it to the other.

## 4. Buttondown

1. Create the account for Olivia. The username becomes the newsletter address, `buttondown.com/<username>`, so use `oliviaeze` to match the site. Up to 100 subscribers is free.
2. Settings → General: Author "Olivia Eze" (the From name) and a one-line description, for example "One calm email a fortnight: new guides and stories from Olivia Eze."
3. Make sure new subscribers must confirm by email (double opt-in). The site's "Check your inbox" message and the privacy page depend on it.
4. Turn off open and click tracking. The privacy page says there is no tracking.
5. Compare the form address in Buttondown's embed settings with `https://buttondown.com/api/emails/embed-subscribe/<username>`, which the site builds from `PUBLIC_BUTTONDOWN_USERNAME`.
6. Add `PUBLIC_BUTTONDOWN_USERNAME` in Vercel, redeploy, and sign up on the live site with your own email to check the confirmation arrives.

### Sending a new article (by hand, for now)

RSS-to-email is a paid add-on (+$9 a month, December 2026), so for now you send each article yourself. Olivia doesn't need a Buttondown login.

- **Knowing there's a new post:** add `https://<site>/rss.xml` to any feed reader on your phone. The feed has every kind of post. Example posts are left out of it.
- **Sending it:** in Buttondown, write a new email. Subject: the article title. Body: the summary, one practical tip, one useful link, and the article link ("Read the article"). That's the PRD's newsletter: the new article, one tip and one link, every two weeks.
- Ask Olivia for the tip and the link, or take them from the article.

If sending by hand becomes a chore, turn on RSS-to-email at `https://buttondown.com/feeds` (it can send by itself, or make a draft for you to check).

## 5. Before launch

Run `npm run check:launch` and work through the list (README, "Before launch").
Before inviting Olivia, delete the example posts: four articles in `src/content/articles/` and one each in `src/content/stories/`, `src/content/school-life/` and `src/content/fitness/` (or she can delete them in Pages CMS).

## Not confirmed

- Pages CMS's docs don't cover phones. It worked well on Lanre's phone (14 December 2026); check it on Olivia's too.
- Pictures go in `public/uploads/`. The build shrinks them to 1600px wide in the published site; the originals stay in the repo. If the repo grows large, Pages CMS Pro offers cloud storage.
