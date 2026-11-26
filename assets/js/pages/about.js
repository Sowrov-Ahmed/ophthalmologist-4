document.addEventListener('DOMContentLoaded', function () {
  var D = SITE.doctor, $ = function (id) { return document.getElementById(id); };
  var lead = $('about-lead'); if (lead) lead.textContent = D.summary;
  $('bmdc').textContent = D.bmdc;
  $('cta-call').innerHTML = UI.icon('phone', 'h-4 w-4') + ' ' + SITE.contact.phone;
  $('cta-call').href = SITE.contact.phoneHref;

  // Profile
  $('bio').innerHTML = D.bio.map(function (p) { return '<p>' + p + '</p>'; }).join('');
  UI.render($('philosophy'), D.philosophy.map(function (p, i) {
    return '<div data-ui="slab slab-hover" data-card3d data-reveal="flip" data-delay="' + (i * 100) + '" class="p-5"><span data-ui="icon-box" data-depth="30"><span data-icon="' + p.icon + '" class="h-6 w-6"></span></span><h3 class="mt-4 font-heading text-lg font-bold">' + p.title + '</h3><p class="mt-2 text-[15px] leading-relaxed">' + p.text + '</p></div>';
  }).join(''));
  UI.render($('cube'), UI.cube([
    { value: D.years + '+', label: 'Years' },
    { value: Math.round(D.patients / 1000) + 'k+', label: 'Patients' },
    { value: (D.surgeries / 1000).toFixed(1) + 'k+', label: 'Surgeries' },
    { value: D.rating.toFixed(1), label: 'Rating' }
  ], 140));
  var stats = [[D.years, '+', 0, 'Years of practice'], [D.patients, '+', 0, 'Patients treated'], [D.surgeries, '+', 0, 'Surgeries performed'], [D.rating, '', 1, 'Patient rating']];
  UI.render($('stats'), stats.map(function (s, i) {
    return '<div data-ui="slab slab-hover" data-card3d data-reveal="flip" data-delay="' + (i * 80) + '" class="p-4 text-center"><p class="font-heading text-3xl font-bold text-brand-700"><span data-count="' + s[0] + '" data-suffix="' + s[1] + '" data-decimals="' + s[2] + '">0</span></p><p class="mt-1 text-sm">' + s[3] + '</p></div>';
  }).join(''));

  // Journey staircase
  UI.render($('stair-list'), D.timeline.map(function (t, i) {
    return '<li data-reveal="up" data-delay="' + (i * 120) + '" class="lg:mt-[var(--step)]" style="--step:' + (i * 2) + 'rem"><div data-ui="slab" class="h-full p-5"><p class="font-heading text-4xl font-bold text-white">' + t.year + '</p><h3 class="mt-3 font-heading text-lg font-bold">' + t.title + '</h3><p class="mt-1 text-[15px] opacity-80">' + t.place + '</p></div></li>';
  }).join(''));
  var line = $('stair-line');
  if (line && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { line.classList.remove('scale-x-0'); line.classList.add('scale-x-100'); o.disconnect(); } });
    }, { threshold: 0.3 }).observe($('stairs'));
  } else if (line) { line.classList.remove('scale-x-0'); }

  // Approach: three raised 3D steps joined by a path; copy is always visible (no hidden flip side)
  var APP = [
    { icon: 'search', points: ['High-resolution OCT and retina imaging', 'A careful history before any test', 'Findings explained the same day'] },
    { icon: 'message', points: ['You see your own scans on screen', 'Every option in plain Bangla or English', 'No decision is rushed'] },
    { icon: 'heart', points: ['Scheduled reviews after treatment', 'A direct line to the chamber', 'Recovery checked until you are clear'] }
  ];
  UI.render($('approach'), D.approach.map(function (a, i) {
    var x = APP[i % APP.length];
    var pts = x.points.map(function (t) { return '<li class="flex items-start gap-2.5 text-[15px] leading-snug"><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><span data-icon="check" class="h-3 w-3"></span></span><span>' + t + '</span></li>'; }).join('');
    return '<li data-reveal="flip" data-delay="' + (i * 140) + '" class="relative"><div data-ui="slab slab-hover" data-card3d="8" class="h-full overflow-visible p-7 pt-14">' +
      '<span data-depth="46" class="absolute -top-8 left-7 grid h-16 w-16 place-items-center rounded-2xl bg-brand-600 text-white shadow-key"><span data-icon="' + x.icon + '" class="h-7 w-7"></span></span>' +
      '<span aria-hidden="true" class="pointer-events-none absolute right-5 top-5 h-20 w-20 text-brand-100"><span data-icon="' + x.icon + '" class="h-full w-full"></span></span>' +
      '<span data-ui="chip">' + a.tag + '</span>' +
      '<h3 class="mt-3 font-heading text-2xl font-bold text-ink">' + a.title + '</h3>' +
      '<p class="mt-3 text-[15px] leading-relaxed">' + a.text + '</p>' +
      '<ul class="mt-5 space-y-3 border-t border-edge pt-5 text-copy">' + pts + '</ul></div></li>';
  }).join(''));
  var adot = $('approach-dot');
  if (adot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var at0 = null;
    (function tick(ts) { if (at0 === null) at0 = ts; adot.style.left = (16.6 + (((ts - at0) % 6000) / 6000) * 66.8) + '%'; requestAnimationFrame(tick); })(0);
  }

  // Technology, memberships, awards
  var icons = ['retina', 'eye', 'pulse', 'search', 'sparkles'];
  UI.render($('tech'), D.technology.map(function (t, i) {
    return '<li data-ui="slab slab-hover" data-card3d data-reveal="flip" data-delay="' + (i * 70) + '" class="flex items-center gap-4 p-4' + (i === D.technology.length - 1 ? ' sm:col-span-2' : '') + '"><span data-ui="icon-box"><span data-icon="' + icons[i % icons.length] + '" class="h-6 w-6"></span></span><span class="font-heading text-[15px] font-bold">' + t + '</span></li>';
  }).join(''));
  UI.render($('members'), D.memberships.map(function (m) { return '<li data-ui="chip" class="!inline-flex">' + m + '</li>'; }).join(''));
  UI.render($('awards'), D.awards.map(function (a) {
    return '<li data-ui="slab slab-hover" data-card3d class="flex items-start gap-4 p-5"><span data-ui="icon-box"><span data-icon="award" class="h-6 w-6"></span></span><span class="font-heading text-[15px] font-bold leading-snug">' + a + '</span></li>';
  }).join(''));
});
