# Karim's Portfolio — How to run, edit & deploy

A Next.js site. You don't need to be technical to update it — almost everything
lives in **one file**.

## Run it locally

```bash
npm install      # first time only
npm run dev      # opens http://localhost:3000
```

## Add reels & posts the easy way → the `/admin` panel

Karim can manage each case study's reels/posts through a built-in admin panel —
**no coding, from any device** (once the one-time cloud setup below is done):

1. Go to **https://karimzaheer.vercel.app/admin** (or `localhost:3000/admin` locally).
2. Log in with the admin password.
3. Pick a case study on the left. You can edit its whole Work page:
   - **Details** — summary, industry, role, duration, live URL, and an
     "in progress" toggle (turn it off once a case study is finished).
   - **The challenge**, **the approach** (bullet points), and **the results**
     (a big number + what it measures) — this is how you fill in the case
     studies that still say "TODO" (Gule Jahaan results, Tekna Store).
   - **Reels & posts** — Instagram URL, type, takeaway, context, optional stat,
     and a **thumbnail image** upload.
4. Click **Save changes** — it's live on the site in ~1–2 minutes (a redeploy).
   No git, no terminal.

When Karim saves, the change is **committed to the GitHub repo**, which triggers
an automatic redeploy — so it's live in ~1–2 minutes. No database, no paid
services: just the free GitHub repo + Vercel hosting. The header badge shows
**● Live** when this is connected, or **Local dev** when running on local files.

### One-time setup to make `/admin` work on the live site
Done once by Saad — **no cost, no card, no database:**

1. **Create a GitHub token:** GitHub → Settings → Developer settings →
   **Fine-grained personal access tokens** → Generate new token.
   - Repository access: **Only select repositories → `karim-portfolio`**
   - Permissions → Repository permissions → **Contents: Read and write**
   - Generate, and copy the token (`github_pat_…`).
2. **Vercel → the project → Settings → Environment Variables** → add:
   - `GITHUB_TOKEN` = the token from step 1
   - `ADMIN_PASSWORD` = a strong password for Karim
   - `ADMIN_SESSION_SECRET` = any long random string
3. **Redeploy** (Deployments → ⋯ → Redeploy). The admin badge should read **● Live**.

> 🔒 The admin login is now public, so **use a strong `ADMIN_PASSWORD`.** No
> secrets live in the code — they're all environment variables. The token is
> scoped to only this repo's contents.
>
> 💻 Locally, leave `GITHUB_TOKEN` unset and the admin just edits files directly.

## Edit the words & numbers → `src/lib/content.ts`

This single file holds **all** the copy: hero, stats, services, case studies,
the About story, experience, contact details. Change text there and it updates
everywhere on the site. (Reels/posts are managed via `/admin` above; everything
else is edited here.)

### The two things that still need YOUR input

Search the file for `TODO` — those are placeholders I could not fill because I
didn't have the real details. They live in the two draft case studies:

- **`viola-tours`** — add industry, role, dates, the challenge, strategy
  bullets, and real result numbers.
- **`advelogue`** — same.

Once you replace a study's `TODO`s and delete its `draft: true` line, it stops
showing the "In progress" badge and renders as a finished case study.

> ⚠️ Don't invent numbers. Use real figures, or leave the stat out. The
> Gypsy Tours results (30+ group tours, 60+ bookings) are the ones from your
> resume — keep those honest.

## Add real images

Everything shows a colored gradient placeholder until you drop in real files.

- **Case-study post images:** save screenshots to
  `public/work/gypsy-tours/posts/` (e.g. `1.jpg`, `2.jpg`…). Then in
  `content.ts`, the post grid can point at them — ask a developer to pass the
  `image` prop, or just replace the gradient by adding an `image` field.
- **Your photo (About page):** replace the gradient block in
  `src/app/about/page.tsx` with a real `<img src="/about/portrait.jpg">` after
  putting the photo in `public/about/`.

### Live Instagram embeds (optional)

Every post tile already links out to the real Instagram post. If you want the
posts to render *inside* the page instead of as placeholders, use Instagram's
official embed: open a post → ••• → **Embed** → copy the `<blockquote>` code,
and have a developer drop it into the case-study execution grid.

## Change the look

- **Colors & fonts:** `src/app/globals.css` (the `@theme` block at the top).
  One accent color (`--color-accent`), one paper color, one ink color.
- **Fonts:** Fraunces (headlines) + Geist (body), set in `src/app/layout.tsx`.

## Deploy (free)

The site builds to static HTML — host it anywhere.

**Easiest: Vercel**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo → Deploy. Done.
3. Add your custom domain in Vercel's project settings.

**Also works:** Netlify (same flow) or any static host after `npm run build`.

Before launch, update the domain in `src/app/layout.tsx` (`metadataBase`),
`src/app/sitemap.ts`, and `src/app/robots.ts` — they currently use the
placeholder `https://karimzaheer.com`.

## Site map

| Page | File |
|---|---|
| Home | `src/app/page.tsx` |
| Work index | `src/app/work/page.tsx` |
| Case study (all 3) | `src/app/work/[slug]/page.tsx` |
| Services | `src/app/services/page.tsx` |
| About | `src/app/about/page.tsx` |
| Contact | `src/app/contact/page.tsx` |
| Nav / Footer | `src/components/site-nav.tsx`, `site-footer.tsx` |
