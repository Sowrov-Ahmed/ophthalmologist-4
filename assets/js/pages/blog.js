document.addEventListener('DOMContentLoaded', function () {
  var posts = SITE.blogs.slice();
  var cats = ['All'];
  posts.forEach(function (b) { if (cats.indexOf(b.category) < 0) cats.push(b.category); });
  var state = { cat: 'All', q: '', shown: 3 };
  var $ = function (id) { return document.getElementById(id); };
  var catBox = $('blog-cats'), grid = $('blog-grid'), feat = $('blog-featured'), more = $('blog-more'), empty = $('blog-empty'), count = $('blog-count'), search = $('blog-search');

  function renderCats() {
    UI.render(catBox, cats.map(function (c) {
      var on = state.cat === c;
      return '<button type="button" data-cat="' + c + '" aria-pressed="' + on + '" data-ui="btn' + (on ? '' : '-outline') + '" class="!min-h-[44px] !px-4 !py-2 text-sm' + (on ? ' shadow-inner' : '') + '">' + c + '</button>';
    }).join(''));
  }

  function featuredHtml(b) {
    var u = 'blog-details.html?slug=' + b.slug;
    return '<article data-ui="slab" data-reveal="flip" class="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-12">' +
      '<div class="lg:col-span-6"><div class="relative px-3 pb-6 pt-2 sm:px-6">' +
      '<div data-tilt="8" data-base="rotateY(-10deg) rotateX(4deg)" class="relative aspect-[16/10] w-full">' +
      '<div data-z="-60" class="absolute inset-0"><div class="h-full w-full translate-x-6 translate-y-6 rounded-2xl bg-brand-800"></div></div>' +
      '<div data-z="-30" class="absolute inset-0"><div class="h-full w-full translate-x-3 translate-y-3 rounded-2xl bg-brand-600"></div></div>' +
      '<div data-img="blog-' + b.slug + '" class="absolute inset-0 rounded-2xl border-4 border-white shadow-slab"></div></div></div></div>' +
      '<div class="lg:col-span-6"><div class="flex flex-wrap items-center gap-3 text-sm">' +
      '<span data-ui="chip">' + b.category + '</span><span class="opacity-80">' + UI.fmtDate(b.date) + '</span><span class="opacity-80">' + b.readMin + ' min read</span></div>' +
      '<h3 data-ui="h3" class="mt-4 text-2xl">' + b.title + '</h3>' +
      '<p class="mt-3 opacity-80">' + b.excerpt + '</p>' +
      '<a href="' + u + '" data-ui="btn" class="mt-6">Read article <span data-icon="arrow-right" class="h-4 w-4"></span></a></div></article>';
  }

  function matches(b) {
    if (state.cat !== 'All' && b.category !== state.cat) return false;
    if (!state.q) return true;
    return (b.title + ' ' + b.excerpt + ' ' + b.category).toLowerCase().indexOf(state.q) >= 0;
  }

  function render() {
    var filtering = state.cat !== 'All' || !!state.q;
    var list = posts.filter(matches);
    var showFeat = !filtering;
    var rest = showFeat ? list.filter(function (b) { return b !== posts[0]; }) : list;
    feat.innerHTML = '';
    if (showFeat) UI.render(feat, featuredHtml(posts[0]));
    var vis = filtering ? rest : rest.slice(0, state.shown);
    UI.render(grid, vis.map(function (b, i) { return '<div>' + UI.card.blog(b) + '</div>'; }).join(''));
    more.classList.toggle('hidden', filtering || rest.length <= state.shown);
    empty.classList.toggle('hidden', list.length > 0);
    count.textContent = list.length + (list.length === 1 ? ' article' : ' articles') + (filtering ? ' found' : '');
    renderCats();
  }

  catBox.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cat]'); if (!t) return;
    state.cat = t.getAttribute('data-cat'); render();
    var again = catBox.querySelector('[data-cat="' + state.cat + '"]'); if (again) again.focus();
  });
  search.addEventListener('input', function () { state.q = search.value.trim().toLowerCase(); render(); });
  more.addEventListener('click', function () { state.shown += 3; render(); });
  $('blog-reset').addEventListener('click', function () { state.cat = 'All'; state.q = ''; search.value = ''; state.shown = 3; render(); });
  render();
});
