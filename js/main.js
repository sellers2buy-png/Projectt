/* ============================================================
   FindMe – shared logic (used by every page)
   ============================================================ */

/* ---------- Auth (demo only: data lives in this browser's localStorage) ---------- */
const Auth = {
  USERS_KEY: 'findme_users',
  SESSION_KEY: 'findme_session',

  users() {
    try { return JSON.parse(localStorage.getItem(this.USERS_KEY)) || []; } catch { return []; }
  },
  current() {
    try { return JSON.parse(localStorage.getItem(this.SESSION_KEY)); } catch { return null; }
  },
  register({ name, email, phone, password }) {
    const users = this.users();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'An account with this email already exists. Try logging in.' };
    }
    users.push({ name, email, phone, password, joined: new Date().toISOString() });
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    this.startSession({ name, email, phone });
    return { ok: true };
  },
  login(email, password) {
    const user = this.users().find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { ok: false, message: 'No account found with this email. Please sign up first.' };
    if (user.password !== password) return { ok: false, message: 'Incorrect password. Please try again.' };
    this.startSession({ name: user.name, email: user.email, phone: user.phone });
    return { ok: true };
  },
  startSession(user) { localStorage.setItem(this.SESSION_KEY, JSON.stringify(user)); },
  logout() { localStorage.removeItem(this.SESSION_KEY); }
};

/* ---------- Favorites (per logged-in user) ---------- */
const Favs = {
  key() { const u = Auth.current(); return u ? 'findme_favs_' + u.email.toLowerCase() : null; },
  all() {
    const k = this.key(); if (!k) return [];
    try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; }
  },
  has(id) { return this.all().includes(id); },
  toggle(id) {
    const k = this.key(); if (!k) return null;
    const list = this.all();
    const next = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
    localStorage.setItem(k, JSON.stringify(next));
    return next.includes(id);
  }
};

/* ---------- Helpers ---------- */
function formatPrice(p) {
  if (p.type === 'rent') {
    return `NPR ${p.price.toLocaleString('en-IN')} <small>/ month</small>`;
  }
  if (p.price >= 10000000) return `NPR ${+(p.price / 10000000).toFixed(2)} Cr`;
  if (p.price >= 100000) return `NPR ${+(p.price / 100000).toFixed(1)} Lakh`;
  return `NPR ${p.price.toLocaleString('en-IN')}`;
}

// Nice-looking stand-in shown if a photo file is missing
function placeholderSVG(category) {
  const icon = category === 'room' ? '🛏️' : category === 'apartment' ? '🏢' : '🏡';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#0b2550'/><stop offset='1' stop-color='#ff6a00'/></linearGradient></defs>
    <rect width='800' height='600' fill='url(#g)'/>
    <text x='400' y='320' font-size='120' text-anchor='middle'>${icon}</text>
    <text x='400' y='400' font-size='26' fill='white' text-anchor='middle' font-family='sans-serif' opacity='.85'>Add photo in /images</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg).replace(/'/g, '%27');
}
// Called by <img onerror> when a photo file is missing
function useFallback(img) {
  img.onerror = null;
  img.src = placeholderSVG(img.dataset.cat);
}
function imgTag(p, cls = '') {
  return `<img class="${cls}" src="images/${p.image}" alt="${p.title}" data-cat="${p.category}" loading="lazy" onerror="useFallback(this)">`;
}

function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

function propertyCard(p) {
  const saved = Favs.has(p.id);
  const unit = p.category === 'room' ? 'Room' : `${p.beds} Bed`;
  return `
  <article class="card">
    <a href="property.html?id=${p.id}" class="card-img" aria-label="${p.title}">
      ${imgTag(p)}
      <span class="badge ${p.type}">${p.type === 'sale' ? 'For Sale' : 'For Rent'}</span>
    </a>
    <button class="fav ${saved ? 'on' : ''}" data-fav="${p.id}" aria-label="Save property" title="Save">${saved ? '♥' : '♡'}</button>
    <div class="card-body">
      <div class="price">${formatPrice(p)}</div>
      <h3><a href="property.html?id=${p.id}">${p.title}</a></h3>
      <div class="loc">📍 ${p.location}, ${p.city}</div>
      <div class="meta">
        <span>🛏 ${unit}</span>
        <span>🛁 ${p.baths} Bath</span>
        <span>📐 ${p.area.toLocaleString()} ${p.areaUnit}</span>
      </div>
    </div>
  </article>`;
}

