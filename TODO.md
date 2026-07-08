# Karim Portfolio — Outstanding Work

Status as of the pause. Everything below is what's **incomplete** or **placeholder**.
The site builds, runs, and is fully navigable now — these items make it launch-ready.

Legend: 🔴 blocks launch · 🟡 strongly recommended · 🟢 nice-to-have

---

## 1. Case-study content (needs your real details)

The Work section has 6 case studies. Copy lives in `src/lib/content.ts`.

| Case study | State | What's missing |
|---|---|---|
| **Gypsy Tours** | ✅ Complete + logo | Real per-post stats (see Images §2) |
| **Viola Tours** | ✅ Live (from your docx) | **Review the challenge/strategy copy I wrote** — it's honest but generic; confirm dates (I put 2024–2025). Real reel metrics are in. |
| **Advelogue** | ✅ Live (from your docx) | Same — **review my challenge/strategy copy** + confirm dates. Real metrics (19.3K-view reel) are in. |
| **Bikers Corners** | 🟡 Mostly done | One `TODO` result — reach / follower growth number |
| **Gule Jahaan Restaurants** | 🔴 Draft | Real results (2 `TODO`s). Strategy + challenge written from your résumé — review. |
| **Tekna Store** | 🔴 Draft | Everything — **including what it actually sells** (I guessed "E-commerce & Retail"), challenge, strategy, results |

> ⚠️ **Review needed on Viola & Advelogue:** I wrote their challenge/strategy from
> the reels + analytics you sent (they were empty before). The *numbers* are real
> (from your Instagram insights screenshots); the *narrative* is my honest
> reconstruction — read it and correct anything that's off.

**Also confirm:**
- 🟡 Exact **date ranges** for Bikers / Jahaan / Tekna (I put "2024 – 2025" on each).
- 🟡 That my written challenge/strategy for **Bikers** and **Jahaan** is accurate — don't want to misstate what you did.

> Search `content.ts` for `TODO` to find every placeholder. Delete `draft: true`
> on a study once its details are filled, and it stops showing the "In progress" badge.

---

## 2. Images

✅ **Brand logos are now in** — all 7 (Gypsy, Viola, Advelogue, Jahaan, Tekna,
Bikers, Beyond Future Group) show on case-study cards, detail headers, and the
group strip. *Note:* several logos came on black square backgrounds, so they sit
in white "badge" frames — eyeball them and tell me if you'd prefer transparent
cutouts (I can background-remove the ones on solid backgrounds).

✅ **Instagram insights screenshots** saved to `public/work/<slug>/insights/` —
their numbers are now baked into Viola/Advelogue results. Say the word if you want
the raw screenshots shown on the page as visual proof.

Post thumbnails still show **gradient placeholders** (the docx gave analytics +
logos, not post cover images):

- 🔴 **Instagram post/reel thumbnails** — all case studies show numbered gradient tiles.
  Drop screenshots into `public/work/<slug>/posts/` (e.g. `1.jpg … 10.jpg`).
  Priority order:
  1. `gypsy-tours` — 10 posts (I already have the URLs + bucketed them)
  2. `bikers-corners` — needs ~6
  3. `jahaan-restaurants` — needs ~6
  4. viola / advelogue / tekna — once their copy exists
- 🟡 **Case-study cover images** — the card thumbnails on Home + Work are gradients.
  A hero shot per brand would make the grid pop. (`public/work/<slug>/cover.jpg`)
- 🟢 **Real per-post captions/stats** — right now captions are generic
  ("Scroll-stopping destination reel"). If you have real numbers
  ("40K+ views", "180+ comments"), add them as the `stat` field on each post
  for far stronger proof.
- ✅ **Your portrait** — done (background removed, on Home + About). Optional: re-run
  with a higher-quality model for crisper hair edges when the network is faster.
- 🟢 **Brand logos** — Beyond Future Group brands show as text, not logos.

---

## 3. Videos / Reels

- 🟡 **Instagram Reels** — the "posts" include reels but currently render as static
  placeholder tiles that link out to Instagram. To show them **inline**, either:
  a) paste Instagram's official embed code into the case-study execution grid, or
  b) export the reels as `.mp4` and we add a video player.
- 🟢 **Hero background reel** — the homepage hero is pure typography. A short muted
  looping showreel could go behind it if you want more motion (optional; the
  current hero is intentionally bold-editorial).

---

## 4. Testimonials

- ✅ 4 real Fiverr reviews added (Home + `#reviews`).
- 🟢 Add more if you have them — just append to the `testimonials` array in `content.ts`.
- 🟢 Optional: screenshots of the actual Fiverr review cards for extra credibility.

---

## 5. Launch / technical config

- ✅ **Deployed** — live at **https://karimzaheer.vercel.app** via
  github.com/wlofy/karim-portfolio. Every `git push` to `main` auto-redeploys.
- ✅ **Canonical URL** — set to the live Vercel domain (sitemap/robots/OG correct).
- 🟢 **Custom domain** — optional. Buy a domain (e.g. karimzaheer.com), add it in
  Vercel → Settings → Domains, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
- 🟡 **Favicon** — still the default Next.js icon (`src/app/favicon.ico`). Replace
  with a "K" monogram / brand mark.
- 🟡 **Social share image (OG image)** — no custom preview image yet, so links shared
- 🟡 **Favicon** — still the default Next.js icon (`src/app/favicon.ico`). Replace
  with a "K" monogram / brand mark.
- 🟡 **Social share image (OG image)** — no custom preview image yet, so links shared
  on WhatsApp/LinkedIn won't show a branded thumbnail. Add `opengraph-image.png`.
- 🟢 **Analytics** — no Google Analytics / tracking installed yet.
- 🟢 **Contact form** — currently opens the visitor's email app (mailto, no backend).
  Fine for launch; upgrade to a real form service (Formspree, etc.) later if wanted.

---

## Quick "definition of done" for launch
1. Fill the 4 draft case studies (or hide the ones you don't want to show yet).
2. Add real images to at least Gypsy + Bikers + Jahaan.
3. Swap the placeholder domain, add a favicon + OG image.
4. Push to Vercel.

Everything else is polish that can land after go-live.
