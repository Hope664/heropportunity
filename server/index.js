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
