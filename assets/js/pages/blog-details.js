document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var slug = UI.param('slug');
  var b = slug ? UI.get.blog(slug) : null;
  var D = SITE.doctor;

  if (!b) {
    document.title = 'Article not found | ' + SITE.brand.name;
    $('bd-hero-text').innerHTML = '<span data-ui="eyebrow">Eye health journal</span><h1 data-ui="h1" class="mt-5">Article <span data-ui="accent">not found</span></h1><p data-ui="lead" class="mt-5">Let us point you to something worth reading.</p>';
    UI.refresh($('bd-hero-text'));
    $('bd-notfound').classList.remove('hidden');
    return;
  }

  var idx = SITE.blogs.indexOf(b);
  var prev = SITE.blogs[(idx - 1 + SITE.blogs.length) % SITE.blogs.length];
  var next = SITE.blogs[(idx + 1) % SITE.blogs.length];
  document.title = b.title + ' | ' + SITE.brand.short + ' Eye Journal';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', b.excerpt);

  // Hero
  var role = 'Consultant Ophthalmologist · BMDC ' + D.bmdc;
  UI.render($('bd-hero-text'),
    '<span data-ui="chip" data-reveal>' + b.category + '</span>' +
    '<h1 data-ui="h1" data-reveal class="mt-5">' + b.title + '</h1>' +
    '<p class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium"><span class="inline-flex items-center gap-2"><span data-icon="calendar" class="h-4 w-4"></span>' + UI.fmtDate(b.date) + '</span><span class="inline-flex items-center gap-2"><span data-icon="clock" class="h-4 w-4"></span>' + b.readMin + ' min read</span></p>' +
    '<div class="mt-6 flex items-center gap-4" data-reveal data-delay="100"><div class="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-white bg-brand-50 shadow-key-sm"><div data-img="doctor-cutout" data-fit="contain" data-pos="50% 10%" class="h-full w-full"></div></div><div class="leading-tight"><p class="font-heading text-base font-bold text-white">' + D.name + '</p><p class="mt-1 text-sm">' + role + '</p></div></div>');
  var hero = $('bd-hero');
  hero.insertAdjacentHTML('afterbegin',
    '<div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[46%] items-center justify-center lg:flex"><div data-tilt="10" data-base="rotateY(-18deg) rotateX(6deg)" class="relative aspect-[4/3] w-[80%]"><div data-z="-60" class="absolute inset-0"><div class="h-full w-full translate-x-6 translate-y-6 rounded-2xl bg-brand-800"></div></div><div data-z="-30" class="absolute inset-0"><div class="h-full w-full translate-x-3 translate-y-3 rounded-2xl bg-brand-600"></div></div><div data-img="' + b.image + '" data-eager class="absolute inset-0 rounded-2xl border-4 border-white shadow-slab-dark"></div></div></div>');
  UI.refresh(hero);

  // Article
  var ids = b.sections.map(function (s, i) { return 'sec-' + (i + 1); });
  UI.render($('bd-article'),
    '<p class="text-[18px] font-medium leading-8 text-ink" data-reveal>' + b.excerpt + '</p>' +
    b.sections.map(function (s, i) {
      return '<h2 id="' + ids[i] + '" data-reveal class="mt-10 scroll-mt-28 font-heading text-2xl font-bold text-ink sm:text-[28px]">' + s.h + '</h2><p class="mt-3 text-[18px] leading-8" data-reveal>' + s.p + '</p>';
    }).join(''));

  var tiles = b.takeaways.map(function (t) {
    return '<li class="flex items-start gap-3"><span data-ui="icon-box" class="!h-9 !w-9 shrink-0"><span data-icon="check" class="h-4 w-4"></span></span><span class="pt-1 text-[16px] leading-relaxed text-slate-100">' + t + '</span></li>';
  }).join('');
  var key = function (a, label, dir) {
    return '<a href="blog-details.html?slug=' + a.slug + '" data-ui="slab slab-hover" class="group flex flex-col gap-2 p-5 ' + (dir === 'next' ? 'sm:text-right' : '') + '"><span class="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide opacity-80 ' + (dir === 'next' ? 'sm:justify-end' : '') + '">' + (dir === 'prev' ? '<span data-icon="arrow-left" class="h-4 w-4"></span>' : '') + label + (dir === 'next' ? '<span data-icon="arrow-right" class="h-4 w-4"></span>' : '') + '</span><span class="font-heading text-lg font-bold leading-snug">' + a.title + '</span></a>';
  };
  UI.render($('bd-after'),
    '<div class="rounded-2xl bg-ink p-6 text-white shadow-slab-dark sm:p-8" data-reveal="flip"><h2 class="font-heading text-2xl font-bold !text-white">Key <span class="text-sky">takeaways</span></h2><ul class="mt-5 space-y-4">' + tiles + '</ul></div>' +
    '<div data-ui="slab" class="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8" data-reveal="flip"><div class="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-brand-50 shadow-key-sm"><div data-img="doctor-cutout" data-fit="contain" data-pos="50% 10%" class="h-full w-full"></div></div><div><p class="font-heading text-lg font-bold">Written by ' + D.name + '</p><p class="mt-1 text-sm opacity-80">' + role + '</p><p class="mt-3 text-[15px] leading-relaxed">' + D.bio[0].split(/(?<=\.)\s/).slice(0, 2).join(' ') + '</p><div class="mt-4 flex flex-wrap gap-3"><a href="about.html" data-ui="btn-outline">About the doctor</a><a href="appointment.html" data-ui="btn">Book Appointment</a></div></div></div>' +
    '<nav aria-label="More articles" class="grid gap-5 sm:grid-cols-2">' + key(prev, 'Previous article', 'prev') + key(next, 'Next article', 'next') + '</nav>');

  // TOC
  var tocLinks = b.sections.map(function (s, i) {
    return '<li><a href="#' + ids[i] + '" data-toc="' + ids[i] + '" class="block rounded-lg border-l-4 border-transparent px-3 py-2 text-[15px] font-medium leading-snug transition hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 aria-[current=true]:border-brand-600 aria-[current=true]:bg-brand-100 aria-[current=true]:font-bold aria-[current=true]:text-ink">' + s.h + '</a></li>';
  }).join('');
  UI.render($('bd-toc'), '<div data-ui="slab" class="p-5"><p class="font-heading text-base font-bold">On this page</p><ol class="mt-3 space-y-1">' + tocLinks + '</ol></div>');
  UI.render($('bd-toc-mobile'), '<details data-ui="slab" class="group p-4"><summary class="flex min-h-[44px] cursor-pointer list-none items-center justify-between font-heading font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600">On this page<span data-icon="chevron-down" class="h-5 w-5 transition group-open:rotate-180"></span></summary><ol class="mt-2 space-y-1">' + tocLinks.replace(/data-toc=/g, 'data-toc-m=') + '</ol></details>');

  // Share
  var key2 = 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 ';
  UI.render($('bd-share'),
    '<p class="mb-3 font-heading text-sm font-bold uppercase tracking-wide">Share</p><div class="flex flex-wrap gap-3 lg:flex-col lg:items-start">' +
    '<button type="button" id="bd-copy" data-ui="btn-outline" class="' + key2 + '!px-4"><span data-icon="link" class="h-4 w-4"></span>Copy link</button>' +
    '<a id="bd-fb" target="_blank" rel="noopener" data-ui="btn-outline" class="' + key2 + '!px-4" aria-label="Share on Facebook"><span data-icon="facebook" class="h-4 w-4"></span>Facebook</a>' +
    '<a id="bd-li" target="_blank" rel="noopener" data-ui="btn-outline" class="' + key2 + '!px-4" aria-label="Share on LinkedIn"><span data-icon="linkedin" class="h-4 w-4"></span>LinkedIn</a></div>');
  var here = encodeURIComponent(location.href);
  $('bd-fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + here;
  $('bd-li').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + here;
  $('bd-copy').addEventListener('click', function () {
    try {
      navigator.clipboard.writeText(location.href).then(function () { UI.toast('Link copied', 'success'); }, function () { UI.toast('Could not copy the link', 'error'); });
    } catch (e) { UI.toast('Could not copy the link', 'error'); }
  });

  // Keep reading
  var others = SITE.blogs.filter(function (x) { return x !== b; });
  var rel = others.filter(function (x) { return x.category === b.category; }).concat(others.filter(function (x) { return x.category !== b.category; })).slice(0, 3);
  UI.render($('bd-more-grid'), rel.map(function (x) { return '<div>' + UI.card.blog(x) + '</div>'; }).join(''));
  $('bd-more').classList.remove('hidden');

  var lay = $('bd-layout'); lay.classList.remove('hidden'); lay.classList.add('grid');

  // Scroll spy + smooth scroll
  var links = document.querySelectorAll('[data-toc],[data-toc-m]');
  function setActive(id) {
    links.forEach(function (a) { var on = (a.dataset.toc || a.dataset.tocM) === id; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      setActive(t.id);
    });
  });
  setActive(ids[0]);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-20% 0px -65% 0px' });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
});