// Heart buttons: works for any card on the page (event delegation)
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-fav]');
  if (!btn) return;
  e.preventDefault();
  if (!Auth.current()) {
    toast('Please log in to save properties');
    setTimeout(() => (location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)), 900);
    return;
  }
  const on = Favs.toggle(Number(btn.dataset.fav));
  btn.classList.toggle('on', on);
  btn.textContent = on ? '♥' : '♡';
  toast(on ? 'Saved to your favorites' : 'Removed from favorites');
  if (document.body.dataset.page === 'saved') renderSaved();
});

/* ---------- Navbar & footer ---------- */
function renderNav() {
  const mount = document.getElementById('site-nav');
  if (!mount) return;
  const page = document.body.dataset.page;
  const user = Auth.current();
  const initials = user ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : '';
  const link = (href, label, key) => `<a class="link ${page === key ? 'active' : ''}" href="${href}">${label}</a>`;

  const links = `
    ${link('index.html', 'Home', 'home')}
    ${link('listings.html?type=sale', 'Buy', 'buy')}
    ${link('listings.html?type=rent', 'Rent', 'rent')}
    ${user ? link('saved.html', 'Saved', 'saved') : ''}
    ${link('index.html#how', 'How it works', 'how')}`;

  const actions = user
    ? `<div class="user-chip"><span class="avatar">${initials}</span><span>${user.name.split(' ')[0]}</span></div>
       <button class="btn btn-outline btn-sm" id="logout-btn">Log out</button>`
    : `<a class="btn btn-outline btn-sm" href="login.html">Log in</a>
       <a class="btn btn-primary btn-sm" href="register.html">Sign up</a>`;

  mount.innerHTML = `
  <nav class="nav">
    <div class="container nav-inner">
      <a class="brand" href="index.html" aria-label="FindMe home"><img src="images/logo.png" alt="FindMe – Rent or Buy Your Perfect Home"></a>
      <div class="nav-links">${links}</div>
      <div class="nav-actions">${actions}</div>
      <button class="hamburger" id="hamburger" aria-label="Open menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="#0b2550" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu">
      ${links}
      ${user
        ? `<div class="user-chip"><span class="avatar">${initials}</span><span>${user.name}</span></div>
           <button class="btn btn-navy btn-sm" id="logout-btn-m">Log out</button>`
        : `<a class="btn btn-outline btn-sm" href="login.html">Log in</a>
           <a class="btn btn-primary btn-sm" href="register.html">Sign up</a>`}
    </div>
  </nav>`;

  document.getElementById('hamburger').addEventListener('click', () =>
    document.getElementById('mobile-menu').classList.toggle('open'));
  ['logout-btn', 'logout-btn-m'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => { Auth.logout(); location.href = 'index.html'; });
  });
}

function renderFooter() {
  const mount = document.getElementById('site-footer');
  if (!mount) return;
  mount.innerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="logo-box"><img src="images/logo.png" alt="FindMe"></div>
          <p>Nepal's simple way to rent or buy your perfect home — houses, apartments and rooms in one place.</p>
        </div>
        <div><h4>Explore</h4><ul>
          <li><a href="listings.html?type=sale">Buy a property</a></li>
          <li><a href="listings.html?type=rent">Rent a place</a></li>
          <li><a href="listings.html?category=room">Rooms</a></li>
        </ul></div>
        <div><h4>Account</h4><ul>
          <li><a href="login.html">Log in</a></li>
          <li><a href="register.html">Create account</a></li>
          <li><a href="saved.html">Saved homes</a></li>
        </ul></div>
        <div><h4>Contact</h4><ul>
          <li>📍 Kathmandu, Nepal</li>
          <li>✉️ hello@findme.com.np</li>
          <li>📞 +977 1-0000000</li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} FindMe. All rights reserved.</span>
        <span>Sample listings for demonstration only.</span>
      </div>
    </div>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => { renderNav(); renderFooter(); });
