# HerOpportunity — Full Project Documentation

Generated: 2026-08-13

HerOpportunity is a zero-dependency Node.js web app that renders the HerOpportunity design mockups
(HTML + CSS + vanilla JavaScript) as a working product: verified opportunity listings, category browsing,
AI matching, saved items, profiles, token-based auth, and a government insights dashboard.

## How to run

```
node server/index.js
```

Open http://localhost:3000 — no npm install required (Node.js built-ins only).

## Design fidelity

Every screen was implemented 1:1 from the design PNGs in `C:\Users\HP\Downloads\Heropportunity`:

| Design file | Implemented route |
|---|---|
| Landing Page (1).png | `#/` |
| Opportunities.png | `#/opportunities` |
| View opportunity.png | `#/opportunity/:id` |
| categories.png | `#/categories` |
| AI matching.png / AI matching (1).png | `#/match` |
| AI Result.png | `#/dashboard` |
| login (1).png / Main (1).png | `#/login` |
| signup.png | `#/register` |

Design system: cream background `#FAF7F2`, deep teal `#0C4A42`, Playfair Display serif headlines,
Inter body text, lime accents `#D9EF9F`, pill buttons and 16–18px card radii.
The photography in `public/assets/` was cropped at full resolution from the mockups themselves
(see `crop-design-photos.ps1`).

## Project structure

```
heropportunity/
├── package.json
├── README.md
├── crop-design-photos.ps1     # photo extraction from design PNGs
├── extract-photos.js          # legacy (older SVG design set)
├── public/
│   ├── index.html             # SPA shell
│   ├── styles.css             # design system + all page styles
│   ├── app.js                 # router + page renderers + API client
│   └── assets/                # photography & logo cropped from the design
└── server/
    ├── index.js               # HTTP server + REST API + static files
    ├── db.js                  # JSON persistence
    ├── db.json                # data store (created/seeded at runtime)
    └── seed.js                # 24 seeded opportunities
```

## API overview

| Method & path | Purpose | Auth |
|---|---|---|
| POST /api/auth/register | Create account, returns token | — |
| POST /api/auth/login | Sign in, returns token | — |
| GET /api/auth/me | Current user | Bearer |
| GET /api/opportunities?search=&category= | List/filter opportunities | — |
| GET /api/opportunities/:id | Opportunity detail (counts view) | — |
| POST /api/opportunities/:id/apply-click | Track apply redirect, returns official link | — |
| GET/POST/DELETE /api/saved(/:id) | Saved opportunities | Bearer |
| GET/PUT /api/profile | Profile (drives AI matching) | Bearer |
| POST /api/match | AI matching: returns matches with matchPercent, reasons, gaps | — |
| GET /api/categories | Categories with counts | — |
| GET /api/stats | Dashboard stats + demand by category | — |

## Binary assets

| File | Size |
|---|---|
| `public/assets/detail1.jpg` | 98 KB |
| `public/assets/hero.jpg` | 79 KB |
| `public/assets/login-side.jpg` | 87 KB |
| `public/assets/logo-box.png` | 4 KB |
| `public/assets/logo.png` | 2 KB |
| `public/assets/map.png` | 178 KB |
| `public/assets/match1.jpg` | 1 KB |
| `public/assets/match2.jpg` | 1 KB |
| `public/assets/opp1.jpg` | 16 KB |
| `public/assets/opp2.jpg` | 16 KB |
| `public/assets/opp3.jpg` | 14 KB |
| `public/assets/photo1.jpg` | 64 KB |
| `public/assets/photo2.jpg` | 87 KB |
| `public/assets/photo3.jpg` | 600 KB |
| `public/assets/photo4.jpg` | 614 KB |
| `public/assets/signup-side.jpg` | 94 KB |

> Note: `server/db.json` is the runtime data store (users, saved items, seeded opportunities with view
> counters). It is created automatically on first boot and is not listed as source below.

---

# Full source code


## `package.json`

Package manifest — zero dependencies, start scripts only.

````json
{
  "name": "heropportunity",
  "version": "1.0.0",
  "description": "HerOpportunity - one trusted place to discover scholarships, jobs, funding, training and services made for women. Zero-dependency Node.js app.",
  "main": "server/index.js",
  "scripts": {
    "start": "node server/index.js",
    "dev": "node server/index.js"
  }
}
````

## `README.md`

Project readme.

````markdown
# HerOpportunity

One trusted place to discover scholarships, jobs, funding, training and services made for women — with AI matching and a privacy-conscious government insights dashboard.

Built pixel-faithful to the HerOpportunity design mockups: warm cream canvas, deep teal primary, Playfair Display serif headlines, Inter body type, and the design's own photography.

## Run it

No installation needed — the app has **zero external dependencies** (plain Node.js):

```
node server/index.js
```

Then open http://localhost:3000

## What's inside

| Page | Route | Design source |
|---|---|---|
| Home / Landing | `#/` | `Landing Page (1).png` — hero, floating stat card, explore section |
| Opportunities | `#/opportunities` | `Opportunities.png` — search, filter chips, verified cards |
| Opportunity detail | `#/opportunity/:id` | `View opportunity.png` — why-you-match, eligibility, docs, timeline, sticky apply panel |
| Categories | `#/categories` | `categories.png` — five sector cards with Trending badge |
| AI Match | `#/match` | `AI matching.png` — filter sidebar, match % scoring, match analysis |
| Government insights | `#/dashboard` | `AI Result.png` — stat cards, demand bars, Rwanda map, AI policy insights |
| Sign in | `#/login` | `login (1).png` — split layout with photo panel |
| Register | `#/register` | `signup.png` — split layout with photo panel |
| Saved | `#/saved` | design system applied (no dedicated mockup) |
| Profile | `#/profile` | design system applied (no dedicated mockup) |

Auth is token-based (scrypt password hashing, HMAC-signed tokens). Saved and Profile require sign-in; Profile personalizes the AI matching and the "Why you match" panel.

## Architecture

