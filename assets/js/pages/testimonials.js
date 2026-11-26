document.addEventListener('DOMContentLoaded', function () {
  var T = SITE.testimonials, PAGE = 3, shown = PAGE, active = 'All';
  var $ = function (id) { return document.getElementById(id); };
  $('avg-stars').innerHTML = UI.stars(5);
  $('review-count').textContent = SITE.doctor.reviews.toLocaleString('en-US') + ' reviews';

  // Distribution bars
  var dist = [[5, 90], [4, 8], [3, 2], [2, 0], [1, 0]];
  UI.render($('bars'), dist.map(function (d) {
    return '<li class="flex items-center gap-3"><span class="flex w-10 shrink-0 items-center gap-1 font-heading text-sm font-bold">' + d[0] + '<span data-icon="star" class="h-4 w-4 text-brand-700"></span></span><div class="h-4 flex-1 overflow-hidden rounded-full bg-brand-100 shadow-inset" role="img" aria-label="' + d[0] + ' star: ' + d[1] + ' percent"><div data-fill="' + d[1] + '" class="h-full w-0 rounded-full bg-brand-600 transition-[width] duration-[1400ms] ease-out"></div></div><span class="w-10 shrink-0 text-right text-sm font-bold">' + d[1] + '%</span></li>';
  }).join(''));
  var bars = $('bars');
  function grow() { bars.querySelectorAll('[data-fill]').forEach(function (f) { f.style.width = f.dataset.fill + '%'; }); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { grow(); o.disconnect(); } }, { threshold: 0.4 }).observe(bars);
  } else { grow(); }

  // Filters
  var keys = ['All'];
  T.forEach(function (t) { if (keys.indexOf(t.service) < 0) keys.push(t.service); });
  var fbox = $('filters');
  function paintFilters() {
    fbox.innerHTML = keys.map(function (k) {
      var on = k === active;
      return '<button type="button" data-key="' + k.replace(/"/g, '&quot;') + '" aria-pressed="' + on + '" class="min-h-[44px] rounded-xl px-4 font-heading text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ' + (on ? 'translate-y-0.5 bg-brand-50 text-brand-700 shadow-inset' : 'bg-white text-ink shadow-[0_4px_0_#CBD8F6] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none') + '">' + k + '</button>';
    }).join('');
  }
  fbox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-key]'); if (!b) return;
    active = b.dataset.key; shown = PAGE; paintFilters(); paintStories(); fbox.querySelector('[aria-pressed="true"]').focus();
  });

  function paintStories() {
    var list = T.filter(function (t) { return active === 'All' || t.service === active; });
    var part = list.slice(0, shown);
    $('stories').innerHTML = part.map(function (t) { return '<div>' + UI.card.testimonial(t) + '</div>'; }).join('');
    UI.refresh($('stories'));
    $('empty').classList.toggle('hidden', list.length > 0);
    $('more').parentElement.classList.toggle('hidden', shown >= list.length);
    $('story-count').textContent = list.length ? 'Showing ' + part.length + ' of ' + list.length + ' stories' : '';
  }
  $('more').addEventListener('click', function () { shown += PAGE; paintStories(); });
  paintFilters(); paintStories();
});
