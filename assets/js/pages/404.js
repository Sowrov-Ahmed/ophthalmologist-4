document.addEventListener('DOMContentLoaded', function () {
  var el = document.getElementById('eye-404');
  if (el) UI.render(el, UI.eye(window.matchMedia('(max-width: 639px)').matches ? 90 : 180));
});