- `server/index.js` — HTTP server, REST API and static file serving (Node built-ins only)
- `server/seed.js` — 24 seeded verified opportunities across 6 categories
- `server/db.js` + `server/db.json` — JSON-file persistence (users, profiles, saved items, metrics)
- `public/` — single-page app (vanilla JS, hash routing), styles and photography
- `crop-design-photos.ps1` — utility that cropped the photography out of the design PNG mockups into `public/assets/`
- `extract-photos.js` — legacy utility from the earlier SVG design set

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/opportunities?search=&category=`, `GET /api/opportunities/:id`
- `POST /api/opportunities/:id/apply-click` (tracks redirects for insights)
- `GET/POST/DELETE /api/saved(/:id)` — requires `Authorization: Bearer <token>`
- `GET/PUT /api/profile` — requires auth
- `POST /api/match` — AI opportunity matching
- `GET /api/categories`, `GET /api/stats`

## Note on photography

The photos in `public/assets/` are cropped from the reference imagery embedded in the design mockups. Replace them with licensed or owned images before public/production use.
````

## `public/index.html`

SPA shell — loads Playfair Display + Inter fonts, styles.css and app.js.

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HerOpportunity — Bring the right opportunity closer</title>
  <meta name="description" content="Discover scholarships, jobs, funding, and training tailored to empower African women." />
  <link rel="icon" href="/assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div id="app"></div>
  <script src="/app.js"></script>
</body>
</html>
````

## `public/styles.css`

Full design system: cream canvas, deep teal, serif display type, all page layouts.

````css
/* ============================================================
   HerOpportunity — design system
   Cream canvas, deep teal, serif display type (Playfair Display)
   ============================================================ */
:root {
  --bg: #FAF7F2;
  --surface: #FFFFFF;
  --surface-soft: #F5F2EC;
  --ink: #21251F;
  --ink-soft: #3A3E37;
  --muted: #6F7268;
  --faint: #9B9E94;
  --teal: #0C4A42;
  --teal-dark: #093A34;
  --teal-ink: #0B3B34;
  --teal-link: #10695C;
  --line: #E9E4DA;
  --line-soft: #F0EBE2;
  --lime: #D9EF9F;
  --lime-soft: #EAF6D8;
  --lime-ink: #45631D;
  --green: #3D8B4F;
  --red: #D64C4C;
  --footer-bg: #ECE9E2;
  --field: #F4F1EA;
  --shadow-card: 0 1px 2px rgba(33, 37, 31, 0.04), 0 8px 24px rgba(33, 37, 31, 0.05);
  --shadow-float: 0 12px 32px rgba(33, 37, 31, 0.14);
  --serif: 'Playfair Display', Georgia, serif;
  --sans: 'Inter', -apple-system, 'Segoe UI', sans-serif;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: var(--sans);
  background: var(--bg);
  color: var(--ink);
  font-size: 15px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
button { font-family: inherit; cursor: pointer; border: none; background: none; font-size: inherit; }
input, select, textarea { font-family: inherit; font-size: inherit; color: inherit; }

.container { max-width: 1180px; margin: 0 auto; padding: 0 32px; }

.serif { font-family: var(--serif); }

svg.ic { width: 18px; height: 18px; flex: none; }

/* ============ nav ============ */
.nav {
  background: #FCFAF6;
  border-bottom: 1px solid var(--line);
  position: sticky;
  top: 0;
  z-index: 50;
}
.nav-inner {
  display: flex;
  align-items: center;
  gap: 28px;
  height: 64px;
}
.brand { display: flex; align-items: center; gap: 10px; }
.brand img { width: 30px; height: 32px; object-fit: contain; }
.brand-name {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 23px;
  color: var(--teal-ink);
  letter-spacing: -0.2px;
}
.nav-links { display: flex; align-items: center; gap: 26px; margin-left: 16px; }
.nav-links a {
  font-size: 14px;
  color: #51554C;
  padding: 21px 0 19px;
  border-bottom: 2px solid transparent;
}
.nav-links a:hover { color: var(--teal); }
.nav-links a.active {
  color: var(--teal);
  font-weight: 600;
  border-bottom-color: var(--teal);
}
.nav-right { margin-left: auto; display: flex; align-items: center; gap: 22px; }
.nav-signin { font-size: 14px; font-weight: 600; color: var(--ink-soft); }
.nav-signin:hover { color: var(--teal); }
.nav-search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 9px 16px;
  width: 230px;
  color: var(--faint);
  font-size: 13px;
}
.nav-search svg { width: 15px; height: 15px; }
.nav-search input { border: none; outline: none; background: none; width: 100%; font-size: 13px; }
.nav-search input::placeholder { color: var(--faint); }

/* buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 999px;
  padding: 12px 24px;
  transition: background 0.15s, border-color 0.15s, transform 0.1s;
  white-space: nowrap;
}
.btn:active { transform: translateY(1px); }
.btn svg { width: 16px; height: 16px; }
.btn-primary { background: var(--teal); color: #fff; }
.btn-primary:hover { background: var(--teal-dark); }
.btn-outline { background: var(--surface); color: var(--ink-soft); border: 1px solid #DFD9CD; }
.btn-outline:hover { border-color: #C4BEAF; }
.btn-outline-teal { background: transparent; color: var(--teal-link); border: 1px solid #C9D6D0; }
.btn-outline-teal:hover { background: #F1F5F2; }
.btn-sm { padding: 9px 18px; font-size: 13px; }
.btn-rect { border-radius: 10px; }
.btn-block { width: 100%; }

/* ============ footer ============ */
.footer {
  background: var(--footer-bg);
  border-top: 1px solid #E2DED5;
  padding: 44px 0;
  margin-top: auto;
}
.footer-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;
}
.footer-brand { font-family: var(--serif); font-weight: 700; font-size: 21px; color: var(--teal-ink); }
.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px 28px;
  max-width: 420px;
}
.footer-links a {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-soft);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.footer-copy { font-size: 13px; color: var(--muted); text-align: right; max-width: 240px; }

.page { min-height: 100vh; display: flex; flex-direction: column; }
.page-main { flex: 1; }

/* ============ landing ============ */
.hero { padding: 72px 0 40px; }
.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 72px;
  align-items: center;
}
.hero h1 {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 54px;
  line-height: 1.12;
  letter-spacing: -0.5px;
  color: #23271F;
}
.hero-sub {
  margin-top: 26px;
  font-size: 16px;
  color: var(--muted);
  max-width: 430px;
  line-height: 1.65;
}
.hero-actions { display: flex; gap: 16px; margin-top: 34px; }
.hero-media { position: relative; padding-left: 36px; padding-bottom: 28px; }
.hero-photo {
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 22px;
}
.hero-stat {
  position: absolute;
  left: 0;
  bottom: 0;
  background: var(--surface);
  border-radius: 16px;
  box-shadow: var(--shadow-float);
  padding: 18px 22px;
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 190px;
}
.hero-stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--teal);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}
.hero-stat-icon svg { width: 18px; height: 18px; }
.hero-stat-num { font-family: var(--serif); font-weight: 700; font-size: 21px; color: var(--ink); }
.hero-stat-label { font-size: 11.5px; color: var(--muted); line-height: 1.4; max-width: 140px; }

.explore-below { text-align: center; padding: 90px 0 130px; }
.explore-below h2 { font-family: var(--serif); font-weight: 600; font-size: 30px; color: var(--ink); }
.explore-below p { margin-top: 12px; font-size: 13.5px; color: var(--muted); }

/* ============ page headers ============ */
.page-head { padding: 52px 0 8px; }
.page-head h1 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 42px;
  letter-spacing: -0.4px;
  color: var(--ink);
}
.page-head .sub { margin-top: 10px; font-size: 15px; color: var(--muted); max-width: 560px; }
.page-head-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.search-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 13px 18px;
  width: 320px;
  color: var(--faint);
}
.search-pill svg { width: 16px; height: 16px; color: var(--faint); }
.search-pill input { border: none; outline: none; background: none; width: 100%; font-size: 14px; }
.search-pill input::placeholder { color: var(--faint); }

/* chips */
.chips { display: flex; flex-wrap: wrap; gap: 12px; margin: 26px 0 10px; }
.chip {
  border: 1px solid #DFD9CD;
  background: var(--surface);
  color: var(--ink-soft);
  border-radius: 999px;
  padding: 9px 20px;
  font-size: 13px;
  font-weight: 500;
}
.chip:hover { border-color: #C4BEAF; }
.chip.active { background: var(--teal); border-color: var(--teal); color: #fff; font-weight: 600; }

/* ============ opportunity cards ============ */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  padding: 44px 0 72px;
}
.opp-card {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 18px;
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.opp-card-media { position: relative; padding: 10px 10px 0; }
.opp-card-media img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
}
.verified-pill {
  position: absolute;
  top: 20px;
  right: 20px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--green);
}
.verified-pill svg { width: 13px; height: 13px; }
.opp-card-body { padding: 18px 20px 22px; display: flex; flex-direction: column; flex: 1; }
.opp-card-top { display: flex; align-items: center; justify-content: space-between; }
.opp-cat {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: #7A8577;
}
.bookmark-btn { color: #B9BCB2; padding: 4px; border-radius: 8px; }
.bookmark-btn:hover { color: var(--teal); }
.bookmark-btn.saved { color: var(--teal); }
.bookmark-btn svg { width: 19px; height: 19px; }
.opp-title {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 21px;
  line-height: 1.25;
  color: var(--ink);
  margin-top: 10px;
}
.opp-desc {
  margin-top: 10px;
  font-size: 13.5px;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.opp-meta { margin-top: 18px; display: flex; flex-direction: column; gap: 9px; }
.opp-meta-row { display: flex; align-items: center; gap: 9px; font-size: 12.5px; color: #565B52; }
.opp-meta-row svg { width: 15px; height: 15px; color: #8B8F84; }
.opp-meta-row.urgent { color: var(--red); font-weight: 500; }
.opp-meta-row.urgent svg { color: var(--red); }
.opp-card-body .btn { margin-top: 18px; }

.empty-note { padding: 60px 0 90px; text-align: center; color: var(--muted); font-size: 14px; }

/* ============ categories ============ */
.cat-search { margin: 26px 0 10px; }
.cat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 40px 0 72px;
}
.cat-card {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 28px;
  display: flex;
  flex-direction: column;
}
.cat-card.wide { grid-column: span 2; }
.cat-card-top { display: flex; align-items: flex-start; justify-content: space-between; }
.cat-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--surface-soft);
  border: 1px solid var(--line-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-soft);
}
.cat-icon.teal { background: var(--teal); border-color: var(--teal); color: #fff; }
.cat-icon svg { width: 21px; height: 21px; }
.trending-pill {
  background: var(--lime);
  color: var(--lime-ink);
  font-size: 12px;
  font-weight: 600;
  border-radius: 999px;
  padding: 5px 14px;
}
.cat-card h3 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 24px;
  color: var(--ink);
  margin-top: 56px;
}
.cat-card p { margin-top: 10px; font-size: 13.5px; color: var(--muted); flex: 1; }
.cat-explore {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--teal-link);
}
.cat-explore svg { width: 15px; height: 15px; transition: transform 0.15s; }
.cat-card:hover .cat-explore svg { transform: translateX(3px); }

/* ============ AI match ============ */
.match-head { text-align: center; padding: 42px 0 14px; }
.gemini-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #EDF2E9;
  color: #3E5B44;
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 12.5px;
  font-weight: 600;
}
.gemini-pill svg { width: 14px; height: 14px; }
.match-head h1 {
  font-family: var(--serif);
  font-weight: 600;
  font-size: 46px;
  letter-spacing: -0.4px;
  color: var(--ink);
  margin-top: 24px;
}
.match-head p { margin: 16px auto 0; font-size: 14.5px; color: var(--muted); max-width: 560px; }

.match-layout {
  display: grid;
  grid-template-columns: 288px 1fr;
  gap: 36px;
  align-items: start;
  padding: 36px 0 80px;
}
.match-sidebar {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 26px 24px 28px;
  position: sticky;
  top: 88px;
}
.match-sidebar .field-label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink-soft);
  margin: 24px 0 12px;
}
.match-sidebar .field-label:first-child { margin-top: 0; }
.interest-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.interest-chips .chip { padding: 7px 15px; font-size: 12.5px; }
.field-input, .field-select {
  width: 100%;
  background: #FAF8F3;
  border: 1px solid #E5E0D4;
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 13.5px;
  outline: none;
}
.field-input:focus, .field-select:focus { border-color: var(--teal); }
.field-wrap { position: relative; }
.field-wrap svg {
  position: absolute;
  left: 13px;
  top: 50%;
  transform: translateY(-50%);
  width: 15px;
  height: 15px;
  color: #8B8F84;
  pointer-events: none;
}
.field-wrap .field-input { padding-left: 38px; }
.field-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%236F7268' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 13px center;
}
.skill-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: var(--surface-soft);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 12px;
  color: var(--ink-soft);
}
.skill-tag button { display: flex; color: var(--faint); padding: 0; }
.skill-tag button:hover { color: var(--red); }
.skill-tag svg { width: 11px; height: 11px; }
.match-sidebar > .btn { margin-top: 28px; }

.match-results h2 { font-family: var(--serif); font-weight: 700; font-size: 24px; color: var(--ink); }
.match-results-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.match-results-sub { margin-top: 6px; font-size: 13px; color: var(--muted); }
.sort-label { font-size: 12.5px; color: var(--muted); display: inline-flex; align-items: center; gap: 5px; }
.sort-label b { color: var(--ink-soft); font-weight: 600; }
.sort-label svg { width: 13px; height: 13px; }

.match-card {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 26px 28px;
  margin-top: 24px;
}
.match-card-head { display: flex; gap: 18px; }
.match-thumb {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--line-soft);
  flex: none;
}
.match-card-title { flex: 1; min-width: 0; }
.match-card-title h3 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 21px;
  line-height: 1.3;
  color: var(--ink);
}
.match-card-title .meta { margin-top: 6px; font-size: 13px; color: var(--muted); }
.match-tag-row { display: flex; gap: 8px; margin-top: 10px; }
.match-tag {
  background: var(--surface-soft);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ink-soft);
}
.match-score-col { text-align: right; flex: none; }
.match-score {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--lime-soft);
  border-radius: 999px;
  padding: 9px 16px;
}
.match-score .pct { font-family: var(--serif); font-weight: 700; font-size: 20px; color: #2F4A18; }
.match-score .lbl { font-size: 11px; font-weight: 600; color: #45631D; }
.match-score svg { width: 16px; height: 16px; color: var(--green); }
.match-closes { margin-top: 10px; font-size: 12px; color: var(--muted); }
.match-why {
  background: #F5F3ED;
  border-radius: 12px;
  padding: 18px 20px;
  margin-top: 20px;
  display: flex;
  gap: 14px;
}
.match-why svg { width: 17px; height: 17px; color: var(--teal); flex: none; margin-top: 2px; }
.match-why h4 { font-size: 13px; font-weight: 700; color: var(--ink); }
.match-why p { margin-top: 6px; font-size: 13px; color: var(--muted); line-height: 1.6; }
.match-gap { display: flex; align-items: center; gap: 9px; margin-top: 9px; font-size: 13px; color: var(--ink-soft); }
.match-gap svg { width: 13px; height: 13px; color: var(--red); flex: none; margin: 0; }
.match-card-foot { display: flex; justify-content: flex-end; align-items: center; gap: 12px; margin-top: 20px; }
.icon-btn {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid var(--line);
  background: var(--surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #8B8F84;
}
.icon-btn:hover { color: var(--teal); border-color: #C9D6D0; }
.icon-btn.saved { color: var(--teal); }
.icon-btn svg { width: 17px; height: 17px; }
.match-empty {
  border: 1px dashed #D8D2C4;
  border-radius: 16px;
  padding: 60px 30px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  margin-top: 24px;
}

/* ============ opportunity detail ============ */
.crumbs { display: flex; align-items: center; gap: 8px; padding: 26px 0 4px; font-size: 12.5px; color: var(--faint); }
.crumbs a:hover { color: var(--teal); }
.crumbs .sep { color: #C9CCC0; }
.crumbs .here { color: var(--ink-soft); font-weight: 500; }

.detail-head { padding: 14px 0 8px; max-width: 720px; }
.detail-badges { display: flex; align-items: center; gap: 12px; }
.badge-verified {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--lime-soft);
  color: #38541B;
  border-radius: 999px;
  padding: 6px 13px;
  font-size: 11.5px;
  font-weight: 700;
}
.badge-verified svg { width: 13px; height: 13px; }
.badge-cat { font-size: 12px; font-weight: 600; color: var(--muted); }
.detail-head h1 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 40px;
  letter-spacing: -0.3px;
  line-height: 1.15;
  color: var(--ink);
  margin-top: 18px;
}
.detail-head .lede { margin-top: 16px; font-size: 15px; color: var(--muted); line-height: 1.7; }

.detail-photo { margin: 28px 0 10px; }
.detail-photo img { width: 100%; height: 380px; object-fit: cover; border-radius: 18px; }

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 44px;
  align-items: start;
  padding: 28px 0 80px;
}

.why-match {
  background: #F2F7EC;
  border: 1px solid #DDE9CE;
  border-radius: 14px;
  padding: 22px 24px;
  display: flex;
  gap: 16px;
}
.why-match-icon {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--teal);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
.why-match-icon svg { width: 17px; height: 17px; }
.why-match h3 { font-family: var(--serif); font-weight: 700; font-size: 18px; color: var(--ink); }
.why-match p { margin-top: 8px; font-size: 13.5px; color: #4C5546; line-height: 1.7; }

.detail-section { margin-top: 40px; }
.detail-section-head { display: flex; align-items: center; gap: 10px; }
.detail-section-head svg { width: 18px; height: 18px; color: var(--teal-link); }
.detail-section-head h2 { font-family: var(--serif); font-weight: 700; font-size: 22px; color: var(--ink); }
.detail-section .body { margin-top: 16px; font-size: 14px; color: var(--muted); line-height: 1.75; }
.detail-section .body p + p { margin-top: 14px; }

.apply-list { margin-top: 18px; display: flex; flex-direction: column; gap: 12px; }
.apply-item {
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 12px;
  padding: 15px 18px;
  font-size: 13.5px;
  color: var(--ink-soft);
}
.apply-item svg { width: 18px; height: 18px; color: var(--green); flex: none; }

.need-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 18px; }
.need-card {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 12px;
  padding: 17px 18px;
}
.need-card svg { width: 18px; height: 18px; color: var(--muted); flex: none; margin-top: 2px; }
.need-card b { display: block; font-size: 13.5px; font-weight: 600; color: var(--ink); }
.need-card span { display: block; margin-top: 3px; font-size: 12px; color: var(--faint); }

.timeline { margin-top: 20px; position: relative; padding-left: 7px; }
.timeline::before {
  content: '';
  position: absolute;
  left: 10px;
  top: 8px;
  bottom: 14px;
  width: 1.5px;
  background: var(--line);
}
.timeline-item { position: relative; padding: 0 0 26px 30px; }
.timeline-item:last-child { padding-bottom: 0; }
.timeline-dot {
  position: absolute;
  left: 0;
  top: 4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--teal);
  outline: 4px solid var(--bg);
}
.timeline-dot.red { background: var(--red); }
.timeline-dot.hollow { background: var(--bg); border: 2px solid #B9BCB2; width: 6px; height: 6px; }
.timeline-item b { display: block; font-size: 13.5px; font-weight: 600; color: var(--ink); }
.timeline-item span { display: block; margin-top: 2px; font-size: 12.5px; color: var(--muted); }

.detail-side {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 10px 22px 22px;
  position: sticky;
  top: 88px;
}
.side-row { display: flex; gap: 14px; padding: 16px 0; border-bottom: 1px solid var(--line-soft); }
.side-row svg { width: 17px; height: 17px; color: var(--teal-link); flex: none; margin-top: 2px; }
.side-row .k {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 1.1px;
  text-transform: uppercase;
  color: var(--faint);
}
.side-row .v { margin-top: 3px; font-size: 13.5px; font-weight: 600; color: var(--ink); }
.detail-side .btn { margin-top: 14px; }
.side-closes { text-align: center; margin-top: 16px; font-size: 12px; color: var(--faint); }

/* ============ dashboard ============ */
.dash-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding: 48px 0 26px; border-bottom: 1px solid var(--line); }
.dash-head h1 { font-family: var(--serif); font-weight: 700; font-size: 40px; color: var(--ink); }
.dash-head .sub { margin-top: 10px; font-size: 14px; color: var(--muted); max-width: 460px; }

.stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding: 40px 0 10px; }
.stat-card {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 24px 26px;
}
.stat-card-top { display: flex; align-items: flex-start; justify-content: space-between; }
.stat-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.3px;
  text-transform: uppercase;
  color: #71756A;
}
.stat-icon {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-icon svg { width: 17px; height: 17px; }
.stat-icon.lime { background: #CDE97C; color: #335012; }
.stat-icon.teal { background: var(--teal); color: #fff; }
.stat-icon.plain { background: var(--surface); border: 1px solid var(--line); color: var(--ink-soft); }
.stat-num { font-family: var(--serif); font-weight: 700; font-size: 34px; color: var(--ink); margin-top: 14px; }
.stat-delta { display: flex; align-items: center; gap: 6px; margin-top: 10px; font-size: 12px; font-weight: 600; color: var(--green); }
.stat-delta svg { width: 13px; height: 13px; }

.dash-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 28px;
  align-items: start;
  padding: 34px 0 80px;
}
.dash-col { display: flex; flex-direction: column; gap: 28px; }
.panel {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 28px;
}
.panel-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.panel-head h2 { font-family: var(--serif); font-weight: 700; font-size: 22px; color: var(--ink); }
.panel-link { font-size: 12.5px; font-weight: 600; color: var(--teal-link); }
.demand-rows { margin-top: 26px; display: flex; flex-direction: column; gap: 20px; }
.demand-row { display: grid; grid-template-columns: 96px 1fr 44px; align-items: center; gap: 16px; }
.demand-row .lbl { font-size: 13px; color: var(--ink-soft); }
.demand-track { height: 10px; border-radius: 999px; background: #EFEBE1; overflow: hidden; }
.demand-fill { height: 100%; border-radius: 999px; }
.demand-row .pct { font-size: 12.5px; font-weight: 600; color: var(--muted); text-align: right; }

.map-wrap { position: relative; margin-top: 22px; }
.map-wrap img { width: 100%; border-radius: 12px; border: 1px solid var(--line-soft); }
.map-pill {
  position: absolute;
  top: -46px;
  right: 0;
  background: var(--surface-soft);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-soft);
}
.map-key {
  position: absolute;
  left: 6px;
  bottom: 6px;
  background: var(--surface);
  border-radius: 12px;
  box-shadow: var(--shadow-float);
  padding: 18px 22px;
  min-width: 172px;
  min-height: 86px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.map-key span { display: block; font-size: 10.5px; color: var(--muted); }
.map-key b { display: block; font-family: var(--serif); font-size: 19px; font-weight: 700; color: var(--ink); margin-top: 2px; }

.policy-panel { border-top: 5px solid var(--teal); }
.policy-head { display: flex; align-items: center; gap: 12px; }
.policy-head svg { width: 22px; height: 22px; color: var(--teal); }
.policy-head h2 { font-family: var(--serif); font-weight: 700; font-size: 21px; color: var(--ink); }
.policy-sub { margin-top: 14px; font-size: 13px; color: var(--muted); line-height: 1.7; padding-bottom: 18px; border-bottom: 1px solid var(--line-soft); }
.policy-items { margin-top: 6px; }
.policy-item { display: flex; gap: 14px; padding: 16px 0; }
.policy-item + .policy-item { border-top: 1px solid var(--line-soft); }
.policy-dot {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
.policy-dot svg { width: 14px; height: 14px; }
.policy-dot.lime { background: #CDE97C; color: #335012; }
.policy-dot.gray { background: var(--surface-soft); border: 1px solid var(--line); color: var(--ink-soft); }
.policy-dot.teal { background: var(--teal); color: #fff; }
.policy-item b { display: block; font-size: 13px; font-weight: 700; color: var(--ink); }
.policy-item p { margin-top: 4px; font-size: 12px; color: var(--muted); line-height: 1.6; }
.policy-panel .btn { margin-top: 18px; }

/* ============ auth ============ */
.auth { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; background: var(--bg); }
.auth-visual { position: relative; overflow: hidden; }
.auth-visual img { width: 100%; height: 100%; object-fit: cover; object-position: top; position: absolute; inset: 0; }
.auth-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(7, 42, 38, 0) 45%, rgba(7, 42, 38, 0.82) 100%);
}
.auth-visual-text { position: absolute; left: 40px; right: 48px; bottom: 42px; z-index: 1; color: #fff; }
.auth-visual-text h2 {
  font-family: var(--serif);
  font-weight: 700;
  font-size: 40px;
  line-height: 1.15;
  letter-spacing: -0.3px;
}
.auth-visual-text p { margin-top: 16px; font-size: 15px; color: rgba(255, 255, 255, 0.85); max-width: 440px; line-height: 1.6; }
.auth-form-col { display: flex; align-items: center; justify-content: center; padding: 48px 32px; }
.auth-form { width: 100%; max-width: 384px; }
.auth-logo { width: 52px; height: 50px; object-fit: contain; margin-bottom: 44px; }
.auth-form h1 { font-family: var(--serif); font-weight: 700; font-size: 32px; letter-spacing: -0.2px; }
.auth-form h1.teal { color: var(--teal-ink); }
.auth-form .sub { margin-top: 10px; font-size: 14px; color: var(--muted); }
.auth-field { margin-top: 24px; }
.auth-label-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; }
.auth-label { font-size: 13px; font-weight: 600; color: var(--ink-soft); }
.auth-forgot { font-size: 12px; font-weight: 600; color: var(--teal-link); }
.auth-input-wrap { position: relative; }
.auth-input-wrap > svg {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #A5A89D;
  pointer-events: none;
}
.auth-input {
  width: 100%;
  background: var(--field);
  border: 1px solid #E6E1D5;
  border-radius: 10px;
  padding: 13px 42px 13px 42px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s;
}
.auth-input.no-icon { padding-left: 15px; }
.auth-input:focus { border-color: var(--teal); background: #fff; }
.auth-input::placeholder { color: #A5A89D; }
.eye-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #A5A89D;
  display: flex;
  padding: 4px;
}
.eye-btn:hover { color: var(--ink-soft); }
.eye-btn svg { width: 17px; height: 17px; }
.auth-hint { margin-top: 8px; font-size: 11.5px; color: var(--faint); }
.auth-error {
  margin-top: 16px;
  background: #FBEDED;
  border: 1px solid #F0CFCF;
  color: #A33B3B;
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 13px;
}
.auth-form .btn-submit { margin-top: 26px; padding: 14px; }
.auth-divider { display: flex; align-items: center; gap: 14px; margin: 26px 0; }
.auth-divider::before, .auth-divider::after { content: ''; flex: 1; height: 1px; background: #DED9CC; }
.auth-divider span { font-size: 11px; letter-spacing: 0.4px; color: var(--faint); }
.auth-divider span.caps { text-transform: uppercase; letter-spacing: 1px; }
.social-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border-radius: 10px;
  padding: 12px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-soft);
  background: #F1EEE7;
  border: 1px solid transparent;
}
.social-btn.bordered { background: #fff; border-color: #E4DFD3; }
.social-btn:hover { border-color: #C9C3B4; }
.social-btn svg { width: 17px; height: 17px; }
.auth-switch { margin-top: 28px; text-align: center; font-size: 13.5px; color: var(--muted); }
.auth-switch a { color: var(--teal-link); font-weight: 600; }

/* ============ profile / saved ============ */
.form-panel {
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: 16px;
  box-shadow: var(--shadow-card);
  padding: 32px;
  max-width: 640px;
  margin: 36px 0 80px;
}
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.form-grid .full { grid-column: span 2; }
.form-panel label { display: block; font-size: 13px; font-weight: 600; color: var(--ink-soft); margin-bottom: 8px; }
.form-panel .btn { margin-top: 26px; }
.form-saved-note { display: inline-block; margin-left: 14px; font-size: 13px; color: var(--green); font-weight: 600; }

.reminder-strip {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--lime-soft);
  border: 1px solid #DCE9C4;
  border-radius: 12px;
  padding: 14px 18px;
  margin-top: 26px;
  font-size: 13.5px;
  color: #3E5320;
}
.reminder-strip svg { width: 16px; height: 16px; flex: none; }

/* toast */
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--ink);
  color: #fff;
  border-radius: 999px;
  padding: 11px 22px;
  font-size: 13px;
  z-index: 200;
  box-shadow: var(--shadow-float);
  animation: toast-in 0.2s ease;
}
@keyframes toast-in { from { opacity: 0; transform: translate(-50%, 8px); } }

/* ============ responsive ============ */
@media (max-width: 1020px) {
  .cards-grid, .cat-grid, .stat-grid { grid-template-columns: repeat(2, 1fr); }
  .cat-card.wide { grid-column: span 2; }
  .match-layout, .detail-layout, .dash-grid { grid-template-columns: 1fr; }
  .match-sidebar, .detail-side { position: static; }
  .hero-grid { grid-template-columns: 1fr; gap: 48px; }
  .nav-links { display: none; }
}
@media (max-width: 720px) {
  .container { padding: 0 20px; }
  .cards-grid, .cat-grid, .stat-grid, .need-grid, .form-grid, .social-row { grid-template-columns: 1fr; }
  .cat-card.wide { grid-column: span 1; }
  .form-grid .full { grid-column: span 1; }
  .hero h1 { font-size: 38px; }
  .auth { grid-template-columns: 1fr; }
  .auth-visual { display: none; }
  .footer-inner { flex-direction: column; align-items: flex-start; }
  .footer-copy { text-align: left; }
}
````

## `public/app.js`

Single-page app: hash router, API client, and renderers for all 10 screens.

````javascript
/* HerOpportunity SPA — vanilla JS, hash routing, renders the design system. */
(() => {
  const app = document.getElementById('app');

  /* ================= icons ================= */
  const I = {
    arrowRight: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    search: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    trendingUp: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    checkCircle: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    bookmark: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    bookmarkFill: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    building: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    pin: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mail: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    lock: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    eye: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>',
    sparkle: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.1 6.2L20 10l-5.9 1.8L12 18l-2.1-6.2L4 10l5.9-1.8L12 2z"/><path d="M19 15l.9 2.6L22.5 18l-2.6.9L19 21.5l-.9-2.6L15.5 18l2.6-.9L19 15z"/></svg>',
    chevDown: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    info: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    x: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    download: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    briefcase: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    external: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    heart: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    laptop: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>',
    wallet: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>',
    shieldPlus: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>',
    bulb: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
    file: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    calendar: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
    chat: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg>',
    leaf: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    google: '<svg class="ic" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.93-2.91l-3.87-3a7.24 7.24 0 0 1-10.8-3.8H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.26 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l3.99-3.1z"/><path fill="#EA4335" d="M12 4.77c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.97 11.97 0 0 0 1.27 6.61l3.99 3.1A7.2 7.2 0 0 1 12 4.77z"/></svg>',
    linkedin: '<svg class="ic" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="3" fill="#0A66C2"/><path fill="#fff" d="M7.94 9.5H5.6v8h2.34v-8zM6.77 8.4a1.36 1.36 0 1 0 0-2.72 1.36 1.36 0 0 0 0 2.72zM12.1 13.3c0-1.06.49-1.7 1.43-1.7.86 0 1.28.61 1.28 1.7v4.2h2.33v-5.02c0-2.03-1.15-3.01-2.75-3.01-1.61 0-2.29.85-2.29.85V9.5H9.85v8h2.25v-4.2z"/></svg>'
  };

  /* ================= state / api ================= */
  const store = {
    get token() { return localStorage.getItem('ho_token'); },
    set token(v) { v ? localStorage.setItem('ho_token', v) : localStorage.removeItem('ho_token'); },
    get user() { try { return JSON.parse(localStorage.getItem('ho_user')); } catch { return null; } },
    set user(v) { v ? localStorage.setItem('ho_user', JSON.stringify(v)) : localStorage.removeItem('ho_user'); }
  };
  let savedIds = new Set();

  async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (store.token) headers.Authorization = `Bearer ${store.token}`;
    const res = await fetch(path, { ...opts, headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed'), { status: res.status });
    return data;
  }

  async function refreshSaved() {
    if (!store.token) { savedIds = new Set(); return; }
    try {
      const { opportunities } = await api('/api/saved');
      savedIds = new Set(opportunities.map(o => o.id));
    } catch { savedIds = new Set(); }
  }

  /* ================= helpers ================= */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtNum = (n) => Number(n).toLocaleString('en-US');
  const cardImg = (o) => `/assets/opp${(o.id % 3) + 1}.jpg`;

  function daysLeft(deadline) {
    return Math.ceil((new Date(deadline) - Date.now()) / 86400000);
  }
  function closesText(deadline) {
    const d = daysLeft(deadline);
    if (d < 0) return 'Closed';
    if (d === 0) return 'Closes today';
    if (d <= 10) return `Closes in ${d} day${d === 1 ? '' : 's'}`;
    return 'Closes ' + new Date(deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function fmtDate(d, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
    return new Date(d).toLocaleDateString('en-GB', opts);
  }
  const addDays = (date, n) => { const d = new Date(date); d.setDate(d.getDate() + n); return d; };

  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function requireAuth() {
    if (store.token) return true;
    sessionStorage.setItem('ho_after_login', location.hash);
    location.hash = '#/login';
    return false;
  }

  /* ================= chrome (nav / footer) ================= */
  function nav(active, { searchVariant = false } = {}) {
    const links = [
      ['#/', 'Home', 'home'],
      ['#/opportunities', 'Opportunities', 'opportunities'],
      ['#/categories', 'Categories', 'categories'],
      ['#/match', 'AI Match', 'match'],
      ['#/saved', 'Saved', 'saved'],
      ['#/profile', 'Profile', 'profile']
    ].map(([href, label, key]) =>
      `<a href="${href}" class="${active === key ? 'active' : ''}">${label}</a>`
    ).join('');
    const left = searchVariant
      ? `<div class="nav-search">${I.search}<input id="nav-search-input" type="text" placeholder="Search opportunities..." /></div>`
      : `<a class="brand" href="#/"><img src="/assets/logo.png" alt="HerOpportunity" /><span class="brand-name">HerOpportunity</span></a>`;
    const auth = store.user
      ? `<a href="#" id="nav-signout" class="nav-signin">Sign Out</a>`
      : `<a href="#/login" class="nav-signin">Sign In</a>`;
    return `
      <header class="nav">
        <div class="container nav-inner">
          ${left}
          <nav class="nav-links">${links}</nav>
          <div class="nav-right">
            ${auth}
            <a class="btn btn-primary btn-sm" href="#/opportunities">Find Opportunities</a>
          </div>
        </div>
      </header>`;
  }

  function footer() {
    return `
      <footer class="footer">
        <div class="container footer-inner">
          <div class="footer-brand">HerOpportunity</div>
          <div class="footer-links">
            <a href="#/">About Us</a>
            <a href="#/">Terms of Service</a>
            <a href="#/">Privacy Policy</a>
            <a href="#/">Contact Support</a>
            <a href="#/dashboard">Impact Reports</a>
          </div>
          <div class="footer-copy">&copy; 2024 HerOpportunity Platform. All rights reserved.</div>
        </div>
      </footer>`;
  }

  function shell(active, content, opts = {}) {
    return `<div class="page">${nav(active, opts)}<main class="page-main">${content}</main>${footer()}</div>`;
  }

  function bindChrome() {
    const out = document.getElementById('nav-signout');
    if (out) out.addEventListener('click', (e) => {
      e.preventDefault();
      store.token = null; store.user = null; savedIds = new Set();
      toast('Signed out');
      render();
    });
    const navSearch = document.getElementById('nav-search-input');
    if (navSearch) navSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        sessionStorage.setItem('ho_search', navSearch.value.trim());
        location.hash = '#/opportunities';
      }
    });
  }

  function bindBookmarks(scope = document) {
    scope.querySelectorAll('[data-save-id]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault(); e.stopPropagation();
        if (!requireAuth()) return;
        const id = Number(btn.dataset.saveId);
        try {
          if (savedIds.has(id)) {
            await api(`/api/saved/${id}`, { method: 'DELETE' });
            savedIds.delete(id);
            toast('Removed from saved');
          } else {
            await api(`/api/saved/${id}`, { method: 'POST' });
            savedIds.add(id);
            toast('Opportunity saved');
          }
          btn.classList.toggle('saved', savedIds.has(id));
          btn.innerHTML = savedIds.has(id) ? I.bookmarkFill : I.bookmark;
        } catch (err) { toast(err.message); }
      });
    });
  }

  /* ================= opportunity card ================= */
  function oppCard(o) {
    const d = daysLeft(o.deadline);
    const urgent = d >= 0 && d <= 7;
    const saved = savedIds.has(o.id);
    return `
      <article class="opp-card">
        <a class="opp-card-media" href="#/opportunity/${o.id}">
          <img src="${cardImg(o)}" alt="${esc(o.title)}" />
          ${o.verified ? `<span class="verified-pill">${I.checkCircle} Verified</span>` : ''}
        </a>
        <div class="opp-card-body">
          <div class="opp-card-top">
            <span class="opp-cat">${esc(o.category)}</span>
            <button class="bookmark-btn ${saved ? 'saved' : ''}" data-save-id="${o.id}" aria-label="Save">${saved ? I.bookmarkFill : I.bookmark}</button>
          </div>
          <a href="#/opportunity/${o.id}"><h3 class="opp-title">${esc(o.title)}</h3></a>
          <p class="opp-desc">${esc(o.description)}</p>
          <div class="opp-meta">
            <div class="opp-meta-row">${I.building} ${esc(o.benefit)}</div>
            <div class="opp-meta-row">${I.pin} ${esc(o.location)}</div>
            <div class="opp-meta-row ${urgent ? 'urgent' : ''}">${I.clock} ${closesText(o.deadline)}</div>
          </div>
          <a class="btn btn-primary btn-rect btn-block" href="#/opportunity/${o.id}">View Opportunity</a>
        </div>
      </article>`;
  }

  /* ================= pages ================= */
  function pageHome() {
    app.innerHTML = shell('home', `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <h1>Bring the right opportunity closer.</h1>
            <p class="hero-sub">Discover scholarships, jobs, funding, and training tailored to empower African women. Step into your next phase of growth with opportunities curated just for you.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/opportunities">Find Opportunities ${I.arrowRight}</a>
              <a class="btn btn-outline" href="#explore">How It Works</a>
            </div>
          </div>
          <div class="hero-media">
            <img class="hero-photo" src="/assets/hero.jpg" alt="Woman working on a laptop" />
            <div class="hero-stat">
              <div class="hero-stat-icon">${I.trendingUp}</div>
              <div>
                <div class="hero-stat-num">4,820+</div>
                <div class="hero-stat-label">opportunities verified and growing</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="explore-below" id="explore">
        <div class="container">
          <h2>Explore more below</h2>
          <p>This preview provides the foundation of the structural layout.</p>
        </div>
      </section>`);
    bindChrome();
  }

  const OPP_CHIPS = ['All', 'Education', 'Employment', 'Entrepreneurship', 'Grants', 'Mentorship'];
  function chipFilter(list, chip) {
    switch (chip) {
      case 'Education': return list.filter(o => o.category === 'Education');
      case 'Employment': return list.filter(o => o.category === 'Employment');
      case 'Entrepreneurship': return list.filter(o => o.category === 'Business');
      case 'Grants': return list.filter(o => o.type === 'Funding');
      case 'Mentorship': return list.filter(o => o.type === 'Mentorship' || o.type === 'Fellowship');
      default: return list;
    }
  }

  async function pageOpportunities() {
    const presetSearch = sessionStorage.getItem('ho_search') || '';
    sessionStorage.removeItem('ho_search');
    app.innerHTML = shell('opportunities', `
      <section class="page-head">
        <div class="container">
          <div class="page-head-row">
            <div>
              <h1>Opportunities</h1>
              <p class="sub">Find verified opportunities that match your goals.</p>
            </div>
            <label class="search-pill">${I.search}<input id="opp-search" type="text" placeholder="Search fellowships, grants, jobs..." value="${esc(presetSearch)}" /></label>
          </div>
          <div class="chips" id="opp-chips">
            ${OPP_CHIPS.map((c, i) => `<button class="chip ${i === 0 ? 'active' : ''}" data-chip="${c}">${c}</button>`).join('')}
          </div>
        </div>
      </section>
      <section class="container">
        <div class="cards-grid" id="opp-grid"></div>
      </section>`);
    bindChrome();

    let all = [];
    try { all = (await api('/api/opportunities')).opportunities; } catch { /* grid stays empty */ }

    let chip = 'All';
    const grid = document.getElementById('opp-grid');
    const searchEl = document.getElementById('opp-search');

    function draw() {
      const q = searchEl.value.trim().toLowerCase();
      let list = chipFilter(all, chip);
      if (q) list = list.filter(o => [o.title, o.category, o.type, o.location, o.benefit, o.description].join(' ').toLowerCase().includes(q));
      grid.innerHTML = list.length
        ? list.map(oppCard).join('')
        : `<div class="empty-note" style="grid-column:1/-1">No opportunities found. Try a different search or filter.</div>`;
      bindBookmarks(grid);
    }
    document.getElementById('opp-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-chip]');
      if (!btn) return;
      chip = btn.dataset.chip;
      document.querySelectorAll('#opp-chips .chip').forEach(c => c.classList.toggle('active', c === btn));
      draw();
    });
    searchEl.addEventListener('input', draw);
    draw();
  }

  async function pageDetail(id) {
    let o;
    try { o = await api(`/api/opportunities/${id}`); }
    catch {
      app.innerHTML = shell('opportunities', `<div class="container empty-note">Opportunity not found. <a href="#/opportunities" style="color:var(--teal-link);font-weight:600">Back to opportunities</a></div>`);
      bindChrome();
      return;
    }
    const d = daysLeft(o.deadline);
    const deadline = new Date(o.deadline);
    const saved = savedIds.has(o.id);

    let profile = null;
    if (store.token) { try { profile = await api('/api/profile'); } catch { /* ignore */ } }
    const whyText = profile && (profile.interests || profile.field)
      ? `Based on your profile, your background in ${esc(profile.field || profile.interests)} and stated interest in ${esc(profile.interests || 'this area')} align with this opportunity's goals. Your location and education level fit the eligibility framework of this program.`
      : `Sign in and complete your profile to see a personalized analysis of how your background, skills and goals align with this opportunity.`;

    const needIcons = [I.file, I.file, I.eye, I.users];
    const needs = String(o.requirements || '').split('•').map(s => s.trim()).filter(Boolean);
    const timeline = [
      { label: 'Applications Open', date: addDays(deadline, -60), dot: '' },
      { label: 'Information Session Webinar', date: addDays(deadline, -30), dot: 'hollow' },
      { label: 'Application Deadline', date: deadline, dot: 'red' },
      { label: 'Program Commences', date: addDays(deadline, 90), dot: 'hollow' }
    ];

    app.innerHTML = shell('opportunities', `
      <div class="container">
        <div class="crumbs">
          <a href="#/">Home</a><span class="sep">/</span>
          <a href="#/opportunities">Opportunities</a><span class="sep">/</span>
          <span class="here">${esc(o.category)}</span>
        </div>
        <div class="detail-head">
          <div class="detail-badges">
            <span class="badge-verified">${I.checkCircle} Verified Partner</span>
            <span class="badge-cat">${esc(o.type)}</span>
          </div>
          <h1>${esc(o.title)}</h1>
          <p class="lede">${esc(o.description)}</p>
        </div>
        <div class="detail-photo"><img src="/assets/detail1.jpg" alt="${esc(o.title)}" /></div>
        <div class="detail-layout">
          <div>
            <div class="why-match">
              <div class="why-match-icon">${I.sparkle}</div>
              <div>
                <h3>Why you match</h3>
                <p>${whyText}</p>
              </div>
            </div>
            <div class="detail-section">
              <div class="detail-section-head">${I.info}<h2>About this opportunity</h2></div>
              <div class="body">
                <p>${esc(o.description)}</p>
                <p>This is a verified listing. Review the eligibility criteria and required documents below, then apply directly through the official provider website — HerOpportunity never charges application fees.</p>
              </div>
            </div>
            <div class="detail-section">
              <div class="detail-section-head">${I.users}<h2>Who can apply?</h2></div>
              <div class="apply-list">
                ${(o.eligibility || []).map(e => `<div class="apply-item">${I.checkCircle}<span>${esc(e)}</span></div>`).join('')}
              </div>
            </div>
            <div class="detail-section">
              <div class="detail-section-head">${I.file}<h2>What you need</h2></div>
              <div class="need-grid">
                ${needs.map((n, i) => `<div class="need-card">${needIcons[i % needIcons.length]}<div><b>${esc(n)}</b><span>Required</span></div></div>`).join('')}
              </div>
            </div>
            <div class="detail-section">
              <div class="detail-section-head">${I.calendar}<h2>Important dates</h2></div>
              <div class="timeline">
                ${timeline.map(t => `
                  <div class="timeline-item">
                    <span class="timeline-dot ${t.dot}"></span>
                    <b>${t.label}</b>
                    <span>${fmtDate(t.date)}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
          <aside class="detail-side">
            <div class="side-row">${I.calendar}<div><div class="k">Deadline</div><div class="v">${fmtDate(o.deadline, { day: '2-digit', month: 'short', year: 'numeric' })}</div></div></div>
            <div class="side-row">${I.pin}<div><div class="k">Location</div><div class="v">${esc(o.location)}</div></div></div>
            <div class="side-row">${I.building}<div><div class="k">Provider</div><div class="v">Verified partner</div></div></div>
            <div class="side-row" style="border-bottom:none">${I.wallet}<div><div class="k">Cost</div><div class="v">No application fee</div></div></div>
            <button class="btn btn-primary btn-rect btn-block" id="apply-btn">Apply on Official Website ${I.external}</button>
            <button class="btn btn-outline-teal btn-rect btn-block" id="save-btn">${saved ? I.bookmarkFill : I.heart} ${saved ? 'Saved' : 'Save Opportunity'}</button>
            <div class="side-closes">${d >= 0 ? `Closes in ${d} day${d === 1 ? '' : 's'}` : 'Applications closed'}</div>
          </aside>
        </div>
      </div>`, { searchVariant: true });
    bindChrome();

    document.getElementById('apply-btn').addEventListener('click', async () => {
      try {
        const { link } = await api(`/api/opportunities/${o.id}/apply-click`, { method: 'POST' });
        window.open(link, '_blank');
      } catch (err) { toast(err.message); }
    });
    document.getElementById('save-btn').addEventListener('click', async (e) => {
      if (!requireAuth()) return;
      const btn = e.currentTarget;
      try {
        if (savedIds.has(o.id)) {
          await api(`/api/saved/${o.id}`, { method: 'DELETE' });
          savedIds.delete(o.id);
          btn.innerHTML = `${I.heart} Save Opportunity`;
          toast('Removed from saved');
        } else {
          await api(`/api/saved/${o.id}`, { method: 'POST' });
          savedIds.add(o.id);
          btn.innerHTML = `${I.bookmarkFill} Saved`;
          toast('Opportunity saved');
        }
      } catch (err) { toast(err.message); }
    });
  }

  const CATEGORY_CARDS = [
    { title: 'Technology & Innovation', desc: 'Software engineering, data science, product management, and emerging tech roles.', icon: 'laptop', teal: true, trending: true, wide: true, filter: 'Technology' },
    { title: 'Leadership', desc: 'Executive roles, board memberships, and strategic management.', icon: 'users', filter: 'Leadership' },
    { title: 'Finance', desc: 'Investment banking, fintech, accounting, and financial planning.', icon: 'wallet', filter: 'Business' },
    { title: 'Healthcare', desc: 'Medical administration, clinical roles, health-tech, and public health initiatives.', icon: 'shieldPlus', filter: 'Health' },
    { title: 'Entrepreneurship', desc: 'Startup funding, incubation programs, and small business resources.', icon: 'bulb', filter: 'Business' }
  ];

  function pageCategories() {
    app.innerHTML = shell('categories', `
      <section class="page-head">
        <div class="container">
          <h1>Browse by Category</h1>
          <p class="sub">Explore opportunities tailored to your expertise and aspirations across various professional sectors.</p>
          <div class="cat-search">
            <label class="search-pill" style="width:420px;max-width:100%">${I.search}<input id="cat-search" type="text" placeholder="Search categories..." /></label>
          </div>
        </div>
      </section>
      <section class="container">
        <div class="cat-grid" id="cat-grid"></div>
      </section>`);
    bindChrome();

    const grid = document.getElementById('cat-grid');
    const searchEl = document.getElementById('cat-search');
    function draw() {
      const q = searchEl.value.trim().toLowerCase();
      const list = CATEGORY_CARDS.filter(c => !q || (c.title + ' ' + c.desc).toLowerCase().includes(q));
      grid.innerHTML = list.length ? list.map(c => `
        <a class="cat-card ${c.wide && !q ? 'wide' : ''}" href="#/opportunities" data-cat="${c.filter}">
          <div class="cat-card-top">
            <div class="cat-icon ${c.teal ? 'teal' : ''}">${I[c.icon]}</div>
            ${c.trending ? '<span class="trending-pill">Trending</span>' : ''}
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <span class="cat-explore">Explore ${I.arrowRight}</span>
        </a>`).join('')
        : `<div class="empty-note" style="grid-column:1/-1">No categories match your search.</div>`;
    }
    searchEl.addEventListener('input', draw);
    draw();
  }

  /* ---------- AI match ---------- */
  const MATCH_INTERESTS = [
    { label: 'Technology', kw: 'technology' },
    { label: 'Business', kw: 'business' },
    { label: 'Healthcare', kw: 'health' },
    { label: 'Arts & Culture', kw: 'education' },
    { label: 'Agriculture', kw: 'farming' }
  ];
  const matchState = {
    interests: new Set(['Business']),
    level: 'Postgraduate',
    location: 'Pan-African',
    skills: ['Data Analysis', 'Project Management']
  };

  function matchResultCard(m) {
    const strong = m.matchPercent >= 80 && (!m.gaps || m.gaps.length === 0);
    const saved = savedIds.has(m.id);
    const analysis = strong
      ? `<div class="match-why">
           ${I.sparkle}
           <div>
             <h4>Why this is a strong match</h4>
             <p>${m.reasons.map(esc).join('. ')}.</p>
           </div>
         </div>`
      : `<div class="match-why">
           ${I.info}
           <div>
             <h4>Match Analysis</h4>
             <p>${m.reasons.length ? esc(m.reasons.join('. ')) + '. However, there are a few things to check:' : 'There are a few requirements to review before applying:'}</p>
             ${(m.gaps && m.gaps.length ? m.gaps : ['Review the full eligibility list before applying']).map(g => `<div class="match-gap">${I.x}<span>${esc(g)}</span></div>`).join('')}
           </div>
         </div>`;
    return `
      <article class="match-card">
        <div class="match-card-head">
          <img class="match-thumb" src="${cardImg(m)}" alt="" />
          <div class="match-card-title">
            <a href="#/opportunity/${m.id}"><h3>${esc(m.title)}</h3></a>
            <div class="meta">Verified partner &bull; ${esc(m.location)}</div>
            <div class="match-tag-row">
              <span class="match-tag">${esc(m.type)}</span>
              <span class="match-tag">${esc(m.benefit)}</span>
            </div>
          </div>
          <div class="match-score-col">
            <span class="match-score">${strong ? I.checkCircle : ''}<span class="pct">${m.matchPercent}%</span><span class="lbl">Match</span></span>
            <div class="match-closes">${closesText(m.deadline)}</div>
          </div>
        </div>
        ${analysis}
        <div class="match-card-foot">
          <button class="icon-btn ${saved ? 'saved' : ''}" data-save-id="${m.id}" aria-label="Save">${saved ? I.bookmarkFill : I.bookmark}</button>
          ${strong
            ? `<button class="btn btn-primary" data-apply-id="${m.id}">Apply Now</button>`
            : `<a class="btn btn-outline-teal" href="#/opportunity/${m.id}">View Details</a>`}
        </div>
      </article>`;
  }

  async function runMatchAndDraw() {
    const box = document.getElementById('match-results-box');
    const subEl = document.getElementById('match-results-sub');
    box.innerHTML = `<div class="match-empty">Analyzing your profile against verified opportunities&hellip;</div>`;
    const interestWords = [...matchState.interests].map(l => (MATCH_INTERESTS.find(m => m.label === l) || {}).kw || l).join(' ');
    try {
      const { matches } = await api('/api/match', {
        method: 'POST',
        body: {
          interest: `${interestWords} ${matchState.skills.join(' ')}`,
          level: matchState.level,
          location: matchState.location,
          goal: matchState.skills.join(' ')
        }
      });
      const top = matches.slice(0, 4);
      subEl.textContent = `Found ${top.length} highly relevant opportunit${top.length === 1 ? 'y' : 'ies'}.`;
      box.innerHTML = top.length ? top.map(matchResultCard).join('') : `<div class="match-empty">No matches found — try widening your interests.</div>`;
      bindBookmarks(box);
      box.querySelectorAll('[data-apply-id]').forEach(btn => btn.addEventListener('click', async () => {
        try {
          const { link } = await api(`/api/opportunities/${btn.dataset.applyId}/apply-click`, { method: 'POST' });
          window.open(link, '_blank');
        } catch (err) { toast(err.message); }
      }));
    } catch (err) {
      box.innerHTML = `<div class="match-empty">${esc(err.message)}</div>`;
    }
  }

  function pageMatch() {
    app.innerHTML = shell('match', `
      <section class="match-head">
        <div class="container">
          <span class="gemini-pill">${I.pin} Powered by Gemini</span>
          <h1>Find opportunities made for you.</h1>
          <p>Tell us what you're looking for and we'll help narrow the search. Our AI matches your unique profile with the best scholarships, grants, and roles.</p>
        </div>
      </section>
      <section class="container match-layout">
        <aside class="match-sidebar">
          <label class="field-label">Area of Interest</label>
          <div class="interest-chips" id="interest-chips">
            ${MATCH_INTERESTS.map(m => `<button class="chip ${matchState.interests.has(m.label) ? 'active' : ''}" data-interest="${m.label}">${m.label}</button>`).join('')}
          </div>
          <label class="field-label">Education Level</label>
          <select class="field-select" id="match-level">
            ${['Secondary', 'Undergraduate', 'Postgraduate', 'Professional', 'Entrepreneur'].map(l => `<option ${l === matchState.level ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
          <label class="field-label">Location Preference</label>
          <div class="field-wrap">${I.pin}<input class="field-input" id="match-location" type="text" value="${esc(matchState.location)}" /></div>
          <label class="field-label">Skills</label>
          <div class="field-wrap">${I.search}<input class="field-input" id="match-skill-input" type="text" placeholder="Add a skill..." /></div>
          <div class="skill-tags" id="skill-tags"></div>
          <button class="btn btn-primary btn-block" id="find-matches">${I.sparkle} Find My Matches</button>
        </aside>
        <div class="match-results">
          <div class="match-results-head">
            <div>
              <h2>Top Matches</h2>
              <div class="match-results-sub" id="match-results-sub">Set your preferences and find your matches.</div>
            </div>
            <span class="sort-label">Sort by: <b>Match Score</b> ${I.chevDown}</span>
          </div>
          <div id="match-results-box"></div>
        </div>
      </section>`);
    bindChrome();

    function drawSkills() {
      document.getElementById('skill-tags').innerHTML = matchState.skills.map((s, i) =>
        `<span class="skill-tag">${esc(s)}<button data-skill-rm="${i}" aria-label="Remove">${I.x}</button></span>`).join('');
      document.querySelectorAll('[data-skill-rm]').forEach(b => b.addEventListener('click', () => {
        matchState.skills.splice(Number(b.dataset.skillRm), 1);
        drawSkills();
      }));
    }
    drawSkills();

    document.getElementById('interest-chips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-interest]');
      if (!btn) return;
      const label = btn.dataset.interest;
      matchState.interests.has(label) ? matchState.interests.delete(label) : matchState.interests.add(label);
      btn.classList.toggle('active', matchState.interests.has(label));
    });
    document.getElementById('match-skill-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.value.trim()) {
        matchState.skills.push(e.target.value.trim());
        e.target.value = '';
        drawSkills();
      }
    });
    document.getElementById('find-matches').addEventListener('click', () => {
      matchState.level = document.getElementById('match-level').value;
      matchState.location = document.getElementById('match-location').value.trim();
      runMatchAndDraw();
    });
    runMatchAndDraw();
  }

  /* ---------- dashboard ---------- */
  async function pageDashboard() {
    let stats = null;
    try { stats = await api('/api/stats'); } catch { /* fall through */ }
    const demandColors = ['#0F4C42', '#2C7A5B', '#6B8F3C', '#8A9089', '#B7BAAE'];
    const demand = (stats && stats.demand) || [];

    app.innerHTML = shell('dashboard', `
      <div class="container">
        <div class="dash-head">
          <div>
            <h1>Government Insights</h1>
            <p class="sub">Macro-level data and actionable intelligence on women's economic participation and opportunity distribution.</p>
          </div>
          <button class="btn btn-outline" id="export-btn">${I.download} Export Report</button>
        </div>
        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-card-top"><span class="stat-label">Registered Women</span><span class="stat-icon lime">${I.users}</span></div>
            <div class="stat-num">${stats ? fmtNum(stats.registeredWomen) : '—'}</div>
            <div class="stat-delta">${I.trendingUp} +12% from last month</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-top"><span class="stat-label">Active Opportunities</span><span class="stat-icon teal">${I.briefcase}</span></div>
            <div class="stat-num">${stats ? fmtNum(stats.opportunitiesListed) : '—'}</div>
            <div class="stat-delta">${I.trendingUp} +5% from last month</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-top"><span class="stat-label">Total Views</span><span class="stat-icon plain">${I.eye}</span></div>
            <div class="stat-num">${stats ? fmtNum(stats.opportunityViews) : '—'}</div>
            <div class="stat-delta">${I.trendingUp} High engagement rate</div>
          </div>
        </div>
        <div class="dash-grid">
          <div class="dash-col">
            <div class="panel">
              <div class="panel-head">
                <h2>Opportunity Demand by Category</h2>
                <a class="panel-link" href="#/opportunities">View Details</a>
              </div>
              <div class="demand-rows">
                ${demand.map((r, i) => `
                  <div class="demand-row">
                    <span class="lbl">${esc(r.category)}</span>
                    <div class="demand-track"><div class="demand-fill" style="width:${r.percent}%;background:${demandColors[i % demandColors.length]}"></div></div>
                    <span class="pct">${r.percent}%</span>
                  </div>`).join('')}
              </div>
            </div>
            <div class="panel">
              <div class="panel-head"><h2>Geographic Distribution &amp; Gaps</h2></div>
              <div class="map-wrap">
                <span class="map-pill">Rwanda Focus</span>
                <img src="/assets/map.png" alt="Opportunity concentration map of Rwanda" />
                <div class="map-key"><span>Key Growth Region</span><b>Kigali +24%</b></div>
              </div>
            </div>
          </div>
          <div class="panel policy-panel">
            <div class="policy-head">${I.chat}<h2>AI Policy Insights</h2></div>
            <p class="policy-sub">Based on current user engagement and geographic gaps, the system recommends the following strategic actions.</p>
            <div class="policy-items">
              <div class="policy-item">
                <span class="policy-dot lime">${I.pin}</span>
                <div><b>Boost Tech Training in Rural Hubs</b><p>High demand (75%) but low access outside capital. Initiate rural broadband skills program.</p></div>
              </div>
              <div class="policy-item">
                <span class="policy-dot gray">${I.leaf}</span>
                <div><b>Agri-Finance Partnerships</b><p>Cross-reference shows agriculture users struggle to find matching finance. Subsidize micro-loans.</p></div>
              </div>
              <div class="policy-item">
                <span class="policy-dot teal">${I.shieldPlus}</span>
                <div><b>Healthcare Awareness Drive</b><p>Opportunities exist but views are low (30%). Increase visibility through targeted campaigns.</p></div>
              </div>
            </div>
            <button class="btn btn-outline-teal btn-rect btn-block" id="policy-btn">Generate Full Policy Report</button>
          </div>
        </div>
      </div>`);
    bindChrome();
    document.getElementById('export-btn').addEventListener('click', () => toast('Report export is not available in this demo'));
    document.getElementById('policy-btn').addEventListener('click', () => toast('Full policy report is not available in this demo'));
  }

  /* ---------- saved / profile ---------- */
  async function pageSaved() {
    if (!requireAuth()) return;
    let list = [];
    try { list = (await api('/api/saved')).opportunities; savedIds = new Set(list.map(o => o.id)); }
    catch (err) {
      if (err.status === 401) { store.token = null; store.user = null; requireAuth(); return; }
    }
    const closingSoon = list.filter(o => { const d = daysLeft(o.deadline); return d >= 0 && d <= 30; }).length;
    app.innerHTML = shell('saved', `
      <section class="page-head">
        <div class="container">
          <h1>Saved Opportunities</h1>
          <p class="sub">Your bookmarked opportunities, all in one place.</p>
          ${list.length ? `<div class="reminder-strip">${I.clock} ${closingSoon ? `${closingSoon} saved opportunit${closingSoon === 1 ? 'y closes' : 'ies close'} within the next 30 days — don't miss the deadlines.` : 'No saved deadlines within the next 30 days.'}</div>` : ''}
        </div>
      </section>
      <section class="container">
        ${list.length
          ? `<div class="cards-grid">${list.map(oppCard).join('')}</div>`
          : `<div class="empty-note">You haven't saved anything yet. <a href="#/opportunities" style="color:var(--teal-link);font-weight:600">Browse opportunities</a> and tap the bookmark to save them here.</div>`}
      </section>`);
    bindChrome();
    bindBookmarks();
  }

  async function pageProfile() {
    if (!requireAuth()) return;
    let profile = {};
    try { profile = await api('/api/profile'); }
    catch (err) {
      if (err.status === 401) { store.token = null; store.user = null; requireAuth(); return; }
    }
    const f = (k) => esc(profile[k] || '');
    app.innerHTML = shell('profile', `
      <section class="page-head">
        <div class="container">
          <h1>Your Profile</h1>
          <p class="sub">Keep your profile up to date — it powers your AI matches and personalized recommendations.</p>
        </div>
      </section>
      <section class="container">
        <form class="form-panel" id="profile-form">
          <div class="form-grid">
            <div class="full"><label>Full Name</label><input class="field-input" name="fullName" value="${f('fullName')}" placeholder="Jane Doe" /></div>
            <div><label>Location</label><input class="field-input" name="location" value="${f('location')}" placeholder="Kigali, Rwanda" /></div>
            <div><label>Education Level</label>
              <select class="field-select" name="educationLevel">
                ${['', 'Secondary', 'Undergraduate', 'Postgraduate', 'Professional', 'Entrepreneur'].map(l =>
                  `<option value="${l}" ${l === (profile.educationLevel || '') ? 'selected' : ''}>${l || 'Select level'}</option>`).join('')}
              </select>
            </div>
            <div class="full"><label>Field / Background</label><input class="field-input" name="field" value="${f('field')}" placeholder="e.g. Computer Science" /></div>
            <div class="full"><label>Interests</label><input class="field-input" name="interests" value="${f('interests')}" placeholder="e.g. technology, business, leadership" /></div>
            <div class="full"><label>Goal</label><input class="field-input" name="goal" value="${f('goal')}" placeholder="e.g. scholarship, funding, mentorship" /></div>
          </div>
          <button class="btn btn-primary btn-rect" type="submit">Save Profile</button>
          <span class="form-saved-note" id="profile-note" hidden>Saved</span>
        </form>
      </section>`);
    bindChrome();
    document.getElementById('profile-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      try {
        await api('/api/profile', { method: 'PUT', body });
        const note = document.getElementById('profile-note');
        note.hidden = false;
        setTimeout(() => { note.hidden = true; }, 2400);
      } catch (err) { toast(err.message); }
    });
  }

  /* ---------- auth ---------- */
  function socialButtons(bordered) {
    return `
      <div class="social-row">
        <button type="button" class="social-btn ${bordered ? 'bordered' : ''}" data-social="Google">${I.google} Google</button>
        <button type="button" class="social-btn ${bordered ? 'bordered' : ''}" data-social="LinkedIn">${I.linkedin} LinkedIn</button>
      </div>`;
  }
  function bindAuthCommon() {
    document.querySelectorAll('[data-social]').forEach(b =>
      b.addEventListener('click', () => toast(`${b.dataset.social} sign-in isn't available in this demo`)));
    document.querySelectorAll('.eye-btn').forEach(b => b.addEventListener('click', () => {
      const input = b.parentElement.querySelector('input');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      b.innerHTML = show ? I.eyeOff : I.eye;
    }));
  }
  function afterAuth() {
    const dest = sessionStorage.getItem('ho_after_login') || '#/';
    sessionStorage.removeItem('ho_after_login');
    refreshSaved().then(() => { location.hash = dest; render(); });
  }
  function authError(form, msg) {
    form.querySelectorAll('.auth-error').forEach(el => el.remove());
    const el = document.createElement('div');
    el.className = 'auth-error';
    el.textContent = msg;
    form.querySelector('.btn-submit').before(el);
  }

  function pageLogin() {
    app.innerHTML = `
      <div class="auth">
        <div class="auth-visual">
          <img src="/assets/login-side.jpg" alt="" />
          <div class="auth-visual-text">
            <h2>Empower your professional journey.</h2>
            <p>Join a network of visionary women shaping the future of business and leadership across Africa.</p>
          </div>
        </div>
        <div class="auth-form-col">
          <form class="auth-form" id="login-form">
            <a href="#/"><img class="auth-logo" src="/assets/logo-box.png" alt="HerOpportunity" /></a>
            <h1 class="teal">Welcome Back</h1>
            <p class="sub">Sign in to continue to your dashboard.</p>
            <div class="auth-field">
              <div class="auth-label-row"><label class="auth-label" for="login-email">Email Address</label></div>
              <div class="auth-input-wrap">${I.mail}<input class="auth-input" id="login-email" name="email" type="email" placeholder="name@example.com" required /></div>
            </div>
            <div class="auth-field">
              <div class="auth-label-row">
                <label class="auth-label" for="login-password">Password</label>
                <a class="auth-forgot" href="#" data-forgot>Forgot Password?</a>
              </div>
              <div class="auth-input-wrap">${I.lock}<input class="auth-input" id="login-password" name="password" type="password" placeholder="••••••••" required /><button type="button" class="eye-btn">${I.eye}</button></div>
            </div>
            <button class="btn btn-primary btn-rect btn-block btn-submit" type="submit">Sign In ${I.arrowRight}</button>
            <div class="auth-divider"><span>or continue with</span></div>
            ${socialButtons(false)}
            <div class="auth-switch">Don't have an account? <a href="#/register">Sign up</a></div>
          </form>
        </div>
      </div>`;
    bindAuthCommon();
    document.querySelector('[data-forgot]').addEventListener('click', (e) => {
      e.preventDefault();
      toast('Password reset is not available in this demo');
    });
    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      try {
        const { token, user } = await api('/api/auth/login', { method: 'POST', body });
        store.token = token; store.user = user;
        afterAuth();
      } catch (err) { authError(e.target, err.message); }
    });
  }

  function pageRegister() {
    app.innerHTML = `
      <div class="auth">
        <div class="auth-visual">
          <img src="/assets/signup-side.jpg" alt="" />
          <div class="auth-visual-text">
            <h2>Join the community.</h2>
            <p>Connect with visionary African women. Discover opportunities, accelerate your career, and lead the future.</p>
          </div>
        </div>
        <div class="auth-form-col">
          <form class="auth-form" id="register-form">
            <h1>Create an account</h1>
            <p class="sub">Enter your details to get started.</p>
            <div class="auth-field">
              <div class="auth-label-row"><label class="auth-label" for="reg-name">Full Name</label></div>
              <div class="auth-input-wrap"><input class="auth-input no-icon" id="reg-name" name="name" type="text" placeholder="Jane Doe" required /></div>
            </div>
            <div class="auth-field">
              <div class="auth-label-row"><label class="auth-label" for="reg-email">Email Address</label></div>
              <div class="auth-input-wrap"><input class="auth-input no-icon" id="reg-email" name="email" type="email" placeholder="jane@example.com" required /></div>
            </div>
            <div class="auth-field">
              <div class="auth-label-row"><label class="auth-label" for="reg-password">Password</label></div>
              <div class="auth-input-wrap"><input class="auth-input no-icon" id="reg-password" name="password" type="password" placeholder="••••••••" minlength="8" required /><button type="button" class="eye-btn">${I.eye}</button></div>
              <div class="auth-hint">Must be at least 8 characters long.</div>
            </div>
            <button class="btn btn-primary btn-rect btn-block btn-submit" type="submit">Sign Up ${I.arrowRight}</button>
            <div class="auth-divider"><span class="caps">Or continue with</span></div>
            ${socialButtons(true)}
            <div class="auth-switch">Already have an account? <a href="#/login">Sign In</a></div>
          </form>
        </div>
      </div>`;
    bindAuthCommon();
    document.getElementById('register-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      try {
        const { token, user } = await api('/api/auth/register', { method: 'POST', body });
        store.token = token; store.user = user;
        afterAuth();
      } catch (err) { authError(e.target, err.message); }
    });
  }

  /* ================= router ================= */
  function render() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [route, param] = hash.split('/');
    window.scrollTo(0, 0);
    switch (route) {
      case '': return pageHome();
      case 'opportunities': return pageOpportunities();
      case 'opportunity': return pageDetail(Number(param));
      case 'categories': return pageCategories();
      case 'match': return pageMatch();
      case 'dashboard': return pageDashboard();
      case 'saved': return pageSaved();
      case 'profile': return pageProfile();
      case 'login': return pageLogin();
      case 'register': return pageRegister();
      default: return pageHome();
    }
  }

  window.addEventListener('hashchange', render);
  refreshSaved().finally(render);
})();
````

