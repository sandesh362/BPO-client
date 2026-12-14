# G&A Manpower Solutions — BPO Career & Job Placement Website

A static, production-ready website for a business that helps candidates explore **BPO and customer-support job opportunities** and receive **job-search assistance, role-based matching and interview coordination** through paid service packages.

Built with **React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + React Router 7**. No backend server is required — it deploys as a static site to Vercel, Netlify or any static host.

---

## 1. What's included

| Page | Route | Purpose |
| --- | --- | --- |
| Home | `/` | Hero, 10 featured BPO job categories, 3-step process, package preview, why-choose-us, closing CTA |
| Job Categories | `/job-categories` | All 13 categories grouped into Customer Interaction / Operations & Administration / Leadership & Supervision — every card links to the inquiry form with the category preselected |
| Packages & Pricing | `/packages` | Basic (from ₹15), Pro (from ₹199), Premium (from ₹490), comparison table, package FAQs |
| Candidate Inquiry | `/inquiry` | Validated inquiry form with package/category prefill, privacy consent, loading/success/error states, WhatsApp fallback |
| Help Center & Contact | `/help-center` | Contact options, how-to-request guide, 17 FAQs (general + package) with FAQ structured data |
| About Us | `/about` | Mission, what we do, how we work, clearly-marked placeholder slots for owner details |
| Privacy Policy | `/privacy-policy` | Draft template (11 sections) + review checklist |
| Terms and Conditions | `/terms-and-conditions` | Draft template (12 sections) |
| Refund & Cancellation Policy | `/refund-and-cancellation-policy` | Draft template (9 sections) |
| 404 | any unknown route | Friendly not-found page with helpful links |

**Honesty rules baked in:** no fabricated employers, vacancies, statistics, testimonials, contact details or credentials; every unconfirmed detail is a clearly marked placeholder; no package promises a job; the form never fakes a successful submission.

---

## 2. Quick start

Requirements: **Node.js ≥ 20.19** and npm.

