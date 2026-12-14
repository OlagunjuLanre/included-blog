# One-time setup (Lanre)

After this, Olivia posts through Pages CMS with an email invitation and never needs GitHub, Vercel or you.
How it fits together: Pages CMS saves her article to the GitHub repo, Vercel sees the change and rebuilds the site (about a minute), and Buttondown emails subscribers from the RSS feed.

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
2. Open the repo. It reads `.pages.yml` and shows Articles.
3. Collaborators → Invite collaborator → Olivia's email address. She signs in with that address; she doesn't need a GitHub account.
4. Try it yourself first: create a test article with the draft switch on, save, check Vercel builds, then delete it.

`.pages.yml` keeps front matter it doesn't show (`settings.content.merge: true`). Its required fields match `src/content.config.ts`, so a save from the form can't fail the build. If you add a field to one, add it to the other.

## 4. Buttondown

1. Create the account for Olivia. In its settings, keep double opt-in (subscriber confirmation) on.
2. Turn on RSS-to-email with `https://<site>/rss.xml`. Choose whether it sends straight away or makes a draft for her to send.
3. Example articles from the design kit are left out of the feed, so nothing goes out before real articles exist.

## 5. Before launch

Run `npm run check:launch` and work through the list (README, "Before launch").
Before inviting Olivia, delete the four example articles in `src/content/articles/` (or she can delete them in Pages CMS).

## Not confirmed

- Pages CMS's docs don't say how well the editor works in a phone browser. Test it on her phone before handing over.
- Pictures go in `public/uploads/`. The build shrinks them to 1600px wide in the published site; the originals stay in the repo. If the repo grows large, Pages CMS Pro offers cloud storage.