## `server/index.js`

HTTP server: REST API (auth, opportunities, saved, profile, match, stats) + static serving.

````javascript
// HerOpportunity server — zero external dependencies (Node.js built-ins only),
// so it runs on any machine with Node installed, no npm install needed.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { load, save } = require('./db');
const seed = require('./seed');

const PORT = process.env.PORT || 3000;
const SECRET = process.env.APP_SECRET || 'heropportunity-dev-secret';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const db = load();
if (!db.opportunities || db.opportunities.length === 0) {
  db.opportunities = seed;
  save();
}

/* ================= auth primitives ================= */
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(':');
  if (!salt || !hash) return false;
  const check = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(check, 'hex'));
}

const b64url = (buf) => Buffer.from(buf).toString('base64url');

function signToken(user) {
  const payload = b64url(JSON.stringify({ sub: user.id, email: user.email, exp: Date.now() + 7 * 864e5 }));
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (data.exp < Date.now()) return null;
    return data;
  } catch { return null; }
}

function getUser(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return db.users.find(u => u.id === payload.sub) || null;
}

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });

/* ================= data ================= */
const CATEGORIES = [
  { name: 'Education', tagline: 'Scholarships & learning', image: '/assets/photo2.jpg' },
  { name: 'Employment', tagline: 'Jobs & internships', image: '/assets/photo1.jpg' },
  { name: 'Business', tagline: 'Funding & mentorship', image: '/assets/photo3.jpg' },
  { name: 'Health', tagline: 'Programs & services', image: '/assets/photo4.jpg' },
  { name: 'Leadership', tagline: 'Leadership & civic programs', image: '/assets/photo3.jpg' },
  { name: 'Technology', tagline: 'Digital & STEM skills', image: '/assets/photo1.jpg' }
];

