document.addEventListener('DOMContentLoaded', function () {
  var wiz = document.getElementById('ap-wizard'), stepper = document.getElementById('ap-stepper');
  var pass = document.getElementById('ap-pass'), okBox = document.getElementById('ap-success');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
  var NAMES = ['Visit', 'Date & time', 'Your details', 'Confirm'];
  var S = { chamber: '', service: 'general', type: 'new', date: '', time: '', name: '', phone: '', email: '', age: '', gender: '', reason: '', terms: false };
  var step = 0, errors = {}, busy = false;

  function ch() { return S.chamber ? UI.get.chamber(S.chamber) : null; }
  function svc() { return S.service !== 'general' ? UI.get.service(S.service) : null; }
  function svcName() { var s = svc(); return s ? s.title : 'General consultation'; }
  function fee() { var c = ch(); return c ? (S.type === 'follow' ? c.followUp : c.fee) : null; }
  function cleanPhone(v) { return String(v || '').replace(/[\s-]/g, ''); }
  function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
  function booked(t) { return hash(S.chamber + S.date + t) % 4 === 0; }
  function dates() {
    var c = ch(); if (!c) return [];
    var list = UI.nextDates(c, 6);
    if (S.date && !list.some(function (d) { return d.iso === S.date; })) {
      var p = S.date.split('-'), dt = new Date(+p[0], +p[1] - 1, +p[2]);
      if (c.dayIdx.indexOf(dt.getDay()) > -1) list.unshift({ iso: S.date, label: dt.toDateString().slice(0, 3) + ', ' + dt.getDate() + ' ' + dt.toDateString().slice(4, 7) });
      else S.date = '';
    }
    return list;
  }
  function dateLabel() { var d = dates().filter(function (x) { return x.iso === S.date; })[0]; return d ? d.label : ''; }

  function valid(n) {
    var e = {};
    if (n === 0 && !S.chamber) e.chamber = 'Please choose a chamber.';
    if (n === 1) { if (!S.date) e.date = 'Please choose a date.'; if (!S.time) e.time = 'Please choose a time slot.'; }
    if (n === 2) {
      if (S.name.trim().length < 3) e.name = 'Enter your full name.';
      if (!PHONE.test(cleanPhone(S.phone))) e.phone = 'Enter a valid Bangladesh mobile number, e.g. 01712 345678.';
      if (S.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email)) e.email = 'Enter a valid email address or leave it empty.';
      var a = +S.age; if (!S.age || a < 0 || a > 120 || isNaN(a)) e.age = 'Enter an age between 0 and 120.';
      if (!S.gender) e.gender = 'Please select one option.';
    }
    if (n === 3 && !S.terms) e.terms = 'Please accept the terms to confirm.';
    return e;
  }
  function err(k) { return errors[k] ? '<p id="e-' + k + '" class="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-red-700"><span data-icon="x" class="h-4 w-4"></span>' + errors[k] + '</p>' : ''; }
  function inv(k) { return errors[k] ? ' aria-invalid="true" aria-describedby="e-' + k + '"' : ''; }
  function done(n) { return Object.keys(valid(n)).length === 0 && (n < 3); }

  function drawStepper() {
    UI.render(stepper, NAMES.map(function (n, i) {
      var cur = i === step, ok = i < step && done(i);
      var cls = cur ? 'bg-brand-600 text-white shadow-key-sm' : ok ? 'bg-brand-700 text-white shadow-key-sm' : 'border border-edge bg-white text-ink shadow-[0_4px_0_#CBD8F6]';
      return '<li><button type="button" data-go="' + i + '"' + (cur ? ' aria-current="step"' : '') + (i > step ? ' disabled' : '') + ' class="flex min-h-[56px] w-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 font-heading text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 disabled:cursor-not-allowed disabled:opacity-100 sm:flex-row sm:gap-2 sm:text-sm ' + cls + '"><span class="grid h-6 w-6 place-items-center rounded-md ' + (cur || ok ? 'bg-white text-brand-700' : 'bg-brand-50 text-brand-700') + '">' + (ok ? '<span data-icon="check" class="h-4 w-4"></span>' : (i + 1)) + '</span><span class="hidden sm:inline">' + n + '</span><span class="sr-only sm:hidden">' + n + '</span></button></li>';
    }).join(''));
  }

  function row(label, val) { return '<div class="flex items-start justify-between gap-4 border-b border-white/10 pb-2"><dt class="text-slate-300">' + label + '</dt><dd class="text-right font-heading font-bold text-white">' + (val ? esc(val) : '<span class="font-normal text-slate-300">Not selected</span>') + '</dd></div>'; }
  function drawPass() {
    var c = ch(), f = fee();
    UI.render(pass, row('Chamber', c ? c.city + ' · ' + c.area : '') + row('Date', dateLabel()) + row('Time', S.time) + row('Service', svcName()) +
      '<div class="flex items-center justify-between pt-1"><dt class="text-slate-300">Consultation fee</dt><dd class="font-heading text-2xl font-bold text-white">' + (f ? UI.bdt(f) : '—') + '</dd></div>');
  }

  function head(n, sub) { return '<h2 id="ap-h" tabindex="-1" class="font-heading text-2xl font-bold text-ink focus:outline-none">' + n + '</h2><p class="mt-1 text-[15px]">' + sub + '</p>'; }
  function nav(first, label) {
    return '<div class="mt-8 flex items-center justify-between gap-3 border-t-2 border-dashed border-edge pt-6">' + (first ? '<span></span>' : '<button type="button" data-act="back" data-ui="btn-outline"><span data-icon="arrow-left" class="h-4 w-4"></span>Back</button>') + '<button type="button" data-act="next" data-ui="btn">' + label + (label === 'Confirm Booking' ? '' : ' <span data-icon="arrow-right" class="h-4 w-4"></span>') + '</button></div>';
  }

  function view() {
    if (step === 0) {
      var cards = SITE.chambers.map(function (c) {
        var on = S.chamber === c.id;
        return '<button type="button" role="radio" aria-checked="' + on + '" data-chamber="' + c.id + '" class="flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ' + (on ? 'border-brand-600 bg-brand-50 shadow-inset' : 'border-edge bg-white shadow-[0_4px_0_#CBD8F6] hover:-translate-y-0.5') + '"><span data-ui="icon-box" class="!h-11 !w-11"><span data-icon="' + (on ? 'check' : 'pin') + '" class="h-5 w-5"></span></span><span class="flex-1"><span class="block font-heading text-base font-bold text-ink">' + c.city + ' · ' + c.area + '</span><span class="mt-1 block text-sm">' + c.days.join(', ') + ' · ' + c.hoursLabel + '</span></span><span class="font-heading text-sm font-bold text-ink">' + UI.bdt(c.fee) + '</span></button>';
      }).join('');
      var opts = '<option value="general"' + (S.service === 'general' ? ' selected' : '') + '>General consultation</option>' + SITE.services.map(function (s) { return '<option value="' + s.id + '"' + (S.service === s.id ? ' selected' : '') + '>' + s.title + '</option>'; }).join('');
      var vt = [['new', 'New patient'], ['follow', 'Follow-up']].map(function (v) {
        var on = S.type === v[0], c = ch(), f = c ? ' · ' + UI.bdt(v[0] === 'follow' ? c.followUp : c.fee) : '';
        return '<button type="button" role="radio" aria-checked="' + on + '" data-type="' + v[0] + '" class="min-h-[44px] flex-1 rounded-xl border-2 px-4 py-2 font-heading text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ' + (on ? 'border-brand-600 bg-brand-50 text-ink shadow-inset' : 'border-edge bg-white text-ink shadow-[0_4px_0_#CBD8F6]') + '">' + v[1] + f + '</button>';
      }).join('');
      return head('Choose your visit', 'Pick a chamber, the service you need and the type of visit.') +
        '<div role="radiogroup" aria-label="Chamber" class="mt-6 space-y-3">' + cards + '</div>' + err('chamber') +
        '<div class="mt-6"><label data-ui="label" for="f-service">Service</label><select id="f-service" data-ui="input">' + opts + '</select></div>' +
        '<div class="mt-6"><span data-ui="label">Visit type</span><div role="radiogroup" aria-label="Visit type" class="flex flex-col gap-3 sm:flex-row">' + vt + '</div></div>' + nav(true, 'Next');
    }
    if (step === 1) {
      var c = ch(), ds = dates();
      var dc = ds.map(function (d) { var on = S.date === d.iso; return '<button type="button" role="radio" aria-checked="' + on + '" data-date="' + d.iso + '" class="min-h-[56px] rounded-xl border-2 px-2 py-2 font-heading text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ' + (on ? 'border-brand-700 bg-brand-700 text-white shadow-key-sm' : 'border-edge bg-white text-ink shadow-[0_4px_0_#CBD8F6] hover:-translate-y-0.5') + '">' + d.label + '</button>'; }).join('');
      var sl = UI.slots(c).map(function (t) {
        var b = booked(t), on = S.time === t;
        return '<button type="button" role="radio" aria-checked="' + on + '" data-time="' + t + '"' + (b ? ' disabled aria-label="' + t + ' booked"' : '') + ' class="min-h-[44px] rounded-xl border-2 px-2 py-2 font-heading text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 ' + (b ? 'cursor-not-allowed border-slate-300 bg-slate-100 text-slate-600 line-through' : on ? 'border-brand-700 bg-brand-700 text-white shadow-key-sm' : 'border-edge bg-white text-ink shadow-[0_4px_0_#CBD8F6] hover:-translate-y-0.5') + '">' + t + '</button>';
      }).join('');
      return head('Pick a date and time', c.city + ' · ' + c.area + ' chamber is open ' + c.days.join(', ') + '.') +
        '<div role="radiogroup" aria-label="Date" class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">' + dc + '</div>' + err('date') +
        '<span data-ui="label" class="mt-6">Time slot <span class="font-normal opacity-80">(crossed-out slots are taken)</span></span><div role="radiogroup" aria-label="Time" class="grid grid-cols-3 gap-3 sm:grid-cols-4">' + sl + '</div>' + err('time') + nav(false, 'Next');
    }
    if (step === 2) {
      function fld(k, label, type, extra) { return '<div><label data-ui="label" for="f-' + k + '">' + label + '</label><input id="f-' + k + '" data-f="' + k + '" type="' + type + '" value="' + esc(S[k]) + '" data-ui="input"' + inv(k) + ' ' + (extra || '') + '>' + err(k) + '</div>'; }
      var g = ['Male', 'Female', 'Other'].map(function (v) { return '<label class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-semibold text-ink"><input type="radio" name="gender" value="' + v + '" data-f="gender"' + (S.gender === v ? ' checked' : '') + ' class="h-5 w-5 accent-brand-700 focus-visible:ring-4 focus-visible:ring-brand-200">' + v + '</label>'; }).join('');
      return head('Your details', 'We use these only to hold your slot and contact you if timings change.') +
        '<div class="mt-6 grid gap-5 sm:grid-cols-2">' + fld('name', 'Full name', 'text', 'autocomplete="name"') + fld('phone', 'Mobile number', 'tel', 'autocomplete="tel" inputmode="tel" placeholder="01712 345678"') + fld('email', 'Email (optional)', 'email', 'autocomplete="email"') + fld('age', 'Age', 'number', 'min="0" max="120" inputmode="numeric"') + '</div>' +
        '<fieldset class="mt-5"><legend data-ui="label">Gender</legend><div class="flex flex-wrap gap-5">' + g + '</div>' + err('gender') + '</fieldset>' +
        '<div class="mt-5"><label data-ui="label" for="f-reason">Reason for visit (optional)</label><textarea id="f-reason" data-f="reason" rows="3" maxlength="300" data-ui="input">' + esc(S.reason) + '</textarea><p id="cnt" class="mt-1 text-right text-xs font-semibold">' + S.reason.length + ' / 300</p></div>' + nav(false, 'Next');
    }
    var c4 = ch(), f4 = fee();
    var sum = [['Chamber', c4.city + ' · ' + c4.area], ['Address', c4.address], ['Date', dateLabel()], ['Time', S.time], ['Service', svcName()], ['Visit type', S.type === 'follow' ? 'Follow-up' : 'New patient'], ['Patient', S.name + ', ' + S.age + ', ' + S.gender], ['Mobile', S.phone], ['Fee', UI.bdt(f4)]].map(function (r) { return '<div class="flex flex-col gap-0.5 border-b border-edge py-3 sm:flex-row sm:justify-between sm:gap-6"><dt class="text-sm font-semibold">' + r[0] + '</dt><dd class="font-heading font-bold text-ink sm:text-right">' + esc(r[1]) + '</dd></div>'; }).join('');
    return head('Confirm your booking', 'Review the details below before you confirm.') + '<dl class="mt-5">' + sum + '</dl>' +
      '<div class="mt-5 flex items-start gap-3 rounded-xl border-2 border-edge bg-mist p-4"><span data-icon="shield" class="mt-0.5 h-5 w-5 shrink-0 text-brand-700"></span><p class="text-sm">Pay at the chamber by cash, bKash, Nagad or card. No advance payment is needed.</p></div>' +
      '<div class="mt-5"><label class="flex cursor-pointer items-start gap-3 text-[15px]"><input type="checkbox" id="f-terms" data-f="terms"' + (S.terms ? ' checked' : '') + (errors.terms ? ' aria-invalid="true" aria-describedby="e-terms"' : '') + ' class="mt-1 h-5 w-5 accent-brand-700"><span>I agree to the <a href="terms.html" class="font-bold text-brand-700 underline">Terms &amp; Conditions</a> and <a href="privacy.html" class="font-bold text-brand-700 underline">Privacy Policy</a>.</span></label>' + err('terms') + '</div>' + nav(false, 'Confirm Booking');
  }

  function render(focus) {
    wiz.removeAttribute('hidden');
    UI.render(wiz, view()); drawStepper(); drawPass();
    if (focus) { var h = document.getElementById('ap-h'); if (h) h.focus({ preventScroll: false }); }
  }
  function go(n, focus) {
    if (busy || n === step) return;
    var dir = n > step ? 1 : -1;
    if (reduce) { step = n; errors = {}; render(focus); return; }
    busy = true;
    wiz.style.transformOrigin = dir > 0 ? 'left center' : 'right center';
    wiz.style.opacity = '0'; wiz.style.transform = 'rotateY(' + (-70 * dir) + 'deg)';
    setTimeout(function () {
      step = n; errors = {}; render(focus);
      wiz.style.transition = 'none'; wiz.style.transform = 'rotateY(' + (70 * dir) + 'deg)';
      void wiz.offsetWidth;
      wiz.style.transition = ''; wiz.style.opacity = '1'; wiz.style.transform = 'rotateY(0deg)';
      setTimeout(function () { busy = false; }, 320);
    }, 300);
  }
  function next() {
    errors = valid(step);
    if (Object.keys(errors).length) { render(false); var f = wiz.querySelector('[aria-invalid="true"]') || document.getElementById('ap-h'); if (f) f.focus(); return; }
    if (step === 3) return confirmBooking();
    go(step + 1, true);
  }

  wiz.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || t.disabled) return;
    if (t.dataset.act === 'next') return next();
    if (t.dataset.act === 'back') return go(step - 1, true);
    if (t.dataset.chamber) { S.chamber = t.dataset.chamber; S.date = ''; S.time = ''; errors = {}; return render(false), focusEl('[data-chamber="' + S.chamber + '"]'); }
    if (t.dataset.type) { S.type = t.dataset.type; return render(false), focusEl('[data-type="' + S.type + '"]'); }
    if (t.dataset.date) { S.date = t.dataset.date; S.time = ''; delete errors.date; return render(false), focusEl('[data-date="' + S.date + '"]'); }
    if (t.dataset.time) { S.time = t.dataset.time; delete errors.time; return render(false), focusEl('[data-time="' + S.time + '"]'); }
  });
  function focusEl(sel) { var el = wiz.querySelector(sel); if (el) el.focus(); }
  wiz.addEventListener('keydown', function (e) {
    var t = e.target; if (t.getAttribute('role') !== 'radio') return;
    var k = e.key, d = (k === 'ArrowRight' || k === 'ArrowDown') ? 1 : (k === 'ArrowLeft' || k === 'ArrowUp') ? -1 : 0; if (!d) return;
    var g = Array.prototype.filter.call(t.parentNode.querySelectorAll('[role="radio"]'), function (x) { return !x.disabled; });
    var i = g.indexOf(t); if (i < 0) return; e.preventDefault(); var n = g[(i + d + g.length) % g.length]; n.focus(); n.click();
  });
  wiz.addEventListener('input', function (e) {
    var k = e.target.dataset.f; if (!k) return;
    S[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (k === 'reason') document.getElementById('cnt').textContent = S.reason.length + ' / 300';
    if (errors[k]) { delete errors[k]; var p = document.getElementById('e-' + k); if (p) p.remove(); e.target.removeAttribute('aria-invalid'); }
  });
  wiz.addEventListener('change', function (e) {
    if (e.target.id === 'f-service') { S.service = e.target.value; drawPass(); }
  });
  stepper.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b && !b.disabled) go(+b.dataset.go, true); });

  // success
  function ref() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return 'DRI-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000)); }
  function ics(r) {
    var c = ch(), p = S.date.replace(/-/g, ''), m = S.time.match(/(\d+):(\d+)\s*(AM|PM)/), h = +m[1] % 12 + (m[3] === 'PM' ? 12 : 0), mi = +m[2];
    function f(H, M) { return p + 'T' + (H < 10 ? '0' : '') + H + (M < 10 ? '0' : '') + M + '00'; }
    var tot = h * 60 + mi + c.slot, eH = Math.floor(tot / 60) % 24, eM = tot % 60;
    var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Drishti Eye & Vision Centre//EN', 'BEGIN:VEVENT', 'UID:' + r + '@drishti', 'DTSTAMP:' + f(0, 0), 'DTSTART:' + f(h, mi), 'DTEND:' + f(eH, eM), 'SUMMARY:Appointment with ' + SITE.doctor.name, 'LOCATION:' + c.name + '\\, ' + c.address.replace(/,/g, '\\,'), 'DESCRIPTION:' + svcName() + ' · Ref ' + r, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var url = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })), a = document.createElement('a');
    a.href = url; a.download = 'appointment-' + r + '.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function confirmBooking() {
    var r = ref(), c = ch();
    wiz.classList.add('hidden'); stepper.classList.add('hidden');
    okBox.classList.remove('hidden');
    UI.render(okBox, '<span class="mx-auto grid h-20 w-20 place-items-center rounded-2xl bg-brand-600 text-white shadow-key motion-safe:animate-pulse-ring"><span data-icon="check" class="h-10 w-10"></span></span><h2 id="ok-h" tabindex="-1" class="mt-6 font-heading text-3xl font-bold text-ink focus:outline-none">Your appointment is booked</h2><p class="mt-2">Thank you, ' + esc(S.name.split(' ')[0]) + '. Please arrive 10 minutes early.</p><p class="mx-auto mt-5 inline-block rounded-lg bg-ink px-5 py-3 font-heading text-lg font-bold tracking-wider text-white">' + r + '</p>' +
      '<dl class="mx-auto mt-6 max-w-md text-left">' + [['Chamber', c.city + ' · ' + c.area], ['Date', dateLabel()], ['Time', S.time], ['Service', svcName()], ['Fee', UI.bdt(fee())]].map(function (x) { return '<div class="flex justify-between gap-4 border-b border-edge py-2.5"><dt class="text-sm font-semibold">' + x[0] + '</dt><dd class="text-right font-heading font-bold text-ink">' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="mt-8 flex flex-wrap justify-center gap-3"><button type="button" id="b-ics" data-ui="btn"><span data-icon="calendar" class="h-4 w-4"></span>Add to calendar</button><button type="button" id="b-print" data-ui="btn-outline">Print</button><button type="button" id="b-again" data-ui="btn-outline">Book another visit</button></div>');
    document.getElementById('b-ics').onclick = function () { ics(r); };
    document.getElementById('b-print').onclick = function () { window.print(); };
    document.getElementById('b-again').onclick = function () {
      S = { chamber: '', service: 'general', type: 'new', date: '', time: '', name: '', phone: '', email: '', age: '', gender: '', reason: '', terms: false };
      okBox.classList.add('hidden'); wiz.classList.remove('hidden'); stepper.classList.remove('hidden'); step = 0; errors = {}; render(true);
    };
    okBox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    document.getElementById('ok-h').focus({ preventScroll: true });
  }

  // prefill
  var pc = UI.param('chamber'), ps = UI.param('service'), pd = UI.param('date');
  if (pc && UI.get.chamber(pc)) S.chamber = pc;
  if (ps && UI.get.service(ps)) S.service = ps;
  if (UI.param('name')) S.name = UI.param('name').slice(0, 80);
  if (UI.param('phone')) S.phone = UI.param('phone').slice(0, 20);
  if (pd && /^\d{4}-\d{2}-\d{2}$/.test(pd) && S.chamber) S.date = pd;
  if (S.chamber) { dates(); }
  var first = 0; while (first < 3 && Object.keys(valid(first)).length === 0 && (first !== 1 || S.time)) first++;
  if (first === 1 && S.date && !S.time) first = 1;
  step = first; errors = {};
  render(false);
});
