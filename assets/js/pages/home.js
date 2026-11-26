document.addEventListener('DOMContentLoaded', function () {
  var S = SITE, d = S.doctor;
  var $ = function (id) { return document.getElementById(id); };
  var small = window.matchMedia('(max-width: 639px)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero 3D parts ---------- */
  UI.render($('hero-eye'), UI.eye(small ? 110 : 150));
  UI.render($('hero-cube'), UI.cube([
    { value: '14+', label: 'Years' }, { value: '19k+', label: 'Patients' },
    { value: '7.8k+', label: 'Surgeries' }, { value: '4.9', label: 'Rating' }
  ], small ? 90 : 120));

  /* ---------- Ticker ---------- */
  var words = ['Cataract', 'Retina', 'Glaucoma', 'LASIK', 'Children’s Eyes', 'BMDC Registered', 'Same-day Prescription'];
  UI.marquee($('ticker'), words.map(function (w) {
    return '<span class="flex shrink-0 items-center gap-6 font-heading text-lg font-bold text-white"><span>' + w + '</span><span aria-hidden="true" class="h-2.5 w-2.5 rotate-45 bg-white"></span></span>';
  }));

  /* ---------- About ---------- */
  $('about-bio').textContent = d.bio[0];
  UI.render($('about-philosophy'), d.philosophy.map(function (p, i) {
    return '<li data-reveal="up" data-delay="' + (i * 100) + '" class="flex items-start gap-4"><span data-ui="icon-box" class="h-11 w-11 shrink-0"><span data-icon="' + p.icon + '" class="h-5 w-5"></span></span><span><span class="block font-heading font-bold">' + p.title + '</span><span class="block text-[15px] leading-relaxed opacity-80">' + p.text + '</span></span></li>';
  }).join(''));
  var stats = [
    { n: 14, s: '+', l: 'Years', dec: 0 }, { n: 19000, s: '+', l: 'Patients', dec: 0 },
    { n: 7800, s: '+', l: 'Surgeries', dec: 0 }, { n: 4.9, s: '', l: 'Rating', dec: 1 }
  ];
  UI.render($('about-stats'), stats.map(function (s, i) {
    return '<div data-ui="slab" data-reveal="flip" data-delay="' + (i * 100) + '" class="px-3 py-4 text-center"><span class="block font-heading text-2xl font-bold sm:text-3xl" data-count="' + s.n + '" data-suffix="' + s.s + '" data-decimals="' + s.dec + '">' + s.n + s.s + '</span><span class="block text-xs font-semibold opacity-80">' + s.l + '</span></div>';
  }).join(''));

  function steps(list) {
    return list.map(function (x, i) {
      var last = i === list.length - 1;
      return '<li data-reveal="up" data-delay="' + (i * 100) + '" class="relative pl-9 ' + (last ? '' : 'pb-7') + '">' +
        (last ? '' : '<span aria-hidden="true" class="absolute left-[9px] top-5 bottom-0 w-0.5 bg-edge"></span>') +
        '<span aria-hidden="true" class="absolute left-0 top-1 h-5 w-5 rounded-md bg-brand-600 shadow-[0_3px_0_#2D47B5]"></span>' +
        '<span class="block text-xs font-bold uppercase tracking-wide opacity-80">' + x.period + '</span>' +
        '<span class="block font-heading font-bold">' + x.title + '</span>' +
        '<span class="block text-[15px] opacity-80">' + x.place + '</span></li>';
    }).join('');
  }
  UI.render($('about-exp'), steps(d.experience));
  UI.render($('about-edu'), steps(d.education));

  /* ---------- Services ---------- */
  var feat = S.services.filter(function (s) { return s.featured; }).slice(0, 3);
  UI.render($('services-grid'), feat.map(function (s, i) {
    return '<div data-delay="' + (i * 120) + '" class="h-full">' + UI.card.service(s) + '</div>';
  }).join('') +
    '<a href="services.html" data-reveal="flip" data-delay="360" class="group flex min-h-[16rem] flex-col justify-between rounded-2xl bg-ink p-7 text-white shadow-[0_8px_0_#223A92] transition duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand-600">' +
    '<span data-ui="icon-box" class="h-12 w-12"><span data-icon="eye" class="h-6 w-6"></span></span>' +
    '<span><span class="block font-heading text-2xl font-bold">See all ' + S.services.length + ' services</span><span class="mt-2 block text-sm text-slate-300">Diagnosis, surgery and children’s care.</span></span>' +
    '<span class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-[0_4px_0_#2D47B5] transition group-hover:translate-x-1"><span data-icon="arrow-right" class="h-5 w-5"></span></span></a>');

  /* ---------- Booking ---------- */
  var selC = $('bk-chamber'), selD = $('bk-date'), selR = $('bk-reason'), err = $('bk-error');
  var phoneRe = /^(?:\+?88)?01[3-9]\d{8}$/;
  var reasons = [
    ['New consultation', 'comprehensive-eye-exam'], ['Follow-up visit', ''], ['Cataract assessment', 'cataract-surgery'],
    ['Diabetic eye check', 'retina-diabetic-eye-care'], ['Laser vision enquiry', 'lasik-refractive-surgery'],
    ['Children’s eye check', 'pediatric-eye-care'], ['Report review', '']
  ];
  var cur = (S.chambers.filter(function (c) { return c.primary; })[0] || S.chambers[0]).id;
  selC.innerHTML = S.chambers.map(function (c) { return '<option value="' + c.id + '">' + c.name + ' — ' + c.city + '</option>'; }).join('');
  selR.innerHTML = reasons.map(function (r, i) { return '<option value="' + i + '">' + r[0] + '</option>'; }).join('');

  function keyClass(on) {
    return 'flex min-h-[44px] flex-col rounded-xl border-2 p-3 text-left transition duration-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white ' +
      (on ? 'translate-y-1 border-white bg-white text-ink shadow-none' : 'border-brand-600 bg-ink-800 text-white shadow-[0_5px_0_#2D47B5] hover:-translate-y-0.5');
  }
  function paint() {
    var c = UI.get.chamber(cur);
    selC.value = cur;
    selD.innerHTML = UI.nextDates(c, 6).map(function (x) { return '<option value="' + x.iso + '">' + x.label + '</option>'; }).join('');
    UI.render($('bk-map'), UI.map(c, 'h-80 w-full border-0'));
    UI.render($('bk-keys'), S.chambers.map(function (x) {
      var on = x.id === cur;
      return '<button type="button" data-ch="' + x.id + '" aria-pressed="' + on + '" class="' + keyClass(on) + '"><span class="font-heading font-bold">' + x.city + '</span><span class="text-xs font-semibold ' + (on ? 'text-copy' : 'text-slate-300') + '">' + x.days.join(' · ') + '</span><span class="text-xs font-semibold ' + (on ? 'text-copy' : 'text-slate-300') + '">' + x.hoursLabel + '</span></button>';
    }).join(''));
  }
  selC.addEventListener('change', function () { cur = selC.value; paint(); });
  $('bk-keys').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ch]'); if (!b) return;
    cur = b.dataset.ch; paint();
    var again = document.querySelector('#bk-keys [data-ch="' + cur + '"]'); if (again) again.focus();
  });
  paint();

  $('book-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('bk-name').value.trim(), phone = $('bk-phone').value.replace(/[\s-]/g, '');
    err.className = 'min-h-[1.25rem] text-sm font-semibold text-white';
    if (name.length < 2) { err.textContent = 'Please enter your full name.'; $('bk-name').focus(); return; }
    if (!phoneRe.test(phone)) { err.textContent = 'Enter a valid Bangladeshi mobile number, for example 01712 345678.'; $('bk-phone').focus(); return; }
    err.textContent = '';
    var r = reasons[+selR.value];
    var url = 'appointment.html?chamber=' + encodeURIComponent(cur) + '&date=' + encodeURIComponent(selD.value) +
      '&name=' + encodeURIComponent(name) + '&phone=' + encodeURIComponent(phone) + (r[1] ? '&service=' + encodeURIComponent(r[1]) : '');
    window.location.href = url;
  });

  /* ---------- Testimonials: 3D coverflow + mobile scroller ---------- */
  var T = S.testimonials, n = T.length, idx = 0, timer = null;
  var stage = $('cf-stage'), dots = $('cf-dots'), wrap = $('cf-wrap');
  stage.innerHTML = T.map(function (t, i) {
    return '<div data-cf="' + i + '" class="absolute left-1/2 top-0 h-full w-[24rem] cursor-pointer transition-all duration-700 ease-out [&>*]:h-full">' + UI.card.testimonial(t) + '</div>';
  }).join('');
  dots.innerHTML = T.map(function (t, i) {
    return '<button type="button" role="tab" data-dot="' + i + '" aria-label="Show testimonial ' + (i + 1) + '" class="relative h-3 w-3 rounded-sm bg-edge shadow-[0_2px_0_#9FB4EE] transition after:absolute after:-inset-4 after:content-[\'\'] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-600"></button>';
  }).join('');
  UI.refresh(stage);
  var cards = [].slice.call(stage.querySelectorAll('[data-cf]'));
  var dotEls = [].slice.call(dots.querySelectorAll('[data-dot]'));

  function layout() {
    cards.forEach(function (c, i) {
      var off = ((i - idx) % n + n) % n; if (off > n / 2) off -= n;
      var a = Math.abs(off), s = off < 0 ? -1 : 1, tf, op, z;
      if (a === 0) { tf = 'translateX(-50%) rotateY(0deg) scale(1)'; op = 1; z = 30; }
      else if (a === 1) { tf = 'translateX(calc(-50% + ' + (s * 58) + '%)) rotateY(' + (-s * 28) + 'deg) scale(0.86)'; op = 0.55; z = 20; }
      else if (a === 2) { tf = 'translateX(calc(-50% + ' + (s * 100) + '%)) rotateY(' + (-s * 40) + 'deg) scale(0.72)'; op = 0; z = 10; }
      else { tf = 'translateX(-50%) scale(0.6)'; op = 0; z = 0; }
      c.style.transform = tf; c.style.opacity = op; c.style.zIndex = z;
      c.style.pointerEvents = a > 1 ? 'none' : 'auto';
      c.setAttribute('aria-hidden', a === 0 ? 'false' : 'true');
    });
    dotEls.forEach(function (b, i) {
      var on = i === idx;
      b.setAttribute('aria-selected', on);
      b.className = b.className.replace(/ ?\bw-(3|8)\b/g, '').replace(/bg-(brand-600|edge)/, on ? 'bg-brand-600' : 'bg-edge') + (on ? ' w-8' : ' w-3');
    });
  }
  function go(i) { idx = ((i % n) + n) % n; layout(); }
  stage.addEventListener('click', function (e) {
    var c = e.target.closest('[data-cf]'); if (c) go(+c.dataset.cf);
  });
  dots.addEventListener('click', function (e) { var b = e.target.closest('[data-dot]'); if (b) go(+b.dataset.dot); });
  $('cf-prev').addEventListener('click', function () { go(idx - 1); });
  $('cf-next').addEventListener('click', function () { go(idx + 1); });
  wrap.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
  });
  var paused = false;
  ['mouseenter', 'focusin'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = true; }); });
  ['mouseleave', 'focusout'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = false; }); });
  if (!reduce) { timer = setInterval(function () { if (!paused && !document.hidden) go(idx + 1); }, 7000); }
  layout();

  UI.render($('cf-track'), T.map(function (t) {
    return '<div class="w-[85%] shrink-0 snap-start sm:w-[46%]">' + UI.card.testimonial(t) + '</div>';
  }).join(''));
  UI.render($('rating-stars'), UI.stars(5));

  /* ---------- Blog ---------- */
  UI.render($('blog-grid'), S.blogs.slice(0, 3).map(function (b, i) {
    return '<div data-delay="' + (i * 120) + '" class="h-full">' + UI.card.blog(b) + '</div>';
  }).join(''));

  /* ---------- FAQs + contact ---------- */
  UI.faq($('faq-list'), S.faqs.slice(0, 5), { open: 0 });
  var ph = $('faq-phone'); ph.href = S.contact.phoneHref; ph.querySelector('span:last-child').textContent = S.contact.phone;
  $('faq-wa').href = S.contact.whatsappHref;
});