/* ================= AI matching ================= */
const GOAL_TYPES = {
  scholarship: ['Scholarship', 'Fellowship'],
  job: ['Job', 'Internship'],
  internship: ['Internship', 'Job'],
  funding: ['Funding'],
  grant: ['Funding'],
  training: ['Training', 'Scholarship'],
  mentorship: ['Mentorship', 'Fellowship'],
  service: ['Service']
};

const INTEREST_CATEGORIES = {
  education: 'Education', school: 'Education', study: 'Education', scholarship: 'Education',
  employment: 'Employment', job: 'Employment', work: 'Employment', career: 'Employment',
  business: 'Business', entrepreneurship: 'Business', entrepreneur: 'Business', funding: 'Business', trade: 'Business', farming: 'Business',
  health: 'Health', medical: 'Health', nutrition: 'Health',
  leadership: 'Leadership', civic: 'Leadership', policy: 'Leadership',
  technology: 'Technology', tech: 'Technology', stem: 'Technology', digital: 'Technology',
  coding: 'Technology', software: 'Technology', data: 'Technology', computer: 'Technology', cyber: 'Technology'
};

function runMatch({ interest = '', level = '', location = '', goal = '' }) {
  const iWords = String(interest).toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const gWords = String(goal).toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const loc = String(location).toLowerCase().trim();
  const lvl = String(level).toLowerCase().trim();

  const wantedCategories = new Set();
  for (const w of iWords) if (INTEREST_CATEGORIES[w]) wantedCategories.add(INTEREST_CATEGORIES[w]);
  const wantedTypes = new Set();
  for (const w of gWords) (GOAL_TYPES[w] || []).forEach(t => wantedTypes.add(t));

  const results = db.opportunities.map(o => {
    let score = 0;
    const reasons = [];
    const gaps = [];

    if (wantedCategories.size === 0) {
      score += 15;
    } else if (wantedCategories.has(o.category)) {
      score += 40;
      reasons.push(`Matches your interest in ${o.category.toLowerCase()}`);
    }

    if (wantedTypes.size === 0) {
      score += 10;
    } else if (wantedTypes.has(o.type)) {
      score += 25;
      reasons.push(`It is a ${o.type.toLowerCase()}, which fits your goal`);
    }

    if (loc) {
      const oLoc = o.location.toLowerCase();
      const broad = ['africa', 'online', 'remote'].some(k => oLoc.includes(k));
      const direct = loc.split(/[,\s]+/).some(part => part.length > 2 && oLoc.includes(part));
      if (direct) { score += 20; reasons.push(`Available in ${o.location}`); }
      else if (broad) { score += 12; reasons.push(`Open regionally (${o.location})`); }
    } else {
      score += 8;
    }

    if (lvl) {
      const elig = o.eligibility.join(' ').toLowerCase();
      const levelHit =
        (lvl.includes('student') && /(enrolled|student|school|secondary|program)/.test(elig)) ||
        (lvl.includes('graduate') && /(degree|graduate|bachelor|postgraduate)/.test(elig)) ||
        (lvl.includes('professional') && /(experience|professional)/.test(elig)) ||
        (lvl.includes('entrepreneur') && /(business|founder|cooperative|farmers|traders)/.test(elig));
      if (levelHit) { score += 15; reasons.push('Eligibility fits your current level'); }
      else {
        const strict = /(a degree|bachelor|\d\+? years|enrolled in)/.exec(elig);
        if (strict) gaps.push(`Check eligibility: requires "${strict[0]}"`);
      }
    }

    const days = Math.ceil((new Date(o.deadline) - new Date()) / 86400000);
    if (days >= 0 && days <= 45) reasons.push(`Deadline is close (${o.deadline})`);

    return { opportunity: o, score, reasons, gaps };
  });

  results.sort((a, b) => b.score - a.score);
  const matches = results.slice(0, 6).map(r => ({
    ...r.opportunity,
    matchPercent: Math.min(98, Math.max(35, Math.round(r.score))),
    reasons: r.reasons.length ? r.reasons : ['A widely accessible, verified opportunity'],
    gaps: r.gaps
  }));

  const alternatives = results
    .filter(r => wantedCategories.size && !wantedCategories.has(r.opportunity.category))
    .slice(0, 2)
    .map(r => ({ id: r.opportunity.id, title: r.opportunity.title, category: r.opportunity.category }));

  return { matches, alternatives };
}

