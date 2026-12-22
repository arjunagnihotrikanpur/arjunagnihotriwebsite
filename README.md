# Arjun Agnihotri — Website

Next.js 16 (App Router) + Tailwind CSS v4 + Framer Motion + Firebase.

## Stack at a glance

| Piece                            | What it's for                                                           |
| -------------------------------- | ----------------------------------------------------------------------- |
| Next.js (App Router, TypeScript) | Pages, routing, SEO metadata, server actions                            |
| Tailwind CSS v4                  | Styling — theme tokens live in `src/app/globals.css`, not a config file |
| Framer Motion                    | Scroll reveals, mobile menu, accordion animations                       |
| Firebase Firestore               | Stores inquiry form submissions + blog posts                            |
| Firebase Auth                    | Protects `/admin` (you sign in to manage blog posts)                    |

## Running locally

```bash
npm install
cp .env.example .env.local   # fill in values, see Firebase section below
npm run dev
```

Open http://localhost:3000.

The site **builds and runs fine with zero env vars set** — the inquiry form
will just tell submitters it's not connected yet, and the blog/admin panel
will show empty states instead of crashing. Fill in Firebase to make those
features live.

## Editing content

You don't need to touch component code to update most content:

| File                          | Controls                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| `src/lib/site-config.ts`      | Business name, phone, email, address, social links, service areas, the 5 services list |
| `src/lib/case-studies.ts`     | Portfolio case studies (currently placeholder — swap in real ones)                     |
| `src/lib/testimonials.ts`     | Homepage testimonials (currently placeholder)                                          |
| `src/lib/service-details.ts`  | Per-service feature bullets + FAQs                                                     |
| `src/lib/location-content.ts` | Per-city page copy (Kanpur/Lucknow/Delhi)                                              |

Design tokens (colors, fonts) live in `src/app/globals.css` under the
`:root` block — change `--gold`, `--ink`, etc. there to re-theme the whole
site at once.

## Admin panel access

`/admin` is protected by a single shared password — no Firebase Auth, no
user accounts. Set `ADMIN_PASSWORD` to something long and random in your
env vars, restart/redeploy, and that's the password for `/admin/login`.

The session is a signed, expiring cookie (HMAC-signed server-side using
that same password as the secret) — it can't be forged just by setting a
cookie with the right name, and it auto-expires after 7 days.

## Firebase setup (required for the inquiry form + blog to work)

This is now used **only for Firestore** — storing inquiry submissions and
blog posts. It has nothing to do with admin panel login (see above).

