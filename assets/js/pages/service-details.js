document.addEventListener('DOMContentLoaded', function () {
  var id = UI.param('id'), s = id ? UI.get.service(id) : null;
  var hero = document.getElementById('sd-hero'), root = document.getElementById('sd-root');
  var C = SITE.contact, D = SITE.doctor;

  if (!s) {
    UI.render(root, '<section data-ui="section section-white"><div data-ui="container"><div data-ui="slab" class="mx-auto max-w-xl p-8 text-center"><span data-ui="icon-box" class="mx-auto"><span data-icon="search" class="h-6 w-6"></span></span><h2 data-ui="h2" class="mt-5">We could not find that service</h2><p class="mt-3">The link may be out of date. Browse all six services to find the care you need.</p><a href="services.html" data-ui="btn" class="mt-6">View all services</a></div></div></section>');
    document.title = 'Service not found | Dr. Arif Mahmud, Ophthalmologist';
    return;
  }
  document.title = s.title + ' | Dr. Arif Mahmud, Ophthalmologist';
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', s.short);

  UI.render(hero, '<div data-ui="container"><div class="max-w-2xl lg:max-w-[52%]"><span data-ui="eyebrow" data-reveal>' + s.group + '</span><h1 data-ui="h1" data-reveal class="mt-5">' + s.title + '</h1><p data-ui="lead" data-reveal class="mt-5">' + s.short + '</p><div data-reveal class="mt-6 flex flex-wrap gap-2"><span data-ui="chip"><span data-icon="clock" class="h-3.5 w-3.5"></span>' + s.duration + '</span><span data-ui="chip">From ' + UI.bdt(s.from) + '</span><span data-ui="chip">' + s.bestFor + '</span></div><div data-reveal class="mt-8 flex flex-wrap gap-3"><a href="appointment.html?service=' + s.id + '" data-ui="btn-light">Book this service <span data-icon="arrow-right" class="h-4 w-4"></span></a><a href="tel:' + C.phoneHref.replace('tel:', '') + '" data-ui="btn-outline"><span data-icon="phone" class="h-4 w-4"></span>Call ' + C.phone + '</a></div></div></div>' +
    '<div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[46%] items-center justify-center lg:flex"><div data-tilt="10" data-base="rotateY(-18deg) rotateX(6deg)" class="relative aspect-[4/3] w-[80%]"><div class="absolute inset-0 translate-x-6 translate-y-6 rounded-2xl bg-brand-800" data-z="-60"></div><div class="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-brand-600" data-z="-30"></div><div data-img="' + s.image + '" data-eager class="absolute inset-0 rounded-2xl border-4 border-white shadow-slab-dark"></div></div></div>');

  var feats = s.features.map(function (f, i) {
    return '<div data-ui="slab" data-reveal="flip" data-delay="' + (i * 80) + '" class="flex items-start gap-3 p-4"><span data-ui="icon-box" class="!h-10 !w-10"><span data-icon="check" class="h-5 w-5"></span></span><p class="pt-1.5 font-heading text-[15px] font-bold">' + f + '</p></div>';
  }).join('');
  var steps = s.steps.map(function (t, i) {
    return '<li data-reveal="up" data-delay="' + (i * 80) + '" class="relative flex gap-4 pb-6 last:pb-0">' + (i < s.steps.length - 1 ? '<span aria-hidden="true" class="absolute left-[27px] top-14 h-[calc(100%-3rem)] border-l-4 border-dashed border-brand-600"></span>' : '') + '<span class="relative z-[1] grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-600 font-heading text-xl font-bold text-white shadow-key-sm"><span data-icon="check" class="h-6 w-6"></span></span><div data-ui="slab" class="flex-1 p-4"><p class="text-[15px] leading-relaxed">' + t + '</p></div></li>';
  }).join('');
  var chambers = SITE.chambers.map(function (c) {
    return '<a href="appointment.html?chamber=' + c.id + '&service=' + s.id + '" class="group flex items-center justify-between gap-3 rounded-xl border-2 border-edge bg-mist p-3 transition hover:-translate-y-0.5 hover:border-brand-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"><span><span class="block font-heading text-sm font-bold text-ink">' + c.city + ' · ' + c.area + '</span><span class="block text-xs">' + c.days.join(', ') + '</span></span><span data-icon="arrow-right" class="h-4 w-4 shrink-0 text-brand-600 transition group-hover:translate-x-1"></span></a>';
  }).join('');

  UI.render(root,
    '<section data-ui="section section-white"><div data-ui="container"><div class="grid gap-10 lg:grid-cols-12">' +
    '<div class="space-y-12 lg:col-span-8">' +
      '<div data-reveal="up"><span data-ui="eyebrow">Overview</span><h2 data-ui="h2" class="mt-4">About this <span data-ui="accent">treatment</span></h2><p class="mt-4 text-[17px] leading-relaxed">' + s.overview + '</p><div data-ui="slab" class="mt-6 flex items-start gap-4 p-5"><span data-ui="icon-box"><span data-icon="user" class="h-6 w-6"></span></span><div><p class="font-heading text-sm font-bold uppercase tracking-wider">Best for</p><p class="mt-1 font-heading text-lg font-bold text-ink">' + s.bestFor + '</p></div></div></div>' +
      '<div><h2 data-ui="h2" data-reveal="up">What’s <span data-ui="accent">included</span></h2><div class="mt-6 grid gap-4 sm:grid-cols-2">' + feats + '</div></div>' +
      '<div><h2 data-ui="h2" data-reveal="up">Your treatment <span data-ui="accent">journey</span></h2><ol class="mt-6">' + steps + '</ol></div>' +
      '<div><h2 data-ui="h2" data-reveal="up">Common <span data-ui="accent">questions</span></h2><div id="sd-faq" class="mt-6 space-y-3"></div></div>' +
    '</div>' +
    '<aside class="lg:sticky lg:top-28 lg:col-span-4 lg:self-start" aria-label="Book this service"><div data-ui="slab" data-reveal="right" class="overflow-hidden">' +
      '<div class="bg-ink px-6 py-5 text-white"><p class="text-xs font-bold uppercase tracking-widest text-brand-200">Starting from</p><p class="font-heading text-3xl font-bold">' + UI.bdt(s.from) + '</p></div>' +
      '<div class="space-y-4 p-6"><p class="flex items-center gap-2 text-[15px] font-semibold"><span data-icon="clock" class="h-4 w-4 text-brand-600"></span>' + s.duration + '</p><div class="space-y-2">' + chambers + '</div>' +
      '<a href="tel:' + C.phoneHref.replace('tel:', '') + '" data-ui="btn" class="w-full"><span data-icon="phone" class="h-4 w-4"></span>Call ' + C.phone + '</a>' +
      '<div class="flex items-center gap-3 border-t-2 border-dashed border-edge pt-4"><div class="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-brand-50"><div data-img="doctor-cutout" data-fit="contain" data-pos="50% 15%" class="h-full w-full"></div></div><div><p class="font-heading text-sm font-bold text-ink">' + D.name + '</p><p class="text-xs">' + D.bmdc + '</p></div></div></div>' +
    '</div></aside></div></div></section>' +
    '<section data-ui="section section-mist"><div data-ui="container"><div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-reveal="left"><div><span data-ui="eyebrow">More services</span><h2 data-ui="h2" class="mt-4">Other care you may <span data-ui="accent">need</span></h2></div><a href="services.html" data-ui="btn-outline">View all services <span data-icon="arrow-right" class="h-4 w-4"></span></a></div><div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">' +
      SITE.services.filter(function (x) { return x.id !== s.id; }).slice(0, 3).map(function (x) { return UI.card.service(x); }).join('') + '</div></div></section>');

  UI.faq(document.getElementById('sd-faq'), SITE.faqs.filter(function (f) { return f.cat === 'Treatments'; }).slice(0, 3), { open: 0 });
});
