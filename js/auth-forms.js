/* ============================================================
   FindMe – login & register form logic
   (Demo auth: accounts are stored in this browser's localStorage.
    Replace the Auth calls with fetch() to your backend later.)
   ============================================================ */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNepaliMobile(value) {
  const digits = value.replace(/[\s-]/g, '').replace(/^\+977/, '');
  return /^9\d{9}$/.test(digits);
}

// Only allow redirecting to our own pages (prevents open-redirect tricks)
function safeNext() {
  const next = new URLSearchParams(location.search).get('next');
  return next && /^[\w-]+\.html(\?[\w=&%.-]*)?$/.test(next) ? next : 'index.html';
}

function setError(id, msg) {
  const input = document.getElementById(id);
  const err = document.getElementById('err-' + id);
  if (input) input.classList.toggle('invalid', !!msg);
  if (err) err.textContent = msg || '';
  return !msg;
}

function showAlert(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('show');
}
function hideAlert(id) { document.getElementById(id).classList.remove('show'); }

function wirePasswordToggle() {
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? 'Hide' : 'Show';
    });
  });
}

// Clear a field's error as soon as the user starts typing again
function clearOnInput(ids) {
  ids.forEach(id => document.getElementById(id).addEventListener('input', () => setError(id, '')));
}

/* ---------------- LOGIN ---------------- */
function initLogin() {
  if (Auth.current()) { location.replace(safeNext()); return; }
  wirePasswordToggle();
  clearOnInput(['email', 'password']);

  document.getElementById('forgot').addEventListener('click', e => {
    e.preventDefault();
    const notice = document.getElementById('notice');
    notice.textContent = 'Password reset is not available in this demo yet.';
    notice.classList.add('show');
    setTimeout(() => notice.classList.remove('show'), 3500);
  });

  document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    hideAlert('alert');
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const okEmail = setError('email', EMAIL_RE.test(email) ? '' : 'Please enter a valid email address');
    const okPass = setError('password', password ? '' : 'Please enter your password');
    if (!okEmail || !okPass) return;

    const res = Auth.login(email, password);
    if (!res.ok) { showAlert('alert', res.message); return; }
    location.href = safeNext();
  });
}

/* ---------------- REGISTER ---------------- */
function initRegister() {
  if (Auth.current()) { location.replace('index.html'); return; }
  wirePasswordToggle();
  clearOnInput(['name', 'email', 'phone', 'password', 'confirm']);

  document.getElementById('register-form').addEventListener('submit', e => {
    e.preventDefault();
    hideAlert('alert');
    const v = id => document.getElementById(id).value.trim();
    const name = v('name'), email = v('email'), phone = v('phone');
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirm').value;

    const checks = [
      setError('name', name.length >= 2 ? '' : 'Please enter your full name'),
      setError('email', EMAIL_RE.test(email) ? '' : 'Please enter a valid email address'),
      setError('phone', isNepaliMobile(phone) ? '' : 'Enter a valid Nepali mobile number (98XXXXXXXX)'),
      setError('password', password.length >= 6 ? '' : 'Password must be at least 6 characters'),
      setError('confirm', confirm === password ? '' : 'Passwords do not match')
    ];
    if (checks.includes(false)) return;

    const res = Auth.register({ name, email, phone, password });
    if (!res.ok) { showAlert('alert', res.message); return; }
    location.href = safeNext();
  });
}
