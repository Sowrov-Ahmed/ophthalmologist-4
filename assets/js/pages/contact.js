/* Contact page: contact keys, validated form (front-end only), visit cards */
document.addEventListener('DOMContentLoaded', function () {
  var C = SITE.contact;
  var $ = function (id) { return document.getElementById(id); };

  $('emergency-text').textContent = C.emergency;

  var rows = [
    { i: 'phone', t: 'Call us', v: C.phone, h: C.phoneHref, a: 'Call now' },
    { i: 'message', t: 'WhatsApp', v: C.phone, h: C.whatsappHref, a: 'Chat now', ext: true },
    { i: 'mail', t: 'Email', v: C.email, h: 'mailto:' + C.email, a: 'Write to us' },
    { i: 'clock', t: 'Hours', v: C.hours, h: null }
  ];
  UI.render($('contact-keys'), rows.map(function (r, n) {
    var act = r.h ? '<a href="' + r.h + '"' + (r.ext ? ' target="_blank" rel="noopener"' : '') + ' class="inline-flex min-h-[44px] items-center gap-1.5 font-heading text-sm font-bold text-brand-700 underline-offset-4 hover:underline">' + r.a + '<span data-icon="arrow-right" class="h-4 w-4"></span></a>' : '';
    return '<div data-ui="slab slab-hover" data-card3d data-reveal="flip" data-delay="' + (n * 70) + '" class="flex items-center gap-4 p-4"><span data-ui="icon-box" data-depth="26" class="shrink-0"><span data-icon="' + r.i + '" class="h-5 w-5"></span></span><div class="min-w-0 flex-1"><p class="text-xs font-bold uppercase tracking-wide">' + r.t + '</p><p class="break-words font-heading text-base font-bold text-ink">' + r.v + '</p></div>' + act + '</div>';
  }).join(''));

  UI.render($('social-keys'), SITE.social.map(function (s) {
    return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.name + '" class="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white shadow-key-sm transition hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline focus-visible:outline-4 focus-visible:outline-brand-800"><span data-icon="' + s.icon + '" class="h-5 w-5"></span></a>';
  }).join(''));

  $('c-chamber').innerHTML = '<option value="">No preference</option>' + SITE.chambers.map(function (c) { return '<option value="' + c.id + '">' + c.city + ' · ' + c.area + '</option>'; }).join('');

  /* Visit us: one large map, switched by the chamber list */
  var tel = function (p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); };
  var curId = (SITE.chambers.filter(function (c) { return c.primary; })[0] || SITE.chambers[0]).id;
  function paintVisit() {
    var c = UI.get.chamber(curId);
    UI.render($('visit-tabs'), SITE.chambers.map(function (x) {
      var on = x.id === curId;
      return '<button type="button" role="tab" data-ch="' + x.id + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" class="flex min-h-[44px] items-center gap-4 rounded-2xl border-2 p-4 text-left transition duration-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white ' +
        (on ? 'translate-y-1 border-white bg-white text-ink shadow-none' : 'border-brand-600 bg-ink-800 text-white shadow-[0_5px_0_#2D47B5] hover:-translate-y-0.5') + '"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-xl ' + (on ? 'bg-brand-600 text-white' : 'bg-white text-brand-700') + '"><span data-icon="pin" class="h-6 w-6"></span></span><span class="min-w-0"><span class="block font-heading text-lg font-bold">' + x.city + ' · ' + x.area + '</span><span class="block text-sm font-semibold ' + (on ? 'text-copy' : 'text-slate-300') + '">' + x.days.join(' · ') + ' &nbsp;|&nbsp; ' + x.hoursLabel + '</span></span></button>';
    }).join(''));
    UI.render($('visit-map'), UI.map(c, 'h-80 w-full sm:h-[26rem]'));
    UI.render($('visit-info'), '<div><p class="font-heading text-xl font-bold text-white">' + c.name + '</p><p class="mt-1 leading-relaxed">' + c.address + '</p><p class="mt-2 flex items-center gap-2 text-sm font-semibold"><span data-icon="clock" class="h-4 w-4 text-sky"></span>' + c.days.join(', ') + ' · ' + c.hoursLabel + '</p></div>' +
      '<div class="flex flex-wrap gap-3"><a href="' + UI.directions(c) + '" target="_blank" rel="noopener" data-ui="btn">Get directions <span data-icon="arrow-up-right" class="h-4 w-4"></span></a><a href="' + tel(c.phone) + '" data-ui="btn-outline"><span data-icon="phone" class="h-4 w-4"></span> ' + c.phone + '</a><a href="appointment.html?chamber=' + c.id + '" data-ui="btn-outline">Book here</a></div>');
  }
  $('visit-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ch]'); if (!b) return;
    curId = b.dataset.ch; paintVisit(); var again = document.querySelector('#visit-tabs [data-ch="' + curId + '"]'); if (again) again.focus();
  });
  $('visit-tabs').addEventListener('keydown', function (e) {
    var ids = SITE.chambers.map(function (c) { return c.id; }), i = ids.indexOf(curId);
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (i + 1) % ids.length; else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length; else return;
    e.preventDefault(); curId = ids[i]; paintVisit(); document.querySelector('#visit-tabs [data-ch="' + curId + '"]').focus();
  });
  paintVisit();

  /* form */
  var form = $('contact-form');
  var msg = $('c-message');
  msg.addEventListener('input', function () { $('c-count').textContent = msg.value.length + ' / 500'; });

  function setErr(id, text) {
    var f = $(id), e = $(id + '-err');
    if (!f || !e) { return; }
    if (text) { f.setAttribute('aria-invalid', 'true'); e.textContent = text; e.classList.remove('hidden'); }
    else { f.removeAttribute('aria-invalid'); e.textContent = ''; e.classList.add('hidden'); }
  }
  var rules = {
    'c-name': function (v) { return v.trim().length < 3 ? 'Please enter your full name.' : ''; },
    'c-phone': function (v) { return /^(?:\+?88)?01[3-9]\d{8}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Enter a valid Bangladesh mobile number, e.g. 01716 789012.'; },
    'c-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address.'; },
    'c-subject': function (v) { return v ? '' : 'Please choose a subject.'; },
    'c-message': function (v) { return v.trim().length < 10 ? 'Please write at least 10 characters.' : ''; }
  };
  Object.keys(rules).forEach(function (id) {
    var f = $(id);
    f.addEventListener('blur', function () { setErr(id, rules[id](f.value)); });
    f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) { setErr(id, rules[id](f.value)); } });
  });
  $('c-consent').addEventListener('change', function () { if (this.checked) { setErr('c-consent', ''); } });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    Object.keys(rules).forEach(function (id) {
      var t = rules[id]($(id).value);
      setErr(id, t);
      if (t && !first) { first = $(id); }
    });
    if (!$('c-consent').checked) { setErr('c-consent', 'Please tick the box so we can contact you.'); first = first || $('c-consent'); }
    else { setErr('c-consent', ''); }
    if (first) { first.focus(); UI.toast('Please fix the highlighted fields.', 'error'); return; }
    $('thanks-name').textContent = $('c-name').value.trim().split(/\s+/)[0];
    $('form-wrap').classList.add('hidden');
    var t = $('thanks');
    t.classList.remove('hidden');
    t.focus();
    UI.toast('Message sent. We will reply within one working day.', 'success');
  });
  $('again').addEventListener('click', function () {
    form.reset();
    $('c-count').textContent = '0 / 500';
    $('thanks').classList.add('hidden');
    $('form-wrap').classList.remove('hidden');
    $('c-name').focus();
  });
});
