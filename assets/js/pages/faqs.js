document.addEventListener('DOMContentLoaded', function () {
  var F = SITE.faqs, C = SITE.contact, $ = function (id) { return document.getElementById(id); };
  var cats = ['All'];
  F.forEach(function (f) { if (cats.indexOf(f.cat) < 0) cats.push(f.cat); });
  var cat = 'All', q = '', timer;
  var tabs = $('faq-tabs'), list = $('faq-list'), empty = $('faq-empty'), status = $('faq-status'), input = $('faq-search'), clear = $('faq-clear');

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function mark(text, re) { return re ? text.replace(re, '<mark class="rounded bg-brand-100 px-0.5 text-ink">$1</mark>') : text; }
  function matches(f) {
    if (!q) return true;
    var s = q.toLowerCase();
    return f.q.toLowerCase().indexOf(s) > -1 || f.a.toLowerCase().indexOf(s) > -1;
  }
  function count(c) { return F.filter(function (f) { return (c === 'All' || f.cat === c) && matches(f); }).length; }

  function paintTabs(focusKey) {
    tabs.innerHTML = cats.map(function (c) {
      var on = c === cat;
      return '<button type="button" role="tab" data-cat="' + c + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" class="flex min-h-[48px] shrink-0 items-center justify-between gap-3 rounded-xl px-4 font-heading text-[15px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:w-full ' + (on ? 'translate-y-0.5 bg-brand-50 text-brand-700 shadow-inset' : 'bg-white text-ink shadow-[0_4px_0_#CBD8F6] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none') + '"><span>' + c + '</span><span class="grid h-7 min-w-[28px] place-items-center rounded-md px-1.5 text-xs ' + (on ? 'bg-brand-600 text-white' : 'bg-brand-100 text-ink') + '">' + count(c) + '</span></button>';
    }).join('');
    if (focusKey) { var b = tabs.querySelector('[data-cat="' + focusKey + '"]'); if (b) b.focus(); }
  }

  function paint() {
    var re = q ? new RegExp('(' + esc(q) + ')', 'gi') : null;
    var res = F.filter(function (f) { return (cat === 'All' || f.cat === cat) && matches(f); })
      .map(function (f) { return { q: mark(f.q, re), a: mark(f.a, re) }; });
    list.classList.toggle('hidden', !res.length);
    empty.classList.toggle('hidden', res.length > 0);
    if (res.length) UI.faq(list, res, { open: 0 });
    status.textContent = res.length + (res.length === 1 ? ' question' : ' questions') + (q ? ' match “' + q + '”' : (cat === 'All' ? '' : ' in ' + cat));
    clear.classList.toggle('hidden', !q); clear.classList.toggle('grid', !!q);
    paintTabs();
  }

  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat; paint(); tabs.querySelector('[aria-selected="true"]').focus();
  });
  tabs.addEventListener('keydown', function (e) {
    var i = cats.indexOf(cat), n = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % cats.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + cats.length) % cats.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = cats.length - 1;
    if (n < 0) return;
    e.preventDefault(); cat = cats[n]; paint(); tabs.querySelector('[aria-selected="true"]').focus();
  });
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { q = input.value.trim(); paint(); }, 200);
  });
  clear.addEventListener('click', function () { input.value = ''; q = ''; paint(); input.focus(); });

  // Help slabs
  var help = [['phone', 'Call us', C.phone, C.phoneHref], ['message', 'WhatsApp', 'Chat with our team', C.whatsappHref], ['mail', 'Email', C.email, 'mailto:' + C.email]];
  UI.render($('help-slabs'), help.map(function (h, i) {
    return '<a href="' + h[3] + '" data-ui="slab slab-hover" data-reveal="flip" data-delay="' + (i * 100) + '" class="block p-5"><span data-ui="icon-box"><span data-icon="' + h[0] + '" class="h-6 w-6"></span></span><span class="mt-4 block font-heading text-lg font-bold">' + h[1] + '</span><span class="mt-1 block break-words text-sm opacity-80">' + h[2] + '</span></a>';
  }).join(''));

  paint();
});