/* ================= API routes ================= */
// handler(req, res, { params, query, body, user }) -> [status, jsonBody]
const routes = [
  ['POST', /^\/api\/auth\/register$/, (req, ctx) => {
    const { name, email, password } = ctx.body;
    if (!name || !email || !password) return [400, { error: 'Name, email and password are required' }];
    if (String(password).length < 6) return [400, { error: 'Password must be at least 6 characters' }];
    const normEmail = String(email).trim().toLowerCase();
    if (db.users.some(u => u.email === normEmail)) return [409, { error: 'An account with this email already exists' }];
    const user = {
      id: db.users.reduce((m, u) => Math.max(m, u.id), 0) + 1,
      name: String(name).trim(),
      email: normEmail,
      passwordHash: hashPassword(String(password)),
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
    db.profiles[user.id] = { fullName: user.name, location: '', educationLevel: '', field: '', interests: '', goal: '' };
    save();
    return [200, { token: signToken(user), user: publicUser(user) }];
  }],

  ['POST', /^\/api\/auth\/login$/, (req, ctx) => {
    const { email, password } = ctx.body;
    const user = db.users.find(u => u.email === String(email || '').trim().toLowerCase());
    if (!user || !verifyPassword(String(password || ''), user.passwordHash)) {
      return [401, { error: 'Invalid email or password' }];
    }
    return [200, { token: signToken(user), user: publicUser(user) }];
  }],

  ['GET', /^\/api\/auth\/me$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    return [200, { user: publicUser(ctx.user) }];
  }],

  ['GET', /^\/api\/categories$/, () => [200, CATEGORIES.map(c => ({
    ...c,
    count: db.opportunities.filter(o => o.category === c.name).length
  }))]],

  ['GET', /^\/api\/opportunities$/, (req, ctx) => {
    const search = ctx.query.get('search') || '';
    const category = ctx.query.get('category') || '';
    let list = db.opportunities;
    if (category && category !== 'All') list = list.filter(o => o.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(o =>
        [o.title, o.category, o.type, o.location, o.benefit, o.description].join(' ').toLowerCase().includes(q)
      );
    }
    return [200, { total: list.length, opportunities: list }];
  }],

  ['GET', /^\/api\/opportunities\/(\d+)$/, (req, ctx) => {
    const opp = db.opportunities.find(o => o.id === Number(ctx.params[0]));
    if (!opp) return [404, { error: 'Opportunity not found' }];
    opp.views = (opp.views || 0) + 1;
    save();
    return [200, opp];
  }],

  ['POST', /^\/api\/opportunities\/(\d+)\/apply-click$/, (req, ctx) => {
    const opp = db.opportunities.find(o => o.id === Number(ctx.params[0]));
    if (!opp) return [404, { error: 'Opportunity not found' }];
    db.metrics.applyClicks = (db.metrics.applyClicks || 0) + 1;
    save();
    return [200, { link: opp.link }];
  }],

  ['GET', /^\/api\/saved$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    const ids = db.saved[ctx.user.id] || [];
    const list = ids.map(id => db.opportunities.find(o => o.id === id)).filter(Boolean);
    return [200, { total: list.length, opportunities: list }];
  }],

  ['POST', /^\/api\/saved\/(\d+)$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    const id = Number(ctx.params[0]);
    if (!db.opportunities.some(o => o.id === id)) return [404, { error: 'Opportunity not found' }];
    const ids = db.saved[ctx.user.id] || (db.saved[ctx.user.id] = []);
    if (!ids.includes(id)) ids.unshift(id);
    save();
    return [200, { saved: ids }];
  }],

  ['DELETE', /^\/api\/saved\/(\d+)$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    const id = Number(ctx.params[0]);
    db.saved[ctx.user.id] = (db.saved[ctx.user.id] || []).filter(x => x !== id);
    save();
    return [200, { saved: db.saved[ctx.user.id] }];
  }],

  ['GET', /^\/api\/profile$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    return [200, db.profiles[ctx.user.id] || {}];
  }],

  ['PUT', /^\/api\/profile$/, (req, ctx) => {
    if (!ctx.user) return [401, { error: 'Sign in required' }];
    const b = ctx.body;
    db.profiles[ctx.user.id] = {
      fullName: String(b.fullName || '').slice(0, 120),
      location: String(b.location || '').slice(0, 120),
      educationLevel: String(b.educationLevel || '').slice(0, 120),
      field: String(b.field || '').slice(0, 120),
      interests: String(b.interests || '').slice(0, 240),
      goal: String(b.goal || '').slice(0, 240)
    };
    save();
    return [200, db.profiles[ctx.user.id]];
  }],

  ['POST', /^\/api\/match$/, (req, ctx) => [200, runMatch(ctx.body)]],

  ['GET', /^\/api\/stats$/, () => {
    const totalViews = db.opportunities.reduce((s, o) => s + (o.views || 0), 0);
    // Demand chart mirrors the design's five headline categories;
    // Technology demand is counted under Education (digital skills programs).
    const DEMAND_CATEGORIES = ['Education', 'Employment', 'Business', 'Health', 'Leadership'];
    const byCategory = {};
    for (const c of DEMAND_CATEGORIES) byCategory[c] = 0;
    for (const o of db.opportunities) {
      const bucket = o.category === 'Technology' ? 'Education' : o.category;
      byCategory[bucket] += (o.views || 0);
    }
    const maxViews = Math.max(1, ...Object.values(byCategory));
    const demand = Object.entries(byCategory).map(([category, views]) => ({
      category,
      percent: Math.round((views / maxViews) * 100)
    }));
    return [200, {
      registeredWomen: 18420 + db.users.length,
      opportunitiesListed: 462 + db.opportunities.length,
      opportunityViews: 72310 + totalViews,
      applicationsRedirected: 12840 + (db.metrics.applyClicks || 0),
      demand,
      insights: [
        'High demand for business funding',
        'Opportunity density varies by region',
        'Digital training demand is rising'
      ]
    }];
  }]
];

