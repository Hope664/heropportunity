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
