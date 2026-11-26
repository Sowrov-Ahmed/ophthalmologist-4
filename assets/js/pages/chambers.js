/* Chambers page: expanding accordion, week-at-a-glance, tips, hero cube */
document.addEventListener('DOMContentLoaded', function () {
  var chambers = SITE.chambers;
  var DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var FULL = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  var IDX = [6, 0, 1, 2, 3, 4, 5];
  var tel = function (p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); };

  /* hero */
  var call = document.getElementById('hero-call');
  if (call) { call.setAttribute('href', SITE.contact.phoneHref); }

  /* accordion */
  var host = document.getElementById('chamber-accordion');
  var btnBase = 'flex w-full items-center justify-between gap-3 p-5 text-left outline-none focus-visible:ring-4 focus-visible:ring-brand-600/60 lg:group-data-[active=false]:h-full lg:group-data-[active=false]:flex-col lg:group-data-[active=false]:items-center lg:group-data-[active=false]:justify-between';
  function pills(c) {
    return DAYS.map(function (d) {
      var on = c.days.indexOf(d) > -1;
      return '<span class="grid h-9 w-11 place-items-center rounded-md text-xs font-bold ' + (on ? 'bg-brand-600 text-white shadow-key-sm' : 'bg-slate-100 text-slate-600') + '">' + d + '</span>';
    }).join('');
  }
  function panel(c) {
    var chips = c.facilities.map(function (f) { return '<span data-ui="chip">' + f + '</span>'; }).join('');
    return '<article id="' + c.id + '" data-active="false" data-ui="slab" class="group relative flex min-w-0 scroll-mt-28 flex-col overflow-hidden transition-[flex-grow] duration-500 ease-out lg:flex-1 lg:data-[active=true]:flex-[3]">' +
      '<h3 class="m-0"><button type="button" id="' + c.id + '-btn" aria-expanded="false" aria-controls="' + c.id + '-body" class="' + btnBase + '">' +
        '<span class="min-w-0 lg:group-data-[active=false]:hidden"><span data-ui="chip">' + c.city + ' · ' + c.area + '</span><span class="mt-2 block font-heading text-lg font-bold text-ink">' + c.name + '</span></span>' +
        '<span class="hidden items-center gap-5 lg:group-data-[active=false]:flex lg:group-data-[active=false]:flex-1 lg:group-data-[active=false]:flex-col lg:group-data-[active=false]:justify-center" aria-hidden="true">' +
          '<span class="rotate-180 font-heading text-xl font-bold text-ink [writing-mode:vertical-rl]">' + c.city + ' · ' + c.area + '</span>' +
          '<span class="rotate-180 text-sm font-semibold [writing-mode:vertical-rl]">' + c.hoursLabel + '</span>' +
        '</span>' +
        '<span class="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 font-heading text-sm font-bold text-white shadow-key-sm transition group-data-[active=true]:bg-brand-700">' +
          '<span class="group-data-[active=true]:hidden">Open</span><span class="hidden group-data-[active=true]:inline">Close</span>' +
          '<span data-icon="chevron-down" class="h-4 w-4 transition-transform duration-300 group-data-[active=true]:rotate-180"></span>' +
        '</span>' +
      '</button></h3>' +
      '<div id="' + c.id + '-body" role="region" aria-labelledby="' + c.id + '-btn" class="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 group-data-[active=true]:grid-rows-[1fr] group-data-[active=true]:opacity-100 lg:flex-1">' +
        '<div class="min-h-0 overflow-hidden lg:flex lg:flex-col"><div class="flex flex-col gap-5 p-5 pt-0 lg:min-h-0 lg:min-w-[40rem] lg:flex-1 lg:flex-row">' +
          '<div data-map class="min-h-[18rem] overflow-hidden rounded-xl bg-brand-50 lg:w-[42%] lg:shrink-0"></div>' +
          '<div class="min-w-0 flex-1 lg:overflow-y-auto lg:pr-1">' +
            '<p class="text-[15px] leading-relaxed">' + c.address + '</p>' +
            '<a href="' + tel(c.phone) + '" class="mt-2 inline-flex min-h-[44px] items-center gap-2 font-heading font-bold text-brand-700 underline-offset-4 hover:underline"><span data-icon="phone" class="h-4 w-4"></span>' + c.phone + '</a>' +
            '<div class="mt-2 flex flex-wrap gap-2" aria-label="Working days">' + pills(c) + '</div>' +
            '<p class="mt-4 flex items-center gap-2 text-sm font-semibold"><span data-icon="clock" class="h-4 w-4 text-brand-600"></span>' + c.hoursLabel + '</p>' +
            '<p class="mt-2 text-sm">Consultation <strong class="font-heading text-ink">' + UI.bdt(c.fee) + '</strong> · Follow-up <strong class="font-heading text-ink">' + UI.bdt(c.followUp) + '</strong></p>' +
            '<div class="mt-4 flex flex-wrap gap-2">' + chips + '</div>' +
            '<div class="mt-5 flex flex-wrap gap-3">' +
              '<a href="appointment.html?chamber=' + c.id + '" data-ui="btn">Book here</a>' +
              '<a href="' + UI.directions(c) + '" target="_blank" rel="noopener" data-ui="btn-outline">Get directions</a>' +
              '<a href="' + tel(c.phone) + '" data-ui="btn-outline">Call</a>' +
            '</div>' +
          '</div>' +
        '</div></div>' +
      '</div>' +
    '</article>';
  }
  UI.render(host, chambers.map(panel).join(''));

  var panels = Array.prototype.slice.call(host.querySelectorAll('article'));
  function setActive(id, opts) {
    opts = opts || {};
    var found = !id;
    panels.forEach(function (p) {
      var on = p.id === id;
      if (on) { found = true; }
      p.setAttribute('data-active', on ? 'true' : 'false');
      p.querySelector('button').setAttribute('aria-expanded', on ? 'true' : 'false');
      var body = p.querySelector('[role="region"]');
      if (on) { body.removeAttribute('inert'); } else { body.setAttribute('inert', ''); }
      if (on) {
        var slot = p.querySelector('[data-map]');
        if (!slot.getAttribute('data-loaded')) {
          var c = UI.get.chamber(id);
          slot.innerHTML = UI.map(c, 'h-full min-h-[22rem] w-full border-0');
          slot.setAttribute('data-loaded', '1');
        }
      }
    });
    if (!found) { return; }
    if (opts.hash && history.replaceState) { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); }
    if (!id) { return; }
    if (opts.scroll && window.matchMedia('(max-width: 1023px)').matches) {
      setTimeout(function () { document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 120);
    }
  }
  panels.forEach(function (p) {
    p.querySelector('button').addEventListener('click', function () { setActive(p.getAttribute('data-active') === 'true' ? '' : p.id, { hash: true, scroll: true }); });
  });
  var heads = panels.map(function (p) { return p.querySelector('button'); });
  host.addEventListener('keydown', function (e) {
    var i = heads.indexOf(document.activeElement);
    if (i < 0) { return; }
    var n = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { n = (i + 1) % heads.length; }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { n = (i - 1 + heads.length) % heads.length; }
    else if (e.key === 'Home') { n = 0; }
    else if (e.key === 'End') { n = heads.length - 1; }
    if (n !== null) { e.preventDefault(); heads[n].focus(); }
  });
  function fromHash() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    var ok = chambers.some(function (c) { return c.id === id; });
    return ok ? id : null;
  }
  var first = fromHash() || (chambers.filter(function (c) { return c.primary; })[0] || chambers[0]).id;
  setActive(first, {});
  window.addEventListener('hashchange', function () { var id = fromHash(); if (id) { setActive(id, { scroll: true }); } });

  /* week at a glance */
  var weekHost = document.getElementById('week-row');
  var today = new Date().getDay();
  var keys = DAYS.map(function (d, i) {
    var js = IDX[i];
    var isToday = js === today;
    var here = chambers.filter(function (c) { return c.dayIdx.indexOf(js) > -1; });
    var badges = here.length ? here.map(function (c) {
      return '<li class="rounded-md bg-brand-700 px-2.5 py-1.5 text-white"><span class="block font-heading text-xs font-bold">' + c.city + '</span><span class="block text-xs">' + c.hoursLabel + '</span></li>';
    }).join('') : '<li class="text-sm text-slate-300">' + (js === 5 ? 'Closed' : 'No chamber hours') + '</li>';
    var cls = isToday ? 'bg-ink shadow-inset ring-2 ring-brand-600 translate-y-1' : 'bg-ink-800 shadow-slab-dark';
    return '<div data-reveal="flip" data-delay="' + (i * 60) + '" class="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-auto"><div class="h-full rounded-2xl p-4 text-white transition ' + cls + '"' + (isToday ? ' aria-current="date"' : '') + '>' +
      '<div class="flex items-center justify-between gap-2"><p class="font-heading text-xl font-bold text-white">' + d + '</p>' +
      (isToday ? '<span class="inline-flex items-center gap-1.5 text-xs font-bold text-white"><span class="h-2.5 w-2.5 rounded-full bg-sky motion-safe:animate-pulse-ring"></span>Today</span>' : '') + '</div>' +
      '<p class="text-xs text-slate-300">' + FULL[i] + '</p><ul class="mt-4 space-y-2">' + badges + '</ul></div></div>';
  }).join('');
  UI.render(weekHost,
    '<div data-scroller><div class="mb-4 flex justify-end gap-2 lg:hidden">' +
    '<button type="button" data-prev aria-label="Previous days" data-ui="btn-light" class="!min-h-[44px] !px-4"><span data-icon="arrow-left" class="h-4 w-4"></span></button>' +
    '<button type="button" data-next aria-label="Next days" data-ui="btn-light" class="!min-h-[44px] !px-4"><span data-icon="arrow-right" class="h-4 w-4"></span></button></div>' +
    '<div data-track class="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 pt-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0">' + keys + '</div></div>');

  /* tips */
  var tips = [
    { i: 'glasses', t: 'Bring your glasses', d: 'Carry current glasses, lenses and any earlier eye reports.' },
    { i: 'clock', t: 'Arrive 10 minutes early', d: 'Time for registration and pre-checks before you see the doctor.' },
    { i: 'users', t: 'Bring an escort', d: 'Dilating drops blur vision for hours, so come with someone.' },
    { i: 'drop', t: 'Carry diabetes reports', d: 'HbA1c and recent blood sugar results help plan your retina care.' }
  ];
  UI.render(document.getElementById('tips'), tips.map(function (x, n) {
    return '<div data-ui="slab slab-hover" data-card3d data-reveal="flip" data-delay="' + (n * 80) + '" class="p-5"><span data-ui="icon-box" data-depth="30"><span data-icon="' + x.i + '" class="h-5 w-5"></span></span><h3 class="mt-4 font-heading text-lg font-bold text-ink">' + x.t + '</h3><p class="mt-1 text-sm leading-relaxed">' + x.d + '</p></div>';
  }).join(''));
});
