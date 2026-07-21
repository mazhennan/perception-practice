(function () {
  var html = document.documentElement;
  var body = document.body;
  var langBtn = document.getElementById('langToggle');
  var themeBtn = document.getElementById('themeToggle');
  var themeIcon = themeBtn.querySelector('.theme-icon');

  function setLang(lang) {
    html.setAttribute('lang', lang);
    body.classList.remove('lang-en', 'lang-zh');
    body.classList.add('lang-' + lang);
    langBtn.textContent = lang === 'en' ? '中文' : 'EN';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  }

  langBtn.addEventListener('click', function () {
    var current = html.getAttribute('lang') === 'zh' ? 'en' : 'zh';
    setLang(current);
  });

  themeBtn.addEventListener('click', function () {
    var current = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(current);
  });

  // Defaults: English page, light mode
  setLang('en');
  setTheme('light');
})();

(function () {
  // Video viewers: one large, centered cover at a time. Prev/next arrows
  // step through the group (no scrollbar). Clicking the cover opens that
  // video on YouTube in a new tab (no embedded iframe player, which
  // YouTube's player can refuse to run on some origins).
  function setThumb(cover, img, id, customThumb) {
    img.classList.remove('loaded');
    if (customThumb) {
      // Custom-designed cover for this video, served from the site itself.
      img.src = customThumb;
      img.onerror = null;
    } else {
      img.src = 'https://img.youtube.com/vi/' + id + '/maxresdefault.jpg';
      img.onerror = function () {
        img.onerror = null;
        img.src = 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';
      };
    }
    img.onload = function () {
      cover.classList.add('loaded');
      img.classList.add('loaded');
    };
  }

  function openVideo(id) {
    window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
  }

  document.querySelectorAll('.video-viewer').forEach(function (viewer) {
    var titleEl = viewer.querySelector('.video-cover-title');
    var counterEl = viewer.querySelector('.video-counter');
    var cover = viewer.querySelector('.video-cover');
    var img = cover ? cover.querySelector('.video-cover-img') : null;
    var prevBtn = viewer.querySelector('.video-nav.prev');
    var nextBtn = viewer.querySelector('.video-nav.next');
    var items = Array.prototype.slice.call(viewer.querySelectorAll('.video-data li'));
    if (!cover || !img || !items.length) return;

    var index = Math.floor(Math.random() * items.length);

    function render() {
      var item = items[index];
      var id = item.getAttribute('data-id');
      var title = item.getAttribute('data-title') || '';
      var customThumb = item.getAttribute('data-thumb');
      setThumb(cover, img, id, customThumb);
      cover.setAttribute('data-current-id', id);
      if (titleEl) titleEl.textContent = title;
      if (counterEl) {
        counterEl.textContent = items.length > 1 ? (index + 1) + ' / ' + items.length : '';
      }
    }

    function step(delta) {
      index = (index + delta + items.length) % items.length;
      render();
    }

    if (items.length > 1) {
      if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });
    } else {
      if (prevBtn) prevBtn.setAttribute('hidden', '');
      if (nextBtn) nextBtn.setAttribute('hidden', '');
    }

    cover.addEventListener('click', function () {
      var id = cover.getAttribute('data-current-id');
      if (id) openVideo(id);
    });

    render();
  });
})();

(function () {
  // Subtle one-time fade + rise as section headings and cards enter view.
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