```bash
npm install          # install dependencies
cp .env.example .env # configure (see section 4) — optional for first run
npm run dev          # start dev server → http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) + production build to `dist/` + robots/sitemap check |
| `npm run preview` | Serve the built `dist/` locally at http://localhost:4173 |
| `npm run typecheck` | Strict TypeScript check |
| `npm run lint` | ESLint (TypeScript + react-hooks + jsx-a11y) |
| `npm test` | Unit tests (Vitest) |
| `npm run prerender` | Optional: write static HTML per route into `dist/` (see section 8) |
| `npm run optimize:images` | Re-generate WebP image variants from `src/assets/images/raw/` (requires ImageMagick) |

---

## 3. Project structure

```
├── public/                     # favicon.svg, apple-touch-icon.png, og-image.jpg, site.webmanifest, _redirects
├── scripts/
│   ├── seo-plugin.ts           # Vite plugin: %VITE_SITE_URL% replacement, emits robots.txt + sitemap.xml
│   ├── generate-robots.mjs     # post-build verification of robots.txt / sitemap.xml
│   ├── prerender.ts            # optional per-route static prerender (headless Chrome / puppeteer-core)
│   └── optimize-images.sh      # WebP variant generator (ImageMagick)
├── src/
│   ├── assets/images/          # optimised WebP photography (two widths each)
│   ├── components/
│   │   ├── layout/             # Header, Footer, Layout (scroll manager, back-to-top), LegalLayout
│   │   ├── ui/                 # Button, Badge, Accordion, Callout, Prose (SectionHeading/PageHeader), Reveal, Logo, SmartLink, PlaceholderChip, WhatsAppAction
│   │   ├── cards/              # CategoryCard, PackageCard
│   │   ├── sections/           # HomePage sections (Hero, Category, HowItWorks, PackagesPreview, WhyChooseUs, CandidateCta)
│   │   └── forms/              # Field primitives + InquiryForm
│   ├── config/                 # ← ALL editable content & settings live here (see section 5)
│   ├── hooks/                  # useSeo, useReveal, useContact
│   ├── lib/                    # validation, inquiry-service (form providers), whatsapp, seo, utils (+ tests)
│   ├── pages/                  # One file per route
│   ├── styles/index.css        # Design tokens (colors, type scale, shadows) + component utilities
│   ├── test/setup.ts
│   ├── App.tsx                 # Route table (inner pages are lazy-loaded)
│   ├── main.tsx
│   └── vite-env.d.ts           # Typed environment variables
├── .env.example
├── vercel.json / netlify.toml  # SPA rewrites + security/cache headers
├── eslint.config.js
├── vite.config.ts              # Dev/preview host config + Vitest config
└── tsconfig*.json
```

---

## 4. Configuration (`.env`)

Copy `.env.example` → `.env` (local) or add the variables in your host's dashboard (production). **Everything prefixed `VITE_` is public in the browser bundle** — never put secret keys, SMTP passwords or private API tokens here.

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | Recommended | Public production URL, e.g. `https://your-domain.com`. Used for canonical URLs, Open Graph, `robots.txt` and `sitemap.xml`. Without it, a reserved `.example` placeholder domain is used (no fake domain is ever published as real). |
| `VITE_BRAND_NAME` | Optional | Brand name fallback is **G&A Manpower Solutions** (owner-supplied). Override only if the display name changes. |
| `VITE_CONTACT_EMAIL` | Owner | Business email. Shown on Help Center + footer, used for `mailto:` links. Blank → "not configured yet" placeholder. |
| `VITE_CONTACT_PHONE` | Owner | Business phone (e.g. `+91 98765 43210`). Blank → placeholder. |
| `VITE_WHATSAPP_NUMBER` | Owner | WhatsApp Business number in international format, digits only (e.g. `919876543210`). Blank → no WhatsApp links are rendered, honest notes shown instead. |
| `VITE_BUSINESS_HOURS` | Owner | e.g. `Mon–Sat, 10:00 AM – 7:00 PM IST`. Blank → "Not confirmed yet" chip. |
| `VITE_RESPONSE_TIME` | Owner | e.g. `Within one working day`. Blank → "Not confirmed yet" chip. |
| `VITE_FORM_PROVIDER` | Yes (for form) | `web3forms` \| `formspree` \| `formsubmit` \| `custom` \| `dev-log` |
| `VITE_WEB3FORMS_ACCESS_KEY` | If web3forms | Public access key from [web3forms.com](https://web3forms.com) |
| `VITE_FORMSPREE_FORM_ID` | If formspree | Form ID from your Formspree dashboard (e.g. `xrgkabcd`) |
| `VITE_FORMSUBMIT_EMAIL` | If formsubmit | Target email for FormSubmit (first submission needs a one-time confirmation click) |
| `VITE_FORM_ENDPOINT` | If custom | JSON POST endpoint for a future backend |

### Editing content without touching layout

All copy, prices, categories, links and FAQs are centralised:

| File | Contains |
| --- | --- |
| `src/config/site.ts` | Brand name, contact details, WhatsApp message templates, legal-entity placeholders |
| `src/config/routes.ts` | Route paths + per-page SEO titles/descriptions + sitemap priorities |
| `src/config/navigation.ts` | Header nav, CTA, footer link columns |
| `src/config/categories.ts` | 13 BPO categories (name, group, summary, description, typical work, icon, home-page flag) |
| `src/config/packages.ts` | **Prices, features, CTAs, comparison rows, package FAQs** — change `price` to update ₹ amounts everywhere |
| `src/config/content.ts` | Hero, section, page, about-page copy and legal-page notices |
| `src/config/faqs.ts` | General FAQs |
| `src/config/inquiry.ts` | Experience options, field limits, validation messages, duplicate-guard window |
| `src/config/forms.ts` | Form provider resolution (reads `VITE_*` env) |
| `src/styles/index.css` | Brand colour tokens, type scale, shadows, component classes |

**Changing a package price:** edit `price` in `src/config/packages.ts` → the home preview, packages page, comparison table and inquiry dropdown all update.

---

## 5. Connect the inquiry form (email delivery)

The site is static, so inquiries are delivered through a third-party form service. Pick **one**:

### Option A — Web3Forms (recommended, no account dashboard needed)

1. Go to [web3forms.com](https://web3forms.com), enter the business email and copy the **Access Key** (it is a public-site key — safe in a frontend).
2. In `.env` (or your host's environment variables):
   ```bash
   VITE_FORM_PROVIDER=web3forms
   VITE_WEB3FORMS_ACCESS_KEY=your-access-key
   ```
3. Rebuild / redeploy. Submissions arrive at the email tied to the key. Web3Forms also provides its own spam filtering; the form additionally sends a hidden honeypot field (`botcheck`).

### Option B — Formspree

1. Create a form at [formspree.io](https://formspree.io) and copy the form ID (e.g. `xrgkabcd`).
2. Set:
   ```bash
   VITE_FORM_PROVIDER=formspree
   VITE_FORMSPREE_FORM_ID=xrgkabcd
   ```
3. In the Formspree dashboard, set the form's **reply-to** and enable spam protection as desired.

### Option C — FormSubmit

1. Set:
   ```bash
   VITE_FORM_PROVIDER=formsubmit
   VITE_FORMSUBMIT_EMAIL=business@example.com
   ```
2. Submit the form once from the deployed site; FormSubmit emails a confirmation link to activate the address.

### Option D — Custom endpoint (future backend)

```bash
VITE_FORM_PROVIDER=custom
VITE_FORM_ENDPOINT=https://api.example.com/inquiries
```

The form POSTs JSON:

```json
{
  "reference": "BPO-261214-AB12",
  "full_name": "…", "mobile": "+919876543210", "email": "…",
  "job_category": "…", "preferred_location": "…", "experience_level": "…",
  "selected_package": "…", "message": "…", "consent": "Yes — candidate agreed to the privacy notice",
  "submitted_at": "ISO date", "source": "Website inquiry form (…)"
}
```

### Dev-only mode

```bash
VITE_FORM_PROVIDER=dev-log
```

Logs submissions to the browser console and sends nothing — useful for UI work without a provider. **Never use in production.**

### Behaviour when not configured (by design)

- The form shows an honest notice: *"Online inquiry service not configured…"* (with owner instructions in dev).
- Submitting still validates, then shows **"Your inquiry was not sent"** with a retry button and WhatsApp/email fallbacks — it **never** fakes success.
- On failure or timeout (15 s) the user's input is preserved, and a "Try again" button appears.
- A timestamp-only duplicate guard blocks a second submission within 60 seconds (no candidate data is stored in the browser).

---

## 6. Configure WhatsApp

1. Get the WhatsApp Business number in international format, digits only (India: `91` + 10 digits).
2. Set `VITE_WHATSAPP_NUMBER=919876543210` and redeploy.

Links use the standard click-to-chat URL and are URL-encoded:

```
https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20BPO%20job%20assistance...
```

- Message templates live in `src/config/site.ts → whatsappTemplates` (general, with category, with package).
- Only the chosen category/package name is ever put in the message — never name, phone or email.
- **If the number is blank, no WhatsApp link is rendered** — components show honest placeholder notes instead of a broken link.

---

## 7. Deploying as a static site

Run `npm run build` — output goes to `dist/` (SPA: all routes are served from `index.html`).

### Vercel

1. Import the repository in Vercel (framework preset: **Vite**; `vercel.json` is included).
2. Add environment variables (section 4). At minimum: `VITE_SITE_URL` + form provider + WhatsApp number.
3. Deploy.

### Netlify

1. Import the repository (build command `npm run build`, publish directory `dist`; `netlify.toml` and `public/_redirects` are included).
2. Add environment variables and deploy.

### Any other static host (S3 + CloudFront, GitHub Pages, Cloudflare Pages…)

- Upload the contents of `dist/`.
- Add an SPA fallback so unknown paths return `index.html` with status 200.
- The included `sitemap.xml` / `robots.txt` are generated at build time from `VITE_SITE_URL` and the route registry.

### Security headers

`vercel.json` / `netlify.toml` set `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and long-lived immutable caching for hashed assets. Serve over HTTPS (both hosts do this automatically).

---

## 8. Optional: static prerender (better link previews)

The site is an SPA; each route updates `document.title`, meta description, canonical, OG tags and JSON-LD on navigation. For crawlers and link-preview bots that don't run JavaScript, you can write real HTML per route after building:

```bash
npm run build
npm run prerender      # requires a local Chrome/Chromium (set CHROME_PATH if not auto-detected)
```

This writes `dist/<route>/index.html` for every indexable route with the rendered content and per-route `<title>` / meta tags, while keeping SPA navigation intact. `puppeteer-core` is already in devDependencies; no browser is downloaded by npm. If Chrome isn't available on the build machine, skip this step — the SPA fallback still works.

---

## 9. SEO included

- Per-route `<title>`, meta description, canonical URL, Open Graph + Twitter tags (`src/lib/seo.ts` + `useSeo`).
- `robots.txt` and `sitemap.xml` generated at build from `VITE_SITE_URL`.
- JSON-LD: `WebSite` (home), `FAQPage` (Help Center), `Organization` (static shell in `index.html`). **No fake JobPosting, rating, review or employer data.**
- Semantic landmarks, single `h1` per page, logical heading order, descriptive link text.
- `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` (1200×630), `site.webmanifest`.
- Natural keyword usage in copy (BPO jobs, customer support jobs, voice/non-voice process, back-office jobs, BPO interview assistance…).

---

## 10. Accessibility & performance

- Audited with axe-core (WCAG 2.2 A/AA + best-practice rules): **0 violations across all 10 routes**.
- Skip-to-content link, keyboard-operable mobile menu (focus move-in, Escape to close, focus restore, simple tab loop), `aria-expanded` / `aria-controls`, visible focus rings.
- Forms: explicit labels, required markers, `aria-invalid`, `aria-describedby`, error summary with `role="alert"`, focus moved to the first invalid field.
- FAQ accordion uses `aria-expanded` + `inert` panels; comparison table scroll region is keyboard focusable.
- Colour contrast: text tokens tuned to ≥ 4.5:1 on white, `#F7F8FC` and `#EFF2F8`; large headings use the navy/ink tokens.
- `prefers-reduced-motion` disables animations and smooth scrolling.
- Images: WebP with `srcset`/`sizes`, explicit width/height (no layout shift), lazy loading below the fold, `fetchpriority="high"` on the hero.
- Inner pages are lazy-loaded route chunks; the home bundle is ~118 kB gzipped (React + Router + lucide icons + Manrope font subset).

---

## 11. Owner-supplied details still required

These are intentionally placeholders until the owner confirms them. (Brand name and logo are already owner-supplied: **G&A Manpower Solutions**.)

| Item | Where to set it | Shown as now |
| --- | --- | --- |
| Business email | `VITE_CONTACT_EMAIL` | "Email not configured yet" |
| Business phone | `VITE_CONTACT_PHONE` | "Phone not configured yet" |
| WhatsApp Business number | `VITE_WHATSAPP_NUMBER` | "not configured yet" notes; no links |
| Support hours / response time | `VITE_BUSINESS_HOURS`, `VITE_RESPONSE_TIME` | "Not confirmed yet" chips |
| Domain (for SEO) | `VITE_SITE_URL` | reserved `.example` placeholder in canonical/OG/sitemap |
| Form provider + key | `VITE_FORM_*` | honest "not configured" notice + WhatsApp fallback |
| Legal entity name, registered address, jurisdiction | `src/config/site.ts → legalEntity` | "To be provided by owner" |
| About-page details (founding year, founder/team, service areas, partners) | `src/config/content.ts → aboutPageContent.placeholders` | "To be provided by owner" |
| Package prices, inclusions, taxes | `src/config/packages.ts` | Initial proposed prices (₹15 / ₹199 / ₹490) |
| Final review of Privacy / Terms / Refund drafts | `src/pages/*Policy*.tsx`, `TermsPage.tsx` | "Draft — pending business review" badge + checklist on each page |
| Employer / recruitment partner details | (not rendered anywhere yet) | Nothing invented is displayed |

---

## 12. QA performed

Run during development (headless Chromium):

- **Build & types:** `npm run build` ✅ · `tsc -b` strict ✅ · `eslint .` clean ✅ · 27 unit tests ✅
- **Routes × viewports:** 10 routes at 320 / 390 / 1440 px — 0 horizontal overflow, 0 console errors, 0 broken images ✅
- **Interaction flows (unconfigured build, 24/24):** nav + active state, hash scrolling, category → inquiry prefill, package → inquiry prefill, footer anchors, empty-form validation (8 errors, focus handling), invalid mobile/email, honest "not sent" state, mobile menu open/Escape/close-on-nav, dynamic year, no broken WhatsApp links ✅
- **Configured build with mocked provider (28/28):** wa.me link + encoded template, contact details rendered, `mailto:`/`tel:`, Web3Forms POST payload (access key, labels, reference, consent, no PII in URL), success state with reference, localStorage timestamp-only, duplicate-submit guard, provider 500 → error state → retry succeeds, canonical/OG use configured domain, FAQPage JSON-LD ✅
- **Accessibility:** axe-core — 0 violations on all routes ✅

Verified by code review + unit tests, **not** live-tested: real delivery through Web3Forms/Formspree/FormSubmit (needs the owner's keys) and the optional prerender step against a real Chrome install.

---

## 13. Future extensibility

The structure anticipates the next phases without implementing them now:

- **Job listings / employer partnerships:** add `src/config/jobs.ts` + a `JobCard`, render only verified data; add routes to `src/config/routes.ts`.
- **Backend & payments:** `VITE_FORM_PROVIDER=custom` already posts a stable JSON payload; add order/payment routes per package id.
- **Candidate accounts / dashboard:** the config-driven routes and lazy `pages/` structure extend directly; `lib/*-service.ts` isolates API calls.
- **Automated scheduling/notifications:** the reference id and structured payload are ready to hand to a backend.

---

## 14. Image credits & replacement

**Company logo (owner-supplied):** the G&A Manpower Solutions logo is the owner's asset. Processed transparent variants live in `src/assets/images/`:

- `ga-logo-orig.png` — the original upload (544×381).
- `ga-logo-horizontal.png` — horizontal lockup (G mark + "G & A" + "MANPOWER SOLUTIONS" bar) used in the header.
- `ga-logo-stacked.png` — full stacked lockup used in the footer (on a white chip) and as `public/logo.png` (schema.org `Organization.logo`).
- `ga-logo-mark.png` — the G mark alone (favicon, apple-touch-icon).

`public/favicon.svg` embeds the mark; `public/apple-touch-icon.png` is the mark on a white 180×180 tile. If the brand mark ever changes, replace `ga-logo-orig.png` and regenerate the three variants (transparent background, trimmed), then update `public/favicon.svg`, `public/apple-touch-icon.png` and `public/og-image.jpg`.

The photography in `src/assets/images/` is AI-generated specifically for this project and contains no real employer branding. Replace with licensed real photography any time:

1. Put the original in `src/assets/images/raw/` (not committed if large).
2. Run `npm run optimize:images` to regenerate the 2-width WebP variants (or edit the filenames in the components that import them).
3. Keep the existing aspect ratios (`hero-support`: 4:5, `about-team`: 3:2, `career-guidance`: 3:2, `office-floor`: 16:9) and update `alt` text.
