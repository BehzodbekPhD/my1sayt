// Tungi rejim: sahifa chizilishidan oldin qo'llanadi (oq "chaqnash" bo'lmasin).
// Avval saqlangan tanlov, bo'lmasa tizim sozlamasi ishlatiladi.
// localStorage ba'zi rejimlarda yopiq bo'ladi — shunda ham sayt ishlasin.
function getSaved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
function save(v) { try { localStorage.setItem('theme', v); } catch (e) {} }

(function () {
  var saved = getSaved();
  var dark = saved ? saved === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (dark) document.documentElement.classList.add('dark');
})();

document.addEventListener('DOMContentLoaded', function () {
  // Tungi rejim tugmasi
  var btn = document.getElementById('themeToggle');
  function update() {
    var dark = document.documentElement.classList.contains('dark');
    btn.textContent = dark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', dark ? 'Kunduzgi rejimni yoqish' : 'Tungi rejimni yoqish');
    btn.title = dark ? 'Kunduzgi rejim' : 'Tungi rejim';
  }
  btn.addEventListener('click', function () {
    var dark = document.documentElement.classList.toggle('dark');
    save(dark ? 'dark' : 'light');
    update();
  });
  update();

  // Rasm (photo.jpg) topilmasa, o'rniga bosh harflar (BE) ko'rinadi.
  document.querySelectorAll('.hero-photo img').forEach(function (img) {
    function hide() { img.style.display = 'none'; }
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener('error', hide);
  });
});