/* ================= static files ================= */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function serveStatic(req, res, pathname) {
  let filePath = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (!filePath.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end(); }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(PUBLIC_DIR, 'index.html'); // SPA fallback
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': ['.jpg', '.jpeg', '.png'].includes(ext) ? 'public, max-age=86400' : 'no-cache'
  });
  fs.createReadStream(filePath).pipe(res);
}

/* ================= server ================= */
function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(payload);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (!pathname.startsWith('/api/')) return serveStatic(req, res, pathname);

  let raw = '';
  req.on('data', (chunk) => {
    raw += chunk;
    if (raw.length > 1e6) req.destroy(); // guard against oversized bodies
  });
  req.on('end', () => {
    let body = {};
    if (raw) { try { body = JSON.parse(raw); } catch { return sendJson(res, 400, { error: 'Invalid JSON' }); } }

    for (const [method, pattern, handler] of routes) {
      if (req.method !== method) continue;
      const m = pattern.exec(pathname);
      if (!m) continue;
      try {
        const ctx = { params: m.slice(1), query: url.searchParams, body, user: getUser(req) };
        const [status, json] = handler(req, ctx);
        return sendJson(res, status, json);
      } catch (err) {
        console.error(err);
        return sendJson(res, 500, { error: 'Internal server error' });
      }
    }
    sendJson(res, 404, { error: 'Not found' });
  });
});

