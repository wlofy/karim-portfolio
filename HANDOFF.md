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
3. Pick a case study on the left. For each reel/post: set the Instagram URL, type
   (Reel / Community / Conversion), a short takeaway, a sentence of context, an
   optional stat (e.g. "19.3K views"), and **upload a thumbnail image**.
4. Click **Save changes** — it goes live on the site within seconds. No git, no
   redeploy, no terminal.

The badge in the admin header shows **● Live** when the cloud storage is
connected, or **Local dev** when running locally on files.

### One-time setup to make `/admin` work on the live site
Done once by Saad in the Vercel dashboard (the code is already wired for it):

1. **Vercel → Storage → Create Database → Upstash for Redis (KV)** → connect to
   the `karim-portfolio` project. (Stores the reels/posts.)
2. **Vercel → Storage → Create → Blob** → connect to the project. (Stores
   uploaded thumbnails.)
   *Both auto-inject their access tokens as environment variables.*
3. **Vercel → Settings → Environment Variables** → add:
   - `ADMIN_PASSWORD` = a strong password for Karim
   - `ADMIN_SESSION_SECRET` = any long random string
4. **Redeploy** (Deployments → ⋯ → Redeploy). The header badge should now read
   **● Live**.

> 🔒 The admin login is now public, so **use a strong `ADMIN_PASSWORD`.** No
> secrets live in the code — they're all environment variables.
>
> 💻 To run the admin locally too, pull the same env vars with
> `vercel env pull .env.local` (or keep local files by leaving them unset).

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