1. Go to [Firebase Console](https://console.firebase.google.com) → **Add project**.
2. Enable **Firestore Database** (Build → Firestore Database → Create database → **Production mode**).
3. Get the **service account config**: Project Settings → Service
   Accounts → **Generate new private key** → downloads a JSON file. Copy:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_PRIVATE_KEY` (keep the quotes and `\n`s as-is)
4. **Lock down Firestore security rules** — all reads/writes go through the
   server-side Admin SDK (not the browser), so the client never needs
   direct Firestore access. In Firestore → Rules, set:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```

Once env vars are set and redeployed, `/inquiry` submissions land in the
Firestore `inquiries` collection, and posts written in `/admin` save there too.

## Meta Ads & Google Search Ads tracking

This site loads **Google Tag Manager** (one container, no code changes
needed later to add/adjust tags), and fires a `generate_lead` event to the
GTM `dataLayer` whenever someone successfully submits the inquiry form.

1. Create a container at [tagmanager.google.com](https://tagmanager.google.com),
   copy the **GTM-XXXXXXX** ID into `NEXT_PUBLIC_GTM_ID`.
2. **Google Ads conversion**: in GTM, add a Google Ads Conversion Tracking
   tag, set its trigger to a Custom Event matching `generate_lead`.
3. **Meta Pixel**: in GTM, add a Custom HTML tag with your Meta Pixel base
   code, triggered on **All Pages** (for page-view tracking), plus a second
   Custom HTML tag firing `fbq('track', 'Lead')` triggered on the
   `generate_lead` Custom Event (for conversion tracking).
4. Publish the GTM container. No further code changes needed if you add or
   adjust tags later — it all happens in the GTM UI.

The `generate_lead` event intentionally does **not** include the
submitter's name, email, or phone — only that a lead occurred. If you later
want richer conversion data (e.g. for Enhanced Conversions), that's a
deliberate scope decision to revisit, not an oversight.

## SEO checklist already in place

- `robots.txt` and `sitemap.xml` — auto-generated (`src/app/robots.ts`,
  `src/app/sitemap.ts`), include every service/location/portfolio/blog page.
- `llms.txt` — `public/llms.txt`, a plain-text summary for AI answer engines.
- JSON-LD: `Organization`, `ProfessionalService`/`LocalBusiness` (site-wide),
  per-city `LocalBusiness`, `FAQPage` (homepage + each service page), `Article`
  (blog posts), `BreadcrumbList` (every inner page).
- Open Graph + Twitter Card images — auto-generated per-request, no static
  asset needed (`src/app/opengraph-image.tsx`).
- Canonical URLs on every page.

**Still on you:**

- Set up [Google Search Console](https://search.google.com/search-console),
  verify ownership (paste the verification code into `GOOGLE_SITE_VERIFICATION`),
  and submit `https://www.arjunagnihotri.in/sitemap.xml`.
- Set up a **Google Business Profile** for Kanpur — this matters as much as
  on-site SEO for "web developer in kanpur"-style searches.
- Replace the placeholder logo: add a real `public/logo.png` (square,
  ideally 512×512) — it's referenced in the Organization schema.
- Replace placeholder case studies, testimonials, and the two legal pages
  (`/privacy-policy`, `/terms-of-service` — have a lawyer review those,
  especially for India's DPDP Act 2023 compliance, since the inquiry form
  collects personal data).

## Deploying

1. Push this repo to GitHub.
2. Import it on [vercel.com](https://vercel.com) → New Project.
3. Add all env vars from `.env.example` in Vercel's project settings.
4. Deploy.
5. Point your domain: in **Hostinger** DNS settings for `arjunagnihotri.com`,
   add the records Vercel gives you under Project → Settings → Domains
   (typically an `A` record for the root domain and a `CNAME` for `www`).
   DNS propagation can take a few hours.

## Using the admin panel

- `/admin/login` — sign in with `ADMIN_PASSWORD`.
- `/admin` — recent inquiries + blog post list.
- `/admin/posts/new` — write a new post. Full markdown supported: `## headings`,
  `**bold**`, `*italic*`, `- bullet lists`, `1. numbered lists`, `[links](url)`,
  `> blockquotes`, and `` `code` ``.
- Check "Published" before saving to make a post live on `/blog`.

## New since last build: light mode, fonts, WhatsApp button

- **Light/dark toggle** — top right of the header (desktop) or next to the
  hamburger (mobile). Defaults to dark (the primary brand look); choice is
  remembered in the browser.
- **Fonts** — swapped Bodoni Moda → **Fraunces** (display) and Inter →
  **Plus Jakarta Sans** (body). Change these in `src/app/layout.tsx` if you
  want something else.
- **WhatsApp button** — fixed bottom-right on every public page, links to
  `wa.me/<your number>`. Pulled from `siteConfig.whatsappNumber` in
  `src/lib/site-config.ts` if you ever change numbers.
- **Location pages** now include a `localTouch` line tied to each city's
  actual craft/industrial heritage (e.g. Kanpur's leather/textile export
  history) plus a geometric jali-lattice divider — edit copy in
  `src/lib/location-content.ts`.

---

# SEO + Google Ads upgrade (Nov 2026): how to run and edit

## Where to edit things (no coding needed for most changes)

| What                                                                | File                                                                                   |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Phone, email, name, "20+ websites"                                  | `src/lib/site-config.ts`                                                               |
| **All prices** (every page updates)                                 | `src/content/pricing.ts`                                                               |
| Service pages (18)                                                  | `src/lib/service-details.ts`, `src/content/services-extra-a.ts`, `services-extra-b.ts` |
| Kanpur / Delhi keyword pages (16)                                   | `src/content/city-services-kanpur.ts`, `city-services-delhi.ts`                        |
| Area pages (16)                                                     | `src/content/areas.ts`                                                                 |
| Industry pages (12)                                                 | `src/content/industries.ts`                                                            |
| City pages                                                          | `src/content/locations.ts`                                                             |
| Portfolio (add real names/links/screenshots with client permission) | `src/content/case-studies.ts`                                                          |
| Blog posts written in code                                          | `src/content/blog-a.ts`, `blog-b.ts` (new posts can still be added from `/admin`)      |
| **Google Ads landing pages**                                        | `src/content/landing-pages.ts`                                                         |

## Google Ads setup

1. Put your GTM id in the environment: `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX` (same as before).
2. In GTM create Custom Event triggers for: `generate_lead` (form sent), `phone_click`, `whatsapp_click`.
3. Create a Google Ads conversion tag for each trigger. Count `generate_lead` as the main conversion.
4. Send ad traffic to `/lp/website-development-kanpur`, `/lp/website-development-delhi`, `/lp/app-development`, `/lp/ecommerce-website`. These pages have no menu, load fast, and are `noindex` (so they never compete with your SEO pages).
5. Each lead saved in Firestore now also has a `source` field (page + utm / gclid), so you can see which ad or page brought it.

## SEO setup after deploy

1. Add the site in Google Search Console, set `GOOGLE_SITE_VERIFICATION`, and submit `/sitemap.xml`.
2. Create / verify your Google Business Profile (Kanpur). Use the same name, phone and city as `site-config.ts`.
3. Ask happy clients for Google reviews. Only after you have real reviews, show them on the site.
4. Keep adding blog posts (`/admin`). Aim for several per week.

## Database safety

Firebase files, the admin panel, login and the `inquiries` / `posts` collections were NOT changed. The only data change is one optional new field, `source`, on new enquiries. Old records are unaffected.