server.listen(PORT, () => console.log(`HerOpportunity running at http://localhost:${PORT}`));
````

## `server/db.js`

JSON-file persistence layer with debounced writes.

````javascript
// Tiny JSON-file persistence layer. Keeps the app dependency-light and portable.
const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

let data = null;

function load() {
  if (data) return data;
  if (fs.existsSync(DB_FILE)) {
    data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } else {
    data = {
      users: [],            // { id, name, email, passwordHash, createdAt }
      profiles: {},         // userId -> { fullName, location, educationLevel, field, interests, goal }
      saved: {},            // userId -> [opportunityId]
      opportunities: [],    // seeded on first boot
      metrics: { applyClicks: 0 }
    };
    save();
  }
  return data;
}

let saveTimer = null;
function save() {
  // Debounced write so bursts of updates hit the disk once.
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    saveTimer = null;
  }, 50);
}

module.exports = { load, save };
````

## `server/seed.js`

24 seeded verified opportunities across 6 categories.

````javascript
// Seed catalogue of verified opportunities. Images map to the photography
// used in the original design (per category).
const IMG = {
  Education: '/assets/photo2.jpg',
  Employment: '/assets/photo1.jpg',
  Business: '/assets/photo3.jpg',
  Health: '/assets/photo4.jpg',
  Leadership: '/assets/photo3.jpg',
  Technology: '/assets/photo1.jpg'
};

const O = (o, i) => ({
  id: i + 1,
  verified: true,
  views: 180 + ((i * 137) % 900),
  image: IMG[o.category],
  ...o
});

