# NexaTrade — Trade Smart. Grow Better.

Stock trading expert connect website: visitors see what the expert does (with proof), see the
services, then talk to the expert / join the community on **WhatsApp** or **Telegram** — in one tap.

- **Frontend:** React + Vite (`frontend/`)
- **Backend:** Node + Express (`backend/`) — serves the React build, `GET /api/v1/health`, `GET /api/v1/config`
- **Database:** none. No login, no payment, no in-website chat. Content lives in
  `frontend/src/content/*.json` (services, testimonials, FAQs, market snapshot, expert).
- **Specs:** PRD v1.2 / TRD v1.2 (see `../nexatrade/` in the parent workspace, or ask for the docs).
- **Brand:** NexaTrade Brand Kit v1.0 — Navy `#0D223B`, Emerald `#08A65A`, Mint `#12C987`,
  Telegram Blue `#2563EB`; Manrope headings, Inter body.

## Confirmed facts (the only real data in this repo)

| Item | Value |
| --- | --- |
| Expert | Vikash Gautam |
| Email | vikas1726gh@gmail.com |
| WhatsApp | +91 74248 83950 → https://wa.me/917424883950 |
| Telegram | **NOT SET YET — see below** |

## Run locally

```bash
npm run build   # installs deps + builds frontend into frontend/dist/
npm start       # starts Express on http://localhost:3000
```

Then open http://localhost:3000 (home) and http://localhost:3000/contact.
Frontend-only dev mode: `npm run dev:frontend` (Vite on :5173, proxies `/api` to :3000).

Check the backend:

```bash
curl http://localhost:3000/api/v1/health   # {"status":"ok","service":"nexatrade",...}
curl http://localhost:3000/api/v1/config   # public contact links only, no secrets
```

## Upload / push to GitHub

This folder **is** the repo — everything GitHub needs is inside it. From this folder:

```bash
git init
git add .
git commit -m "NexaTrade v1.2 — React + Express website"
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
3. Build command: `npm run build` · Output Directory: `dist`. No env vars are needed for the frontend (WhatsApp number is the public contact default in `frontend/src/config/contact.js`); set `TELEGRAM_USERNAME` in Vercel only if a Telegram integration is added later.
4. `frontend/vercel.json` rewrites all routes to `index.html` so `/contact` loads directly. The Express backend in `backend/` is only for local serving (`npm start`); it is not deployed to Vercel.

## Deliberately hidden / placeholder — read before launch

- **Telegram is hidden on purpose.** A phone number does not make a `t.me` link. All Telegram
  buttons are hidden until `TELEGRAM_USERNAME` (or `TELEGRAM_INVITE_URL`) is set on the server.
  The site shows a "Telegram — coming soon" note instead of a dead link. Set the username, redeploy,
  and the buttons appear automatically — no code change needed.
- **Market strip shows no numbers.** `frontend/src/content/market.json` ships with `null` values.
  The strip shows "Market updates — snapshot coming soon" until a verified snapshot (value + `asOf`
  date/time + source) is entered. No NIFTY / SENSEX numbers are invented, and the badge never says
  "Live".
- **Testimonials are SAMPLE-labelled.** The section is live with 3 cards, each clearly marked
  SAMPLE with generic text. No real-sounding names or reviews are invented. Replace them 1-to-1 in
  `frontend/src/content/testimonials.json` when real testimonials (with permission) arrive.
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
