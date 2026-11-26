/* SHARED FILE. Header, footer, design recipes, image system, 3D helpers, card renderers. */
(function () {
  'use strict';
  var S = window.SITE, IMG = window.IMG || {};
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  var uid = 0;

  /* ---------- Icons ---------- */
  var ICONS = {
    retina: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.5"/>',
    glasses: '<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 14l1.5-6M21 14l-1.5-6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 3v3M16 3v3M3 10h18"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
    menu: '<path d="M4 8h16M4 16h10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.7-3.5 3.2-5 6.5-5s5.8 1.5 6.5 5M16 5a3.5 3.5 0 0 1 0 7M18 15c2 .5 3.2 2 3.5 5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    heart: '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20Z"/>',
    sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"/><path d="M5 19c3-4 6-7 10-9"/>',
    drop: '<path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3Z"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    quote: '<path d="M9 7H6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3M19 7h-3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    home: '<path d="M4 11 12 4l8 7v9H4v-9Z"/><path d="M10 20v-5h4v5"/>',
    message: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
    file: '<path d="M7 3h7l5 5v13H7V3Z"/><path d="M14 3v5h5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8Z"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 8h.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.5 9.5 4 2.5-4 2.5v-5Z"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><path d="M16.8 7.2h.01"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'h-5 w-5') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------- Class recipes (data-ui). Light by default; `dk:` applies inside dark sections ----------
     Every dark tone = ONE solid colour class (bg-ink / bg-brand-700) + at most ONE pattern image class. */
  var FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 dk:focus-visible:outline-sky';
  var HL = '[&_h1]:text-ink [&_h2]:text-ink [&_h3]:text-ink [&_h4]:text-ink';
  var HD = '[&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white';
  var KEY = 'inline-flex select-none items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-heading text-[15px] font-bold transition duration-150 active:translate-y-1 ';
  var RECIPES = {
    'slab': 'relative rounded-2xl border border-white bg-white shadow-slab dk:border-white/5 dk:bg-ink-800 dk:shadow-slab-dark',
    'slab-hover': 'transition duration-300 hover:-translate-y-1.5 hover:shadow-slab-lift',
    'btn': KEY + 'bg-brand-600 text-white shadow-key hover:-translate-y-0.5 hover:bg-brand-500 active:shadow-key-down ' + FOCUS,
    'btn-light': KEY + 'bg-white text-brand-700 shadow-key-light hover:-translate-y-0.5 hover:bg-brand-50 active:shadow-none ' + FOCUS,
    'btn-outline': 'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-600 px-6 py-3 font-heading text-[15px] font-bold text-brand-700 transition duration-200 hover:bg-brand-600 hover:text-white dk:border-white/50 dk:text-white dk:hover:bg-white dk:hover:text-ink ' + FOCUS,
    'eyebrow': 'inline-flex items-center gap-2 rounded-md bg-brand-50 px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-brand-700 shadow-[0_2px_0_#CBD8F6] dk:bg-white/15 dk:text-white dk:shadow-none',
    'h1': 'font-heading text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl',
    'h2': 'font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl',
    'h3': 'font-heading text-xl font-bold leading-snug',
    'lead': 'text-lg leading-relaxed text-copy dk:text-slate-300',
    'accent': 'text-brand-600 dk:text-sky',
    'input': 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-ink shadow-inset placeholder:text-slate-500 focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-200 dk:border-white/20 dk:bg-ink dk:text-white dk:placeholder:text-slate-400 dk:focus:ring-brand-700',
    'label': 'mb-1.5 block font-heading text-sm font-bold text-ink dk:text-white',
    'chip': 'inline-flex items-center gap-1.5 rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700 dk:bg-white/15 dk:text-white',
    'icon-box': 'grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-key-sm dk:bg-white dk:text-brand-700 dk:shadow-key-light',
    'section': 'relative px-4 py-16 sm:px-8 sm:py-24',
    'section-white': 'bg-white text-copy ' + HL,
    'section-mist': 'bg-mist bg-iso-light text-copy ' + HL,
    'section-ink': 'dk bg-ink bg-iso-dark text-slate-300 ' + HD,
    'section-blue': 'dk bg-brand-700 bg-iso-dark text-slate-100 ' + HD,
    'container': 'mx-auto w-full max-w-7xl',
    'page-hero': 'dk relative isolate overflow-hidden bg-ink bg-iso-dark px-4 pb-20 pt-12 text-slate-300 sm:px-8 sm:pb-28 sm:pt-16 ' + HD
  };

  /* ---------- Helpers ---------- */
  function bdt(n) { return '\u09F3' + Number(n).toLocaleString('en-IN'); }
  function fmtDate(iso) { return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function param(k) { return new URLSearchParams(window.location.search).get(k); }
  function initials(n) { return n.replace(/^(Dr\.|Md\.)\s*/i, '').split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<span class="inline-block h-4 w-4 ' + (i <= n ? 'text-brand-600 dk:text-gold' : 'text-slate-300 dk:text-white/25') + '"><svg viewBox="0 0 24 24" fill="currentColor" class="h-full w-full" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg></span>'; return '<span class="inline-flex gap-0.5" role="img" aria-label="' + n + ' out of 5 stars">' + s + '</span>'; }
  function to12(h, m) { var ap = h >= 12 ? 'PM' : 'AM', hh = h % 12 || 12; return hh + ':' + (m < 10 ? '0' : '') + m + ' ' + ap; }
  function slots(ch) {
    var o = ch.open.split(':'), c = ch.close.split(':'), cur = +o[0] * 60 + +o[1], end = +c[0] * 60 + +c[1], out = [];
    for (; cur + ch.slot <= end; cur += ch.slot) out.push(to12(Math.floor(cur / 60), cur % 60));
    return out;
  }
  function nextDates(ch, n) {
    var out = [], d = new Date(), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (var i = 0; i < 60 && out.length < (n || 6); i++) {
      if (ch.dayIdx.indexOf(d.getDay()) > -1) {
        var m = d.getMonth() + 1, dd = d.getDate();
        out.push({ iso: d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd, day: names[d.getDay()], label: names[d.getDay()] + ', ' + dd + ' ' + mon[d.getMonth()] });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  function byKey(list, key) { return function (v) { for (var i = 0; i < list.length; i++) if (list[i][key] === v) return list[i]; return null; }; }

  function toast(msg, type) {
    var box = document.getElementById('toast-root');
    if (!box) { box = document.createElement('div'); box.id = 'toast-root'; box.className = 'fixed bottom-4 left-1/2 z-[90] flex w-[92%] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    var t = document.createElement('div'), ok = type !== 'error';
    t.setAttribute('role', 'status');
    t.className = 'flex items-start gap-3 rounded-xl bg-ink p-4 text-sm font-medium text-white shadow-slab-dark motion-safe:animate-fade-up';
    t.innerHTML = '<span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ' + (ok ? 'bg-brand-500 text-white' : 'bg-rose-400 text-ink') + '">' + icon(ok ? 'check' : 'x', 'h-4 w-4') + '</span><span>' + msg + '</span>';
    box.appendChild(t);
    setTimeout(function () { t.classList.add('opacity-0', 'transition', 'duration-500'); setTimeout(function () { t.remove(); }, 500); }, 3800);
  }

  /* ---------- Image system: <div data-img="slot-key"> is resolved from window.IMG ---------- */
  function resolveSrc(s, depth) {
    depth = depth || 0; if (!s || depth > 4) return '';
    if (s.indexOf('slot:') === 0) { var o = IMG[s.slice(5)]; return o ? resolveSrc(o.src, depth + 1) : ''; }
    if (s.indexOf('pexels:') === 0) { var id = s.slice(7); return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=1400'; }
    if (s.indexOf('unsplash:') === 0) return 'https://images.unsplash.com/' + s.slice(9) + '?auto=format&fit=crop&w=1400&q=80';
    return s;
  }
  function tile(ic) {
    return '<div aria-hidden="true" class="absolute inset-0 grid place-items-center bg-ink bg-iso-dark"><div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(79,117,255,0.45),transparent_55%)]"></div><span class="relative h-14 w-14 text-brand-300">' + icon(ic || 'eye', 'h-full w-full') + '</span></div>';
  }
  function hasPosition(el) { return el.classList.contains('absolute') || el.classList.contains('fixed') || el.classList.contains('sticky') || el.classList.contains('relative'); }
  function hydrateImg(el) {
    var key = el.dataset.img, m = IMG[key] || {}, src = resolveSrc(el.dataset.src || m.src), alt = el.dataset.alt !== undefined ? el.dataset.alt : (m.alt || '');
    /* Only make the holder `relative` when the page has not positioned it already.
       Adding `relative` to an `absolute inset-0` holder wins in Tailwind's CSS order and collapses it to 0 height (the missing-image bug). */
    if (!hasPosition(el)) el.classList.add('relative');
    el.classList.add('overflow-hidden');
    el.insertAdjacentHTML('afterbegin', tile(el.dataset.icon || m.icon));
    if (alt) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', alt); } else el.setAttribute('aria-hidden', 'true');
    if (!src) return;
    var im = new Image(), fit = el.dataset.fit === 'contain' ? 'object-contain' : 'object-cover';
    im.alt = ''; im.decoding = 'async'; im.className = 'absolute inset-0 h-full w-full ' + fit + ' opacity-0 transition-opacity duration-700';
    im.style.objectPosition = el.dataset.pos || m.pos || 'center';
    if (el.hasAttribute('data-eager')) { im.loading = 'eager'; im.fetchPriority = 'high'; } else im.loading = 'lazy';
    im.onload = function () { im.classList.remove('opacity-0'); };
    im.onerror = function () { im.remove(); };
    im.src = src; el.appendChild(im);
  }

  /* ---------- Maps (chambers have no photos: an embedded map is their only media) ---------- */
  function mapSrc(c) {
    if (c.lat != null && c.lng != null) {
      var dy = 0.0055, dx = 0.0095, bb = [c.lng - dx, c.lat - dy, c.lng + dx, c.lat + dy].map(function (n) { return n.toFixed(5); }).join('%2C');
      return 'https://www.openstreetmap.org/export/embed.html?bbox=' + bb + '&layer=mapnik&marker=' + c.lat + '%2C' + c.lng;
    }
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(c.mapQuery) + '&z=15&output=embed';
  }
  function map(c, cls) {
    var size = (cls || 'h-72 w-full').replace(/\bborder-0\b/, '').trim();
    return '<div class="relative block overflow-hidden bg-ink ' + size + '">' +
      '<div aria-hidden="true" class="absolute inset-0 grid place-items-center bg-ink bg-iso-dark"><div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(79,117,255,0.45),transparent_55%)]"></div><div class="relative px-6 text-center"><span class="mx-auto block h-10 w-10 text-brand-300">' + icon('pin', 'h-full w-full') + '</span><p class="mt-3 font-heading text-base font-bold text-white">' + c.area + ', ' + c.city + '</p><p class="mt-1 text-sm text-slate-300">' + c.address + '</p></div></div>' +
      '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of ' + c.name + ', ' + c.area + '" src="' + mapSrc(c) + '" class="absolute inset-0 h-full w-full border-0"></iframe></div>';
  }
  function directions(c) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.address); }

  /* ---------- 3D components: eyeball and rotating stat cube (pure CSS, no libraries) ---------- */
  function eye(size) {
    size = size || 160;
    return '<div data-eye class="relative shrink-0 rounded-full motion-safe:animate-blink" style="width:' + size + 'px;height:' + size + 'px" role="img" aria-label="Animated 3D eye"><div class="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#EEF2FB_38%,#C3CFE8_75%,#8EA0C4_100%)] shadow-[0_30px_50px_-18px_rgba(15,23,42,0.65),inset_-10px_-14px_26px_rgba(15,23,42,0.22)]"></div><div data-iris class="absolute inset-[21%] transition-transform duration-150 ease-out"><div class="absolute inset-0 rounded-full bg-[radial-gradient(circle,#0F172A_0%,#2D47B5_30%,#4F75FF_55%,#8FA8FF_80%,#2D47B5_100%)] shadow-[inset_0_0_18px_rgba(15,23,42,0.6),0_6px_14px_rgba(15,23,42,0.35)]"></div><div class="absolute inset-0 rounded-full opacity-40 [background:repeating-conic-gradient(rgba(255,255,255,0.5)_0deg_2deg,transparent_2deg_9deg)]"></div><div class="absolute inset-[34%] rounded-full bg-ink shadow-[0_0_10px_rgba(0,0,0,0.6)]"></div><div class="absolute left-[22%] top-[16%] h-[20%] w-[30%] -rotate-[28deg] rounded-full bg-white/85"></div></div><div class="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.6),transparent_34%)]"></div></div>';
  }
  function cube(items, size) {
    size = size || 150; var h = size / 2;
    var side = items.slice(0, 4).map(function (it, i) {
      return '<div class="absolute inset-0 grid place-content-center gap-1 rounded-md border border-white/25 bg-brand-600 p-3 text-center text-white shadow-[inset_0_0_30px_rgba(15,23,42,0.35)] [backface-visibility:hidden]" style="transform:rotateY(' + (i * 90) + 'deg) translateZ(' + h + 'px)"><span class="font-heading text-3xl font-bold leading-none text-white sm:text-4xl">' + String(it.value) + '</span><span class="text-xs font-bold uppercase tracking-wider text-white">' + String(it.label) + '</span></div>';
    }).join('');
    var cap = function (deg, tone) { return '<div aria-hidden="true" class="absolute inset-0 rounded-md border border-white/25 ' + tone + ' [backface-visibility:hidden]" style="transform:rotateX(' + deg + 'deg) translateZ(' + h + 'px)"></div>'; };
    return '<div class="relative" style="width:' + size + 'px;height:' + size + 'px"><div aria-hidden="true" class="absolute -bottom-9 left-1/2 h-5 w-[85%] -translate-x-1/2 rounded-full bg-ink/40 blur-md"></div><div class="h-full w-full [perspective:900px]"><div class="relative h-full w-full [transform-style:preserve-3d] hover:[animation-play-state:paused] motion-safe:animate-cube" style="transform:rotateX(-14deg)">' + side + cap(90, 'bg-brand-500') + cap(-90, 'bg-brand-800') + '</div></div></div>';
  }
  var eyes = [], eyeBound = false;
  function bindEye(el) {
    eyes.push(el);
    if (eyeBound || reduce || !fine) return; eyeBound = true;
    document.addEventListener('pointermove', function (e) {
      eyes.forEach(function (ey) {
        var r = ey.getBoundingClientRect(), ir = ey.querySelector('[data-iris]'); if (!ir || r.width === 0) return;
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(d, 260) / 260, m = r.width * 0.13;
        ir.style.transform = 'translate(' + (dx / d * m * k).toFixed(1) + 'px,' + (dy / d * m * k).toFixed(1) + 'px)';
      });
    }, { passive: true });
  }
  function bindTilt(el) {
    var max = parseFloat(el.dataset.tilt) || 8, base = el.dataset.base || '', zone = el.closest('[data-tilt-zone]') || el;
    el.style.transformStyle = 'preserve-3d'; if (el.parentElement && !el.parentElement.style.perspective) el.parentElement.style.perspective = '1400px';
    el.querySelectorAll('[data-z]').forEach(function (z) {
      var tx = 0, ty = 0;
      z.classList.forEach(function (c) { var m = /^(-?)translate-([xy])-(\d+(?:\.\d+)?)$/.exec(c); if (m) { var v = (m[1] ? -1 : 1) * parseFloat(m[3]) * 4; if (m[2] === 'x') tx = v; else ty = v; } });
      z.style.transform = (tx || ty ? 'translate(' + tx + 'px,' + ty + 'px) ' : '') + 'translateZ(' + parseFloat(z.dataset.z) + 'px)'; z.style.transformStyle = 'preserve-3d';
    });
    el.style.transform = base; el.style.transition = 'transform 0.2s ease-out';
    if (reduce || !fine) return;
    zone.addEventListener('pointermove', function (e) {
      var r = zone.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = base + ' rotateX(' + (-y * max).toFixed(2) + 'deg) rotateY(' + (x * max * 1.4).toFixed(2) + 'deg)';
    });
    zone.addEventListener('pointerleave', function () { el.style.transform = base; });
  }

  /* ---------- Interactive 3D card: tilts toward mouse, pen or finger, with glare and lifted children ---------- */
  function bindCard3d(el) {
    if (reduce) return;
    var max = parseFloat(el.dataset.card3d) || 7;
    if (getComputedStyle(el).position === 'static') el.classList.add('relative');
    el.style.transformStyle = 'preserve-3d';
    el.querySelectorAll('[data-depth]').forEach(function (d) { d.style.transform = 'translateZ(' + (parseFloat(d.dataset.depth) || 28) + 'px)'; });
    var g = document.createElement('span'); g.setAttribute('aria-hidden', 'true');
    g.className = 'pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300'; el.appendChild(g);
    var done = 0;
    function move(e) {
      var r = el.getBoundingClientRect(); if (!r.width) return;
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      clearTimeout(done); el.style.transition = 'transform 90ms ease-out';
      el.style.transform = 'perspective(900px) rotateX(' + ((0.5 - y) * max * 2).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * max * 2).toFixed(2) + 'deg) translateY(-4px)';
      g.style.background = 'radial-gradient(circle at ' + (x * 100).toFixed(0) + '% ' + (y * 100).toFixed(0) + '%, rgba(255,255,255,0.20), transparent 55%)'; g.style.opacity = '1';
    }
    function leave() {
      el.style.transition = 'transform 500ms cubic-bezier(.2,.8,.2,1)'; el.style.transform = ''; g.style.opacity = '0';
      done = setTimeout(function () { el.style.transition = ''; }, 520);
    }
    el.addEventListener('pointerdown', move); el.addEventListener('pointermove', move);
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, leave); });
  }

  /* ---------- Marquee, scroller, rotating words ---------- */
  function marquee(el, items, o) {
    o = o || {}; var set = items.join('');
    el.classList.add('overflow-hidden');
    el.innerHTML = '<div class="flex w-max gap-6 ' + (o.reverse ? 'motion-safe:animate-marquee-rev' : 'motion-safe:animate-marquee') + ' hover:[animation-play-state:paused]">' + set + '<div class="contents" aria-hidden="true">' + set + '</div></div>';
    refresh(el);
  }
  function bindScroller(wrap) {
    var track = wrap.querySelector('[data-track]'); if (!track) return;
    var prev = wrap.querySelectorAll('[data-prev]'), next = wrap.querySelectorAll('[data-next]');
    function step() { return Math.max(track.clientWidth * 0.8, 280); }
    function upd() {
      var max = track.scrollWidth - track.clientWidth - 4;
      prev.forEach(function (b) { b.disabled = track.scrollLeft <= 4; b.classList.toggle('opacity-40', b.disabled); });
      next.forEach(function (b) { b.disabled = track.scrollLeft >= max; b.classList.toggle('opacity-40', b.disabled); });
    }
    prev.forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); }); });
    next.forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); }); });
    track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }
  function bindRotate(el) {
    var words = el.dataset.rotate.split('|'), i = 0; el.textContent = words[0];
    if (reduce || words.length < 2) return;
    el.classList.add('inline-block', 'transition', 'duration-500');
    setInterval(function () {
      el.classList.add('opacity-0', '-translate-y-2');
      setTimeout(function () { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove('opacity-0', '-translate-y-2'); }, 500);
    }, 2600);
  }

  /* ---------- Attribute processors ---------- */
  var HIDE = { up: 'opacity-0 translate-y-8', left: 'opacity-0 -translate-x-8', right: 'opacity-0 translate-x-8', zoom: 'opacity-0 scale-95', fade: 'opacity-0', flip: 'opacity-0 translate-y-6 [transform:perspective(900px)_rotateX(-18deg)]' };
  var rio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, kind = el.dataset.reveal in HIDE ? el.dataset.reveal : 'up';
      HIDE[kind].split(' ').forEach(function (c) { el.classList.remove(c); });
      rio.unobserve(el);
      setTimeout(function () { el.classList.remove('transition-all', 'duration-700', 'ease-out'); el.style.transitionDelay = ''; }, 1000 + (+el.dataset.delay || 0));
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }) : null;
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { cio.unobserve(e.target); runCount(e.target); } });
  }, { threshold: 0.4 }) : null;
  function runCount(el) {
    var to = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = +(el.dataset.decimals || 0), t0 = null;
    function step(ts) { if (!t0) t0 = ts; var p = Math.min((ts - t0) / 1500, 1), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function refresh(root) {
    root = root || document;
    var q = function (sel) { var l = Array.prototype.slice.call(root.querySelectorAll(sel)); if (root.matches && root.matches(sel)) l.unshift(root); return l; };
    q('[data-ui]:not([data-ui-done])').forEach(function (el) {
      el.dataset.uiDone = '1';
      var placed = el.classList.contains('absolute') || el.classList.contains('fixed') || el.classList.contains('sticky');
      var keys = el.dataset.ui.split(/\s+/);
      if (keys.indexOf('btn') > -1 && (keys.indexOf('btn-light') > -1 || keys.indexOf('btn-outline') > -1)) keys = keys.filter(function (k) { return k !== 'btn'; });
      keys.forEach(function (k) { if (RECIPES[k]) RECIPES[k].split(' ').forEach(function (c) { if (c === 'relative' && placed) return; el.classList.add(c); }); });
    });
    q('[data-banner]:not([data-banner-done])').forEach(function (el) {
      el.dataset.bannerDone = '1';
      el.insertAdjacentHTML('afterbegin', '<div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-700/45 via-transparent to-transparent"></div><div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[46%] items-center justify-center lg:flex"><div data-tilt="10" data-base="rotateY(-18deg) rotateX(6deg)" class="relative aspect-[4/3] w-[80%]"><div class="absolute inset-0 translate-x-6 translate-y-6 rounded-2xl bg-brand-800" data-z="-60"></div><div class="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-brand-600" data-z="-30"></div><div data-img="' + el.dataset.banner + '" data-eager class="absolute inset-0 rounded-2xl border-4 border-white shadow-slab-dark"></div></div></div>');
      el.insertAdjacentHTML('beforeend', '<div class="mx-auto mt-10 w-full max-w-sm px-2 pb-2 lg:hidden"><div data-img="' + el.dataset.banner + '" class="relative aspect-[4/3] w-full rounded-2xl border-4 border-white shadow-slab-dark"></div></div>');
    });
    q('[data-icon]:not([data-icon-done])').forEach(function (el) { el.dataset.iconDone = '1'; el.classList.add('inline-block', 'shrink-0'); el.innerHTML = icon(el.dataset.icon, 'h-full w-full'); });
    q('[data-img]:not([data-img-done])').forEach(function (el) { el.dataset.imgDone = '1'; hydrateImg(el); });
    q('[data-eye]:not([data-eye-done])').forEach(function (el) { el.dataset.eyeDone = '1'; bindEye(el); });
    q('[data-tilt]:not([data-tilt-done])').forEach(function (el) { el.dataset.tiltDone = '1'; bindTilt(el); });
    q('[data-card3d]:not([data-card3d-done])').forEach(function (el) { el.dataset.card3dDone = '1'; bindCard3d(el); });
    q('[data-count]:not([data-count-done])').forEach(function (el) { el.dataset.countDone = '1'; if (cio && !reduce) { el.textContent = '0' + (el.dataset.suffix || ''); cio.observe(el); } });
    q('[data-rotate]:not([data-rot-done])').forEach(function (el) { el.dataset.rotDone = '1'; bindRotate(el); });
    q('[data-scroller]:not([data-sc-done])').forEach(function (el) { el.dataset.scDone = '1'; bindScroller(el); });
    q('[data-reveal]:not([data-rv])').forEach(function (el) {
      el.dataset.rv = '1'; if (!rio || reduce) return;
      var kind = el.dataset.reveal in HIDE ? el.dataset.reveal : 'up';
      el.classList.add('transition-all', 'duration-700', 'ease-out'); HIDE[kind].split(' ').forEach(function (c) { el.classList.add(c); });
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
      rio.observe(el);
    });
  }
  function render(el, html) { el.innerHTML = html; refresh(el); return el; }

  /* ---------- Card renderers (raised 3D "slab" cards; they adapt inside dark sections) ---------- */
  var arrow = function (c) { return '<span data-icon="arrow-right" class="h-4 w-4 ' + (c || '') + '"></span>'; };
  var card = {
    service: function (s) {
      var u = 'service-details.html?id=' + s.id;
      return '<article data-ui="slab slab-hover" data-card3d data-reveal="flip" class="group flex h-full flex-col p-3"><a href="' + u + '" class="relative block overflow-hidden rounded-xl" aria-label="' + s.title + '"><div data-img="' + s.image + '" class="aspect-[4/3] w-full transition duration-700 group-hover:scale-105"></div><span data-ui="icon-box" class="absolute bottom-3 left-3 !h-11 !w-11"><span data-icon="' + s.icon + '" class="h-5 w-5"></span></span><span class="absolute right-3 top-3 rounded-md bg-ink px-2.5 py-1 font-heading text-xs font-bold text-white">From ' + bdt(s.from) + '</span></a><div class="flex flex-1 flex-col p-4 pt-5"><div class="mb-2 flex items-center gap-2"><span data-ui="chip">' + s.group + '</span><span class="text-xs font-semibold opacity-80">' + s.duration + '</span></div><h3 data-ui="h3">' + s.title + '</h3><p class="mt-2 flex-1 text-[15px] leading-relaxed">' + s.short + '</p><a href="' + u + '" class="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand-700 dk:text-brand-200">Explore ' + arrow('transition group-hover:translate-x-1') + '</a></div></article>';
    },
    chamber: function (c) {
      var pills = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(function (d) { var on = c.days.indexOf(d) > -1; return '<span class="grid h-9 w-11 place-items-center rounded-md text-xs font-bold ' + (on ? 'bg-brand-600 text-white shadow-key-sm' : 'bg-slate-100 text-slate-600 dk:bg-white/5 dk:text-slate-400') + '">' + d + '</span>'; }).join('');
      return '<article data-ui="slab slab-hover" data-card3d data-reveal="flip" class="flex h-full flex-col p-3"><div class="overflow-hidden rounded-xl">' + map(c, 'aspect-[16/10] w-full border-0') + '</div><div class="flex flex-1 flex-col p-4 pt-5"><div class="mb-3 flex items-center justify-between gap-2"><span data-ui="chip">' + c.city + ' · ' + c.area + '</span><span class="font-heading text-sm font-bold">' + bdt(c.fee) + '</span></div><h3 data-ui="h3">' + c.name + '</h3><p class="mt-2 text-[15px] leading-relaxed">' + c.address + '</p><div class="mt-4 flex flex-wrap gap-2 pb-1">' + pills + '</div><p class="mt-4 flex items-center gap-2 text-sm font-semibold"><span data-icon="clock" class="h-4 w-4 text-brand-600 dk:text-brand-200"></span>' + c.hoursLabel + '</p><a href="appointment.html?chamber=' + c.id + '" class="mt-auto inline-flex items-center gap-1.5 pt-5 font-heading text-sm font-bold text-brand-700 dk:text-brand-200">Book at this chamber ' + arrow() + '</a></div></article>';
    },
    blog: function (b) {
      var u = 'blog-details.html?slug=' + b.slug;
      return '<article data-ui="slab slab-hover" data-card3d data-reveal="flip" class="group flex h-full flex-col p-3"><a href="' + u + '" class="block overflow-hidden rounded-xl" aria-label="' + b.title + '"><div data-img="' + b.image + '" class="aspect-[16/10] w-full transition duration-700 group-hover:scale-105"></div></a><div class="flex flex-1 flex-col p-4 pt-5"><div class="mb-3 flex flex-wrap items-center gap-3 text-xs"><span data-ui="chip">' + b.category + '</span><span class="font-semibold opacity-80">' + fmtDate(b.date) + ' · ' + b.readMin + ' min</span></div><h3 data-ui="h3" class="line-clamp-2"><a href="' + u + '">' + b.title + '</a></h3><p class="mt-2 line-clamp-3 flex-1 text-[15px] leading-relaxed">' + b.excerpt + '</p><a href="' + u + '" class="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-bold text-brand-700 dk:text-brand-200">Read article ' + arrow('transition group-hover:translate-x-1') + '</a></div></article>';
    },
    testimonial: function (t) {
      return '<figure data-ui="slab slab-hover" data-card3d="9" data-reveal="flip" class="flex h-full flex-col p-7"><div class="mb-5 flex items-center justify-between"><span data-ui="icon-box" data-depth="34" class="!h-12 !w-12"><span data-icon="quote" class="h-6 w-6"></span></span>' + stars(t.rating) + '</div><blockquote class="flex-1 text-[16px] leading-relaxed">' + t.text + '</blockquote><figcaption class="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5 dk:border-white/10"><span data-depth="30" class="grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-heading text-sm font-bold text-white shadow-key-sm">' + initials(t.name) + '</span><span class="leading-tight"><span class="block font-heading font-bold text-ink dk:text-white">' + t.name + '</span><span class="block text-xs">' + t.role + '</span></span></figcaption></figure>';
    }
  };

  function faq(el, list, o) {
    o = o || {}; var k = ++uid, open = typeof o.open === 'number' ? o.open : -1;
    el.classList.add('space-y-4');
    el.innerHTML = list.map(function (f, i) {
      var on = i === open;
      return '<div data-ui="slab" data-reveal="flip" class="overflow-hidden"><h3><button type="button" data-acc-btn aria-expanded="' + on + '" aria-controls="faq' + k + '-' + i + '" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-ink dk:text-white sm:text-[17px] ' + FOCUS + '"><span>' + f.q + '</span><span data-plus class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-600 text-white shadow-key-sm transition duration-300 ' + '"><span data-icon="plus" class="h-4 w-4 transition duration-300 ' + (on ? 'rotate-45' : '') + '"></span></span></button></h3><div id="faq' + k + '-' + i + '" role="region" class="grid transition-[grid-template-rows] duration-300 ' + (on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]') + '"><div class="overflow-hidden"><p class="px-5 pb-5 text-[15px] leading-relaxed">' + f.a + '</p></div></div></div>';
    }).join('');
    refresh(el);
    if (!el.dataset.accBound) {
      el.dataset.accBound = '1';
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-acc-btn]'); if (!b) return;
        var p = document.getElementById(b.getAttribute('aria-controls')), isOpen = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!isOpen));
        p.classList.toggle('grid-rows-[1fr]', !isOpen); p.classList.toggle('grid-rows-[0fr]', isOpen);
        b.querySelector('[data-plus] > [data-icon]').classList.toggle('rotate-45', !isOpen);
      });
    }
  }

  /* ---------- Layout ---------- */
  var NAV = [['Home', 'index.html', 'home'], ['About', 'about.html', 'about'], ['Services', 'services.html', 'services'], ['Chambers', 'chambers.html', 'chambers'], ['Contact', 'contact.html', 'contact']];
  function buildHeader(page) {
    var cur = page === 'service-details' ? 'services' : page, c = S.contact;
    var links = NAV.map(function (n) { var on = n[2] === cur; return '<a href="' + n[1] + '" ' + (on ? 'aria-current="page"' : '') + ' class="rounded-lg px-4 py-2 font-heading text-[15px] font-bold transition duration-200 ' + (on ? 'bg-brand-50 text-brand-700 shadow-inset' : 'text-ink hover:-translate-y-0.5 hover:bg-white hover:text-brand-700 hover:shadow-[0_4px_0_#CBD8F6]') + '">' + n[0] + '</a>'; }).join('');
    var mlinks = NAV.map(function (n, i) { var on = n[2] === cur; return '<a href="' + n[1] + '" style="transition-delay:' + (i * 50) + 'ms" class="mobile-item translate-y-3 rounded-xl border border-slate-200 px-5 py-4 font-heading text-lg font-bold opacity-0 transition duration-300 ' + (on ? 'bg-brand-50 text-brand-700' : 'bg-white text-ink') + '">' + n[0] + '</a>'; }).join('');
    return '<header id="site-header" class="sticky top-0 z-50 bg-white transition-shadow duration-300"><div class="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8"><a href="index.html" class="flex items-center gap-3" aria-label="' + S.brand.short + ', home"><span class="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white shadow-key-sm">' + icon('eye', 'h-6 w-6') + '</span><span class="leading-none"><span class="block font-heading text-2xl font-bold text-ink">' + S.brand.short + '</span><span class="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-700">Eye &amp; Vision Centre</span></span></a><nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">' + links + '</nav><div class="flex items-center gap-3"><a href="' + c.phoneHref + '" class="hidden items-center gap-2 font-heading text-sm font-bold text-ink xl:inline-flex">' + icon('phone', 'h-4 w-4 text-brand-600') + c.phone + '</a><a href="sign-in.html" class="hidden px-2 py-2 font-heading text-sm font-bold text-ink transition hover:text-brand-700 md:inline-flex">Sign in</a><a href="appointment.html" class="hidden items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-heading text-sm font-bold text-white shadow-key-sm transition hover:-translate-y-0.5 hover:bg-brand-500 active:translate-y-1 sm:inline-flex">Appointment ' + icon('arrow-right', 'h-4 w-4') + '</a><button id="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-sheet" aria-label="Open menu" class="grid h-11 w-11 place-items-center rounded-xl border border-slate-300 bg-white text-ink shadow-[0_3px_0_#CBD8F6] lg:hidden">' + icon('menu', 'h-5 w-5') + '</button></div></div><div class="h-1.5 bg-brand-600"></div><div id="mobile-sheet" class="hidden border-b border-slate-200 bg-mist px-4 pb-6 pt-4 lg:hidden"><nav class="grid gap-3" aria-label="Mobile">' + mlinks + '</nav><div class="mt-4 grid grid-cols-2 gap-3"><a href="sign-in.html" class="inline-flex items-center justify-center rounded-xl border-2 border-brand-600 px-4 py-3 font-heading font-bold text-brand-700">Sign in</a><a href="appointment.html" class="inline-flex items-center justify-center rounded-xl bg-brand-600 px-4 py-3 font-heading font-bold text-white shadow-key-sm">Appointment</a></div></div></header>';
  }
  function buildFooter() {
    var d = S.doctor, c = S.contact;
    var col = function (t, items) { return '<div><h3 class="mb-5 font-heading text-base font-bold text-white">' + t + '</h3><ul class="space-y-3">' + items + '</ul></div>'; };
    var ex = [['Services', 'services.html'], ['Chambers', 'chambers.html'], ['Blog', 'blog.html'], ['Testimonials', 'testimonials.html'], ['FAQs', 'faqs.html'], ['Contact', 'contact.html']].map(function (l) { return '<li><a class="transition hover:text-white" href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('');
    var svc = S.services.map(function (s) { return '<li><a class="transition hover:text-white" href="service-details.html?id=' + s.id + '">' + s.title + '</a></li>'; }).join('');
    var ch = S.chambers.map(function (x) { return '<div class="rounded-xl bg-ink-800 p-5 shadow-slab-dark"><p class="flex items-center gap-2 font-heading font-bold text-white">' + icon('pin', 'h-4 w-4 text-sky') + x.city + ' · ' + x.area + '</p><p class="mt-2 text-sm text-slate-300">' + x.days.join(', ') + '</p><p class="text-sm font-bold text-sky">' + x.hoursLabel + '</p></div>'; }).join('');
    var soc = S.social.map(function (s) { return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.name + '" class="grid h-10 w-10 place-items-center rounded-lg bg-ink-800 text-white shadow-[0_3px_0_#060B18] transition hover:-translate-y-0.5 hover:bg-brand-600">' + icon(s.icon, 'h-4 w-4') + '</a>'; }).join('');
    return '<footer class="dk bg-ink bg-iso-dark text-sm text-slate-300"><div class="bg-brand-700"><div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-9 sm:px-8 md:flex-row md:items-center"><div><p class="font-heading text-2xl font-bold text-white">See the difference precision makes</p><p class="mt-1 text-slate-100">Book a visit at Dhaka, Chattogram or Sylhet.</p></div><a href="appointment.html" class="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-heading font-bold text-brand-700 shadow-key-light transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none">Book Appointment ' + icon('arrow-right', 'h-4 w-4') + '</a></div></div><div class="mx-auto max-w-7xl px-4 pt-14 sm:px-8"><div class="grid gap-5 pb-12 md:grid-cols-3">' + ch + '</div><div class="grid gap-12 border-t border-white/10 py-14 sm:grid-cols-2 lg:grid-cols-4"><div><a href="index.html" class="flex items-center gap-3"><span class="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white shadow-key-sm">' + icon('eye', 'h-6 w-6') + '</span><span class="font-heading text-2xl font-bold text-white">' + S.brand.short + '</span></a><p class="mt-5 leading-relaxed">' + d.name + ', ' + d.title + '. Precise, caring eye treatment for every age.</p><div class="mt-6 flex gap-3">' + soc + '</div></div>' + col('Explore', ex) + col('Services', svc) + col('Contact', '<li class="flex gap-2">' + icon('phone', 'h-4 w-4 shrink-0 translate-y-0.5 text-sky') + '<a class="hover:text-white" href="' + c.phoneHref + '">' + c.phone + '</a></li><li class="flex gap-2">' + icon('mail', 'h-4 w-4 shrink-0 translate-y-0.5 text-sky') + '<a class="break-all hover:text-white" href="mailto:' + c.email + '">' + c.email + '</a></li><li class="flex gap-2">' + icon('clock', 'h-4 w-4 shrink-0 translate-y-0.5 text-sky') + c.hours + '</li>') + '</div><div class="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs sm:flex-row sm:items-center"><p>&copy; <span data-year></span> ' + d.name + ' · BMDC Reg. No. ' + d.bmdc + '</p><nav aria-label="Legal" class="flex gap-6"><a class="hover:text-white" href="terms.html">Terms &amp; Conditions</a><a class="hover:text-white" href="privacy.html">Privacy Policy</a></nav></div></div></footer>';
  }

  function init() {
    var page = document.body.dataset.page || '';
    ['bg-mist', 'text-copy', 'font-body', 'antialiased', 'overflow-x-hidden'].forEach(function (c) { document.body.classList.add(c); });
    var h = document.getElementById('app-header'); if (h) h.outerHTML = buildHeader(page);
    var f = document.getElementById('app-footer'); if (f) f.outerHTML = buildFooter();
    var main = document.getElementById('main'); if (main) { main.setAttribute('tabindex', '-1'); main.classList.add('overflow-x-clip'); }
    var skip = document.createElement('a'); skip.href = '#main'; skip.textContent = 'Skip to content';
    skip.className = 'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-bold focus:text-white';
    document.body.prepend(skip);

    var bar = document.createElement('div'); bar.setAttribute('aria-hidden', 'true'); bar.className = 'fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-sky'; bar.style.transform = 'scaleX(0)'; document.body.appendChild(bar);
    var top = document.createElement('button'); top.type = 'button'; top.setAttribute('aria-label', 'Back to top');
    top.className = 'pointer-events-none fixed bottom-5 right-5 z-40 grid h-12 w-12 translate-y-4 place-items-center rounded-xl bg-brand-600 text-white opacity-0 shadow-key-sm transition duration-300 hover:bg-brand-500';
    top.innerHTML = '<span class="-rotate-90">' + icon('arrow-right', 'h-5 w-5') + '</span>'; document.body.appendChild(top);
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

    var hd = document.getElementById('site-header'), tk = false;
    function onScroll() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      if (hd) hd.classList.toggle('shadow-slab', y > 20);
      var show = y > 700; ['opacity-100', 'translate-y-0', 'pointer-events-auto'].forEach(function (c) { top.classList.toggle(c, show); }); ['opacity-0', 'translate-y-4', 'pointer-events-none'].forEach(function (c) { top.classList.toggle(c, !show); });
      tk = false;
    }
    window.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

    var tg = document.getElementById('nav-toggle'), sh = document.getElementById('mobile-sheet');
    if (tg && sh) tg.addEventListener('click', function () {
      var open = tg.getAttribute('aria-expanded') === 'true';
      tg.setAttribute('aria-expanded', String(!open)); tg.setAttribute('aria-label', open ? 'Open menu' : 'Close menu'); tg.innerHTML = icon(open ? 'menu' : 'x', 'h-5 w-5');
      sh.classList.toggle('hidden', open);
      if (!open) setTimeout(function () { sh.querySelectorAll('.mobile-item').forEach(function (a) { a.classList.remove('opacity-0', 'translate-y-3'); }); }, 20);
      else sh.querySelectorAll('.mobile-item').forEach(function (a) { a.classList.add('opacity-0', 'translate-y-3'); });
    });
    document.querySelectorAll('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    if (!reduce) document.body.classList.add('motion-safe:animate-fade-in');
    refresh(document);
  }

  window.UI = {
    icon: icon, refresh: refresh, render: render, toast: toast, faq: faq, card: card, marquee: marquee, map: map, directions: directions, eye: eye, cube: cube,
    bdt: bdt, fmtDate: fmtDate, param: param, initials: initials, stars: stars, slots: slots, nextDates: nextDates, recipes: RECIPES,
    get: { service: byKey(S.services, 'id'), blog: byKey(S.blogs, 'slug'), chamber: byKey(S.chambers, 'id') }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