module.exports = [
  {
    title: 'Women in STEM Fellowship',
    category: 'Education',
    type: 'Fellowship',
    location: 'East Africa',
    benefit: 'Fully funded',
    deadline: '2026-09-30',
    description: 'A fellowship supporting women pursuing technology, engineering, science and mathematics. Review eligibility and apply through the official provider.',
    eligibility: ['Women enrolled in an eligible STEM program', 'Resident of an eligible country', 'Able to complete the program'],
    requirements: 'CV • academic record • short statement • proof of enrollment',
    link: 'https://example.org/apply/women-in-stem-fellowship'
  },
  {
    title: 'Women Entrepreneurship Program',
    category: 'Business',
    type: 'Mentorship',
    location: 'Africa-wide',
    benefit: 'Mentorship • funding',
    deadline: '2026-10-15',
    description: 'A six-month program pairing women founders with experienced mentors, plus access to seed funding for the strongest business plans.',
    eligibility: ['Women running or launching a business', 'Business registered or registrable in an African country', 'Commitment of 5 hours per week'],
    requirements: 'Business summary • pitch deck • ID document',
    link: 'https://example.org/apply/women-entrepreneurship-program'
  },
  {
    title: 'Women Entrepreneurship Grant',
    category: 'Business',
    type: 'Funding',
    location: 'West Africa',
    benefit: 'Up to $10,000 grant',
    deadline: '2026-10-12',
    description: 'Non-dilutive grants for early-stage women-led businesses with clear community impact and a path to sustainability.',
    eligibility: ['Women-owned business (51%+ ownership)', 'Operating for at least 6 months', 'Clear plan for use of funds'],
    requirements: 'Business registration • budget plan • two references',
    link: 'https://example.org/apply/women-entrepreneurship-grant'
  },
  {
    title: 'Digital Skills Internship',
    category: 'Employment',
    type: 'Internship',
    location: 'Kigali, Rwanda',
    benefit: 'Paid • 6 months',
    deadline: '2026-11-04',
    description: 'A paid internship placing young women in digital roles across partner companies: data entry, junior development, digital marketing and IT support.',
    eligibility: ['Women aged 18-30', 'Basic computer literacy', 'Available full-time for 6 months'],
    requirements: 'CV • motivation letter • national ID',
    link: 'https://example.org/apply/digital-skills-internship'
  },
  {
    title: 'Undergraduate Scholarship for Girls',
    category: 'Education',
    type: 'Scholarship',
    location: 'Nigeria',
    benefit: 'Tuition + stipend',
    deadline: '2026-09-20',
    description: 'Full tuition scholarship with a living stipend for high-performing girls from low-income households entering university.',
    eligibility: ['Female secondary school graduate', 'Admission to an accredited university', 'Demonstrated financial need'],
    requirements: 'Transcripts • admission letter • recommendation letter',
    link: 'https://example.org/apply/undergraduate-scholarship-girls'
  },
  {
    title: 'Community Health Worker Training',
    category: 'Health',
    type: 'Training',
    location: 'Kenya',
    benefit: 'Free training + certification',
    deadline: '2026-10-01',
    description: 'Certified training program preparing women to serve as community health workers, with job placement support after graduation.',
    eligibility: ['Women aged 20+', 'Resident in a participating county', 'Completed secondary education'],
    requirements: 'ID • education certificate • community reference',
    link: 'https://example.org/apply/community-health-training'
  },
  {
    title: 'Maternal Health Support Program',
    category: 'Health',
    type: 'Service',
    location: 'Tanzania',
    benefit: 'Free services',
    deadline: '2026-12-31',
    description: 'Free antenatal care, nutrition support and health education for expectant mothers in rural districts.',
    eligibility: ['Expectant or new mothers', 'Resident in a covered district'],
    requirements: 'Clinic registration card',
    link: 'https://example.org/apply/maternal-health-support'
  },
  {
    title: 'Women in Tech Bootcamp',
    category: 'Technology',
    type: 'Training',
    location: 'Kampala, Uganda',
    benefit: 'Free • laptops provided',
    deadline: '2026-09-25',
    description: 'A 12-week coding bootcamp covering web development fundamentals, with laptops provided and job-readiness coaching.',
    eligibility: ['Women aged 18-35', 'No prior coding experience required', 'Able to attend in person'],
    requirements: 'ID • short application form',
    link: 'https://example.org/apply/women-in-tech-bootcamp'
  },
  {
    title: 'Junior Software Developer Roles',
    category: 'Employment',
    type: 'Job',
    location: 'Remote / Africa',
    benefit: 'Full-time salary',
    deadline: '2026-10-30',
    description: 'Partner companies hiring women for junior developer positions. Remote-friendly with structured mentorship in the first year.',
    eligibility: ['Women with basic programming skills', 'Portfolio or bootcamp certificate', 'Reliable internet access'],
    requirements: 'CV • portfolio link • references',
    link: 'https://example.org/apply/junior-developer-roles'
  },
  {
    title: 'Women in Leadership Academy',
    category: 'Leadership',
    type: 'Fellowship',
    location: 'Accra, Ghana',
    benefit: 'Fully funded residency',
    deadline: '2026-11-15',
    description: 'An intensive leadership residency for women in public service, civil society and business, with an alumni network across 20 countries.',
    eligibility: ['Women with 3+ years professional experience', 'Demonstrated community leadership', 'Working proficiency in English'],
    requirements: 'CV • essay • two recommendations',
    link: 'https://example.org/apply/women-leadership-academy'
  },
  {
    title: 'Civic Participation Micro-grants',
    category: 'Leadership',
    type: 'Funding',
    location: 'East Africa',
    benefit: 'Grants up to $2,500',
    deadline: '2026-09-28',
    description: 'Micro-grants for women-led community initiatives: civic education, local advocacy and grassroots organizing.',
    eligibility: ['Women-led community group', 'Project benefiting women or girls', 'Simple budget plan'],
    requirements: 'Project summary • budget • group profile',
    link: 'https://example.org/apply/civic-micro-grants'
  },
  {
    title: 'Agribusiness Value-Chain Fund',
    category: 'Business',
    type: 'Funding',
    location: 'Rwanda',
    benefit: 'Matching grants',
    deadline: '2026-11-20',
    description: 'Matching grants and technical assistance for women agripreneurs working in processing, storage and distribution.',
    eligibility: ['Women in agribusiness', 'Registered cooperative or SME', 'Co-investment capacity of 20%'],
    requirements: 'Business registration • production records',
    link: 'https://example.org/apply/agribusiness-fund'
  },
  {
    title: 'Postgraduate Research Grants for Women',
    category: 'Education',
    type: 'Funding',
    location: 'Africa-wide',
    benefit: 'Research grant + travel',
    deadline: '2026-12-01',
    description: 'Research grants for women pursuing masters and doctoral research in health, agriculture, climate and technology.',
    eligibility: ['Women enrolled in a postgraduate program', 'Research based at an African institution', 'Supervisor endorsement'],
    requirements: 'Research proposal • enrollment proof • supervisor letter',
    link: 'https://example.org/apply/postgraduate-research-grants'
  },
  {
    title: 'Digital Marketing Certification',
    category: 'Technology',
    type: 'Training',
    location: 'Online',
    benefit: 'Free certification',
    deadline: '2026-10-10',
    description: 'Self-paced online certification in digital marketing with live weekly mentorship sessions for women learners.',
    eligibility: ['Women aged 18+', 'Access to a smartphone or computer'],
    requirements: 'Email address • registration form',
    link: 'https://example.org/apply/digital-marketing-cert'
  },
  {
    title: 'Teaching Assistant Placements',
    category: 'Employment',
    type: 'Job',
    location: 'Lagos, Nigeria',
    benefit: 'Stipend + training',
    deadline: '2026-09-22',
    description: 'Placement program for women graduates as teaching assistants in partner schools, with a pathway to full teaching roles.',
    eligibility: ['Women with a bachelor degree', 'Interest in education careers'],
    requirements: 'Degree certificate • CV',
    link: 'https://example.org/apply/teaching-assistant-placements'
  },
  {
    title: 'Mental Health Support Circles',
    category: 'Health',
    type: 'Service',
    location: 'Nairobi, Kenya',
    benefit: 'Free • weekly sessions',
    deadline: '2026-12-15',
    description: 'Facilitated peer-support circles for women, led by trained counsellors, with referral pathways to professional care.',
    eligibility: ['Women aged 16+', 'Resident in Nairobi county'],
    requirements: 'Simple sign-up form',
    link: 'https://example.org/apply/mental-health-circles'
  },
  {
    title: 'She Codes Data Science Track',
    category: 'Technology',
    type: 'Scholarship',
    location: 'Online / Africa',
    benefit: 'Full scholarship',
    deadline: '2026-11-08',
    description: 'Scholarship covering a 9-month data science program: Python, statistics, machine learning and a capstone project.',
    eligibility: ['Women aged 18+', 'Completed secondary mathematics', 'Reliable internet access'],
    requirements: 'Application form • short aptitude test',
    link: 'https://example.org/apply/she-codes-data-science'
  },
  {
    title: 'Market Women Savings & Credit Scheme',
    category: 'Business',
    type: 'Service',
    location: 'Ghana',
    benefit: 'Low-interest credit',
    deadline: '2026-12-31',
    description: 'Structured savings groups and low-interest credit for market women, with financial literacy training included.',
    eligibility: ['Women traders in participating markets', 'Member of a registered savings group'],
    requirements: 'Market ID • group membership card',
    link: 'https://example.org/apply/market-women-credit'
  },
  {
    title: 'Girls Secondary School Bursary',
    category: 'Education',
    type: 'Scholarship',
    location: 'Malawi',
    benefit: 'Fees + supplies',
    deadline: '2026-10-05',
    description: 'Bursaries covering school fees, uniforms and supplies to keep girls from low-income families in secondary school.',
    eligibility: ['Girls enrolled in secondary school', 'Demonstrated financial need', 'Guardian consent'],
    requirements: 'School enrollment letter • guardian ID',
    link: 'https://example.org/apply/girls-secondary-bursary'
  },
  {
    title: 'Public Policy Fellowship for Women',
    category: 'Leadership',
    type: 'Fellowship',
    location: 'Addis Ababa, Ethiopia',
    benefit: 'Stipend + placement',
    deadline: '2026-11-30',
    description: 'A one-year placement inside government ministries and policy think-tanks for emerging women policy leaders.',
    eligibility: ['Women with a degree in a relevant field', 'Under 35 years old', 'Interest in public service'],
    requirements: 'CV • policy writing sample • references',
    link: 'https://example.org/apply/public-policy-fellowship'
  },
  {
    title: 'Nutrition & Food Security Outreach',
    category: 'Health',
    type: 'Service',
    location: 'Rural Uganda',
    benefit: 'Free support',
    deadline: '2026-12-31',
    description: 'Community outreach providing nutrition education, supplements and kitchen-garden starter kits for mothers.',
    eligibility: ['Mothers of children under 5', 'Resident in a covered sub-county'],
    requirements: 'Village health team referral',
    link: 'https://example.org/apply/nutrition-outreach'
  },
  {
    title: 'Remote Customer Success Roles',
    category: 'Employment',
    type: 'Job',
    location: 'Remote',
    benefit: 'Full-time salary',
    deadline: '2026-10-18',
    description: 'Remote customer success and support roles with global companies actively hiring women across Africa.',
    eligibility: ['Women with strong written English', 'Reliable internet access', 'Prior customer-facing experience a plus'],
    requirements: 'CV • short video introduction',
    link: 'https://example.org/apply/remote-customer-success'
  },
  {
    title: 'Cybersecurity Starter Scholarship',
    category: 'Technology',
    type: 'Scholarship',
    location: 'Online',
    benefit: 'Full scholarship + exam voucher',
    deadline: '2026-11-25',
    description: 'Covers foundational cybersecurity training and one certification exam voucher for women entering the security field.',
    eligibility: ['Women aged 18+', 'Basic IT knowledge', 'Commitment of 8 hours per week'],
    requirements: 'Application form • motivation statement',
    link: 'https://example.org/apply/cybersecurity-scholarship'
  },
  {
    title: 'Women Farmers Climate Resilience Fund',
    category: 'Business',
    type: 'Funding',
    location: 'Sahel region',
    benefit: 'Grants + equipment',
    deadline: '2026-12-10',
    description: 'Grants and drought-resistant equipment packages for women smallholder farmers adapting to climate change.',
    eligibility: ['Women smallholder farmers', 'Member of a farmer association', 'Farm in an eligible district'],
    requirements: 'Association letter • land access proof',
    link: 'https://example.org/apply/climate-resilience-fund'
  }
].map(O);
````

## `crop-design-photos.ps1`

Utility that cropped the photography out of the design PNG mockups into public/assets/.

````powershell
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$src = 'C:\Users\HP\Downloads\Heropportunity'
$out = Join-Path $PSScriptRoot 'public\assets'
New-Item -ItemType Directory -Force -Path $out | Out-Null

function Crop($file, $x, $y, $w, $h, $name) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $file))
  $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $dest = Join-Path $out $name
  if ($name -like '*.png') {
    $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
  } else {
    $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $p = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]90)
    $bmp.Save($dest, $enc, $p)
  }
  $bmp.Dispose(); $img.Dispose()
  Write-Host "$name  ${w}x${h}"
}

# Landing hero photo card
Crop 'Landing Page (1).png' 660 166 525 660 'hero.jpg'
# Nav logo mark
Crop 'Landing Page (1).png' 49 20 38 40 'logo.png'
# Opportunity card photos (start below the baked-in Verified badge)
Crop 'Opportunities.png' 95 478 336 136 'opp1.jpg'
Crop 'Opportunities.png' 471 478 336 136 'opp2.jpg'
Crop 'Opportunities.png' 848 478 336 136 'opp3.jpg'
# Opportunity detail lab photo
Crop 'View opportunity.png' 90 465 1128 458 'detail1.jpg'
# Auth side panels (without baked overlay text)
Crop 'login (1).png' 0 0 640 770 'login-side.jpg'
Crop 'signup.png' 0 0 640 1120 'signup-side.jpg'
# Auth logo box
Crop 'login (1).png' 719 185 66 64 'logo-box.png'
# AI match result thumbnails
Crop 'AI matching.png' 497 497 63 63 'match1.jpg'
Crop 'AI matching.png' 497 904 63 63 'match2.jpg'
# Insights map
Crop 'AI Result.png' 132 1002 650 310 'map.png'
````

## `extract-photos.js`

Legacy utility from the earlier SVG design set (kept for reference).

````javascript
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = 'C:/Users/HP/Downloads/HerOpportunity_SVG_UI_With_Pictures';
const OUT = path.join(__dirname, 'public', 'assets');
fs.mkdirSync(OUT, { recursive: true });

const seen = new Map();
let n = 0;
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.svg'))) {
  const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
  const re = /data:image\/(jpeg|jpg|png);base64,([A-Za-z0-9+/=]+)/g;
  let m;
  while ((m = re.exec(svg))) {
    const buf = Buffer.from(m[2], 'base64');
    const hash = crypto.createHash('md5').update(buf).digest('hex');
    if (seen.has(hash)) continue;
    n++;
    const ext = m[1] === 'png' ? 'png' : 'jpg';
    const name = `photo${n}.${ext}`;
    seen.set(hash, name);
    fs.writeFileSync(path.join(OUT, name), buf);
    console.log(`${name}  ${(buf.length / 1024).toFixed(0)}KB  (first seen in ${f})`);
  }
}
console.log('done, unique images:', n);
````
