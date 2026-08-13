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
