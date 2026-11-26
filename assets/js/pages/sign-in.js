/* Sign in / Sign up / Forgot: hash-driven views, validation, strength meter (front-end only) */
document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var isPhone = function (v) { return PHONE.test(v.replace(/[\s-]/g, '')); };
  var idOk = function (v) { v = v.trim(); return EMAIL.test(v) || isPhone(v); };

  $('si-eye') && UI.render($('si-eye'), UI.eye(110));

  var views = ['signin', 'signup', 'forgot', 'done'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var ON = ['bg-ink', 'shadow-inset', 'ring-2', 'ring-brand-600', 'translate-y-0.5'];
  var OFF = ['bg-brand-600', 'shadow-key-sm'];

  function show(view, opts) {
    opts = opts || {};
    views.forEach(function (v) { $('view-' + v).classList.toggle('hidden', v !== view); });
    $('tabs-wrap').classList.toggle('hidden', view === 'forgot' || view === 'done');
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-view') === view;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      ON.forEach(function (c) { t.classList.toggle(c, on); });
      OFF.forEach(function (c) { t.classList.toggle(c, !on); });
    });
    if (opts.hash !== false && (view === 'signin' || view === 'signup' || view === 'forgot')) {
      var h = view === 'signin' ? '' : '#' + view;
      if (history.replaceState) { history.replaceState(null, '', location.pathname + location.search + h); }
    }
    if (opts.focus) {
      var f = $('view-' + view).querySelector('input');
      if (f) { f.focus(); }
    }
  }
  function viewFromHash() {
    var h = (location.hash || '').slice(1);
    return h === 'signup' || h === 'forgot' ? h : 'signin';
  }
  show(viewFromHash(), { hash: false });
  window.addEventListener('hashchange', function () { show(viewFromHash(), { hash: false }); });

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t.getAttribute('data-view'), { focus: false }); });
    t.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { n = (i + 1) % tabs.length; }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { n = (i - 1 + tabs.length) % tabs.length; }
      else if (e.key === 'Home') { n = 0; } else if (e.key === 'End') { n = tabs.length - 1; }
      if (n !== null) { e.preventDefault(); tabs[n].focus(); show(tabs[n].getAttribute('data-view')); }
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-go]'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(a.getAttribute('data-go'), { focus: true }); });
  });

  /* show / hide password */
  Array.prototype.forEach.call(document.querySelectorAll('[data-toggle]'), function (b) {
    b.addEventListener('click', function () {
      var f = $(b.getAttribute('data-toggle'));
      var show = f.type === 'password';
      f.type = show ? 'text' : 'password';
      b.textContent = show ? 'Hide' : 'Show';
      b.setAttribute('aria-pressed', show ? 'true' : 'false');
    });
  });

  /* strength meter */
  var segs = document.querySelectorAll('.seg');
  var COLORS = ['bg-rose-400', 'bg-gold', 'bg-sky', 'bg-brand-200'];
  var LABELS = ['Weak', 'Fair', 'Good', 'Strong'];
  function score(v) {
    var s = 0;
    if (v.length >= 8) { s++; }
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) { s++; }
    if (/\d/.test(v)) { s++; }
    if (/[^A-Za-z0-9]/.test(v)) { s++; }
    return s;
  }
  $('su-pw').addEventListener('input', function () {
    var v = this.value, s = v ? Math.max(1, score(v)) : 0;
    Array.prototype.forEach.call(segs, function (g, i) {
      COLORS.concat(['bg-slate-600']).forEach(function (c) { g.classList.remove(c); });
      g.classList.add(i < s ? COLORS[s - 1] : 'bg-slate-600');
    });
    $('su-strength').textContent = s ? LABELS[s - 1] : 'Enter a password';
  });

  /* validation helpers */
  function setErr(id, text) {
    var f = $(id), e = $(id + '-err');
    if (text) { f.setAttribute('aria-invalid', 'true'); e.textContent = text; e.classList.remove('hidden'); }
    else { f.removeAttribute('aria-invalid'); e.textContent = ''; e.classList.add('hidden'); }
  }
  function run(checks) {
    var first = null;
    checks.forEach(function (c) {
      var t = c[1]();
      setErr(c[0], t);
      if (t && !first) { first = $(c[0]); }
    });
    if (first) { first.focus(); UI.toast('Please fix the highlighted fields.', 'error'); return false; }
    return true;
  }
  function liveClear(ids) {
    ids.forEach(function (id) {
      var f = $(id);
      var ev = f.type === 'checkbox' ? 'change' : 'input';
      f.addEventListener(ev, function () { if (f.getAttribute('aria-invalid')) { setErr(id, ''); } });
    });
  }
  liveClear(['si-id', 'si-pw', 'su-name', 'su-phone', 'su-email', 'su-pw', 'su-pw2', 'su-terms', 'fp-id']);

  function done(form, title, text, booking) {
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="inline-block h-5 w-5 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden="true"></span><span class="sr-only">Please wait</span>';
    setTimeout(function () {
      btn.disabled = false; btn.textContent = label;
      $('done-title').textContent = title;
      $('done-text').textContent = text;
      $('done-cta').classList.toggle('hidden', !booking);
      $('done-back').classList.toggle('hidden', booking);
      show('done', { hash: false });
      $('view-done').focus();
      UI.toast(title, 'success');
    }, 900);
  }

  $('form-signin').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!run([
      ['si-id', function () { var v = $('si-id').value; return !v.trim() ? 'Enter your email or mobile number.' : idOk(v) ? '' : 'Enter a valid email or Bangladesh mobile number.'; }],
      ['si-pw', function () { return $('si-pw').value ? '' : 'Enter your password.'; }]
    ])) { return; }
    done(this, 'You are signed in', 'Welcome back. Your appointments and reports are ready.', true);
  });

  $('form-signup').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!run([
      ['su-name', function () { return $('su-name').value.trim().length < 3 ? 'Enter your full name.' : ''; }],
      ['su-phone', function () { return isPhone($('su-phone').value) ? '' : 'Enter a valid mobile number, e.g. 01716 789012.'; }],
      ['su-email', function () { return EMAIL.test($('su-email').value.trim()) ? '' : 'Enter a valid email address.'; }],
      ['su-pw', function () { var v = $('su-pw').value; return v.length < 8 ? 'Use at least 8 characters.' : score(v) < 3 ? 'Add capital letters, a number or a symbol.' : ''; }],
      ['su-pw2', function () { return $('su-pw2').value && $('su-pw2').value === $('su-pw').value ? '' : 'Passwords do not match.'; }],
      ['su-terms', function () { return $('su-terms').checked ? '' : 'Please accept the Terms and Privacy Policy.'; }]
    ])) { return; }
    done(this, 'Account created', 'Your patient account is ready. You can book your first visit now.', true);
  });

  $('form-forgot').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!run([
      ['fp-id', function () { var v = $('fp-id').value; return !v.trim() ? 'Enter your email or mobile number.' : idOk(v) ? '' : 'Enter a valid email or Bangladesh mobile number.'; }]
    ])) { return; }
    done(this, 'Reset link sent', 'If an account matches ' + $('fp-id').value.trim() + ', a reset link is on its way. Check your inbox or messages.', false);
  });
});
