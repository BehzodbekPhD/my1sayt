// Tungi rejim: sahifa chizilishidan oldin qo'llanadi (oq "chaqnash" bo'lmasin).
// Avval saqlangan tanlov, bo'lmasa tizim sozlamasi ishlatiladi.
// localStorage ba'zi rejimlarda yopiq bo'ladi — shunda ham sayt ishlasin.
function getSaved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
function save(v) { try { localStorage.setItem('theme', v); } catch (e) {} }

(function () {
  // JS ishlayotganining belgisi. Jonlanish faqat shu belgi bo'lsa qo'llanadi,
  // ya'ni JS o'chiq bo'lsa hech qanday matn yashirinib qolmaydi.
  document.documentElement.classList.add('js');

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

  // Yopishqoq menyu: hero ko'rinmay qolganda paydo bo'ladi.
  var bar = document.getElementById('stickyBar');
  var hero = document.getElementById('heroShell');
  if (bar && hero) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        bar.classList.toggle('visible', !entries[0].isIntersecting);
      }, { rootMargin: '-60px 0px 0px 0px' }).observe(hero);
    } else {
      // Eski brauzerlar uchun oddiy yo'l
      window.addEventListener('scroll', function () {
        bar.classList.toggle('visible', window.pageYOffset > hero.offsetHeight - 60);
      });
    }
  }

  // Scroll: bo'lim ekranga kirganda yumshoq paydo bo'ladi (bir marta).
  var reveals = document.querySelectorAll('.reveal');
  function showAll() {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  try {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            obs.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      showAll();
    }
  } catch (e) {
    showAll();
  }
  // Ehtiyot chorasi: nimadir ishlamasa ham matn ko'rinib qolsin.
  window.addEventListener('load', function () {
    setTimeout(function () {
      reveals.forEach(function (el) {
        if (!el.classList.contains('in') && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in');
        }
      });
    }, 1200);
  });

  // Rasm (photo.jpg) topilmasa, hero faqat qorong'i fon bilan qoladi.
  document.querySelectorAll('.hero-bg').forEach(function (img) {
    function hide() { img.style.display = 'none'; }
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener('error', hide);
  });
});
