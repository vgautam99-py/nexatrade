# NexaTrade — Trade Smart. Grow Better.

Stock trading expert connect website: visitors see what the expert does (with proof), see the
services, then talk to the expert / join the community on **WhatsApp** or **Telegram** — in one tap.

- **Frontend only:** React + Vite (`frontend/`). No backend, no database.
  No login, no payment, no in-website chat. Content lives in
  `frontend/src/content/*.json` (services, testimonials, FAQs, market snapshot, expert).
  Contact details (WhatsApp number, Telegram link) live in
  `frontend/src/config/contact.js` — WhatsApp / Telegram are direct links,
  nothing is sent through a server.
- **Specs:** PRD v1.2 / TRD v1.2 (see `../nexatrade/` in the parent workspace, or ask for the docs).
- **Brand:** NexaTrade Brand Kit v1.0 — Navy `#0D223B`, Emerald `#08A65A`, Mint `#12C987`,
  Telegram Blue `#2563EB`; Manrope headings, Inter body.

## Confirmed facts (the only real data in this repo)

| Item | Value |
| --- | --- |
| Expert | Vikash Gautam |
| Email | vikas1726gh@gmail.com |
| WhatsApp | +91 74248 83950 → https://wa.me/917424883950 |
| Telegram | Active → https://t.me/+917424883950 |

## Run locally

```bash
npm run build   # installs deps + builds frontend into frontend/dist/
npm run dev     # Vite dev server on http://localhost:5173
npm run preview # serves the built site locally
```

Then open http://localhost:5173 (home). There is no separate contact page — every Contact button opens the email contact form modal.
There is no backend server — the site is a static frontend only.

## Upload / push to GitHub

This folder **is** the repo — everything GitHub needs is inside it. From this folder:

```bash
git init
git add .
git commit -m "NexaTrade v1.2 — frontend only"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

(Replace `<your-username>/<repo-name>` with your repo. Nothing else needs uploading —
no files live in any chat/memory; the code is only here, in `nexatrade-website/`.)
`.gitignore` already excludes `node_modules/`, `frontend/dist/` and `.env` — never commit those.

## Deploy (Vercel — frontend only)

1. Push to GitHub as above.
2. Import the repo in Vercel, Root Directory: `frontend`, Framework: Vite.
3. Build command: `npm run build` · Output Directory: `dist`. No env vars are needed — the WhatsApp number and Telegram link are direct links in `frontend/src/config/contact.js`.
4. `frontend/vercel.json` rewrites all routes to `index.html` so `/privacy`, `/terms` and unknown URLs (404 page) load directly. There is no backend anywhere in this project.

## Deliberately hidden / placeholder — read before launch

**Telegram is active.** Telegram buttons link to `https://t.me/+917424883950`
(chat with Vikash Gautam on Telegram via his phone number), set as `telegramUrl` in
`frontend/src/config/contact.js`. If a `@username` link is ever preferred, swap that
one value there and redeploy.
- **Market strip shows no numbers.** `frontend/src/content/market.json` ships with `null` values.
  The strip shows "Market updates — snapshot coming soon" until a verified snapshot (value + `asOf`
  date/time + source) is entered. No NIFTY / SENSEX numbers are invented, and the badge never says
  "Live".
- **Testimonials are SAMPLE-labelled.** The section is live with 3 cards, each clearly marked
  SAMPLE with generic text. No real-sounding names or reviews are invented. Replace them 1-to-1 in
  `frontend/src/content/testimonials.json` when real testimonials (with permission) arrive.
  Visitors can also post their own testimonial with the "Say Something" button — it is saved in
  their own browser only (localStorage key `nexatrade-testimonials`) and appears on that device
  only, because there is no backend/database. It is not shared site-wide.
- **Expert photo is an initials avatar ("VG").** No stock person's photo is presented as
  Vikash Gautam. The laughing-professional stock photo (Pexels 2379004) is used only as an
  illustrative community photo, captioned as such. When Vikash's real photo is supplied, set
  `expert.json` → `"photo": "/images/<file>"` (put the file in `frontend/public/images/`).
- **Legal texts are not linked.** Privacy Policy / Terms / Disclaimer / Risk Disclosure are listed
  as plain text in the footer (not dead links) until the real texts + SEBI disclosure wording are
  supplied and legally reviewed. The full risk disclosure is printed in the footer.
- **Photos:** Pexels stock, downloaded into `frontend/public/images/` (self-contained build):
  laughing professional 2379004, market chart 6801648, community discussion 3184292.
  Logos are the brand-kit PNGs in `frontend/public/` (Primary Lockup, Symbol, favicons 32/48px).

## GitHub version — images & logo

The GitHub repo is text-only so it can be pushed with the GitHub connector (which cannot push binary files). Photos load from stable Pexels URLs and the logo is a text wordmark in Manrope — the local zip keeps the brand-kit PNG logo and downloaded photos in `frontend/public/` as well.

## Change content without touching code

- Services: `frontend/src/content/services.json`
- Testimonials: `frontend/src/content/testimonials.json` (set `"sample": false` only for real ones)
- FAQs: `frontend/src/content/faqs.json`
- Market snapshot: `frontend/src/content/market.json` (fill values + `asOf` + `source`, or leave null)
- Expert: `frontend/src/content/expert.json`

After editing content, rebuild (`npm run build`) and redeploy.

## Forms (FormSubmit — no backend)

- **Testimonial form ("Say Something"):** saves the testimonial in the visitor's browser (localStorage, so it
  appears in the marquee on that device) AND emails it to the expert via FormSubmit
  (`https://formsubmit.co/ajax/<expert-email>`, JSON, `_captcha: "false"`). The email send never blocks the
  on-site post — if it fails, the testimonial still appears locally and the toast still shows.
- **Contact form ("Prefer email? Send us a message" button — opens the contact form modal from anywhere on the site):** Name, Contact Number, Email, Profession,
  Message. Sends to the same FormSubmit endpoint with `_replyto` set to the visitor's email. While sending the
  button shows "Sending…"; on failure an error toast shows and the form stays open with the data intact.
- **Toast:** big slide-up toast with a ✓ checkmark, visible for 5 seconds. After a testimonial is posted the
  testimonials section scrolls into view and the new card glows emerald for ~4 seconds.
- **FormSubmit activation (important):** the FIRST submission to a new FormSubmit address triggers an
  activation email to the expert — he must click the activation link in that email before any form mail is
  delivered. After activation, submissions arrive as normal emails. The expert's email address is in code only
  and is never displayed anywhere on the site.
