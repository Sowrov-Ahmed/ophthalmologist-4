document.addEventListener('DOMContentLoaded', function () {
  var list = SITE.services;
  var groups = ['All'];
  list.forEach(function (s) { if (groups.indexOf(s.group) < 0) groups.push(s.group); });
  var tabs = document.getElementById('svc-tabs');
  var grid = document.getElementById('svc-grid');
  var count = document.getElementById('svc-count');
  var current = 'All';

  function n(g) { return g === 'All' ? list.length : list.filter(function (s) { return s.group === g; }).length; }

  function drawTabs() {
    UI.render(tabs, groups.map(function (g) {
      var on = g === current;
      return '<button type="button" role="tab" id="tab-' + groups.indexOf(g) + '" data-group="' + g + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" class="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-heading text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ' +
        (on ? 'bg-brand-700 text-white shadow-inset translate-y-1' : 'bg-white text-ink shadow-[0_4px_0_#CBD8F6] border border-edge hover:-translate-y-0.5 hover:bg-brand-50') + '">' + g +
        '<span class="rounded-md px-2 py-0.5 text-xs ' + (on ? 'bg-white text-brand-700' : 'bg-brand-50 text-brand-700') + '">' + n(g) + '</span></button>';
    }).join(''));
  }

  function drawGrid(animate) {
    var items = current === 'All' ? list : list.filter(function (s) { return s.group === current; });
    UI.render(grid, items.map(function (s) { return UI.card.service(s); }).join(''));
    count.textContent = 'Showing ' + items.length + (items.length === 1 ? ' service' : ' services') + (current === 'All' ? '' : ' in ' + current);
    grid.setAttribute('aria-labelledby', 'tab-' + groups.indexOf(current));
  }

  function select(g, focus) {
    current = g; drawTabs(); drawGrid();
    if (focus) { var b = tabs.querySelector('[aria-selected="true"]'); if (b) b.focus(); }
  }

  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-group]'); if (b) select(b.getAttribute('data-group'), true);
  });
  tabs.addEventListener('keydown', function (e) {
    var i = groups.indexOf(current), k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') i = (i + 1) % groups.length;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') i = (i - 1 + groups.length) % groups.length;
    else if (k === 'Home') i = 0;
    else if (k === 'End') i = groups.length - 1;
    else return;
    e.preventDefault(); select(groups[i], true);
  });
  drawTabs(); drawGrid();

  // How it works
  var steps = [
    { icon: 'calendar', t: 'Book', d: 'Choose a chamber and a time that suits you, online or by phone.' },
    { icon: 'eye', t: 'Examine', d: 'A full dilated examination with advanced scans, explained in plain words.' },
    { icon: 'file', t: 'Plan', d: 'Dr. Arif agrees a clear treatment plan and a written fee estimate with you.' },
    { icon: 'heart', t: 'Follow-up', d: 'Scheduled reviews and a direct line to the chamber after treatment.' }
  ];
  UI.render(document.getElementById('steps'), steps.map(function (s, i) {
    return '<li data-reveal="flip" data-delay="' + (i * 100) + '"><div data-ui="slab slab-hover" data-card3d class="relative h-full p-6 pt-10"><span data-depth="40" class="absolute -top-6 left-6 grid h-14 w-14 place-items-center rounded-xl bg-brand-600 text-white shadow-key-sm"><span data-icon="' + s.icon + '" class="h-6 w-6"></span></span><h3 data-ui="h3" class="mt-2">' + s.t + '</h3><p class="mt-2 text-[15px] leading-relaxed">' + s.d + '</p></div></li>';
  }).join(''));

  // travelling dot
  var dot = document.getElementById('path-dot');
  if (dot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var t0 = null;
    (function tick(ts) {
      if (t0 === null) t0 = ts;
      var p = ((ts - t0) % 6000) / 6000;
      dot.style.left = (12.5 + p * 75) + '%';
      requestAnimationFrame(tick);
    })(0);
  }

  // Why Drishti
  var why = [
    ['Surgeon-led care', 'Every examination and operation is done by Dr. Arif personally.'],
    ['Modern diagnostics', 'OCT, visual fields and digital retina imaging in every main chamber.'],
    ['Clear, honest fees', 'Fees are explained upfront with no surprises at the counter.'],
    ['Three cities, one standard', 'Gulshan, Agrabad and Zindabazar follow the same protocols.']
  ];
  UI.render(document.getElementById('why-list'), why.map(function (w, i) {
    return '<li data-reveal="right" data-delay="' + (i * 80) + '" class="flex items-start gap-4"><span data-ui="icon-box" class="!h-11 !w-11"><span data-icon="check" class="h-5 w-5"></span></span><div><h3 data-ui="h3" class="!text-lg">' + w[0] + '</h3><p class="mt-1 text-[15px] leading-relaxed">' + w[1] + '</p></div></li>';
  }).join(''));
  UI.render(document.getElementById('why-cube'), UI.cube([
    { value: '14+', label: 'Years' }, { value: '19k+', label: 'Patients' },
    { value: '7.8k+', label: 'Surgeries' }, { value: '4.9', label: 'Rating' }
  ], 150));
});
