(function () {
  var STORAGE_KEY = 'site_lang';
  var html = document.documentElement;
  var pageLang = html.getAttribute('data-page-lang') === 'ru' ? 'ru' : 'en';
  var altEn = html.getAttribute('data-alt-en');
  var altRu = html.getAttribute('data-alt-ru');

  function resolveSavedLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'en' || q === 'ru') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ru') {
        return saved;
      }
    } catch (_) {}
    return 'en';
  }

  var targetLang = resolveSavedLang();

  if (targetLang === 'ru' && pageLang === 'en' && altRu) {
    window.location.replace(altRu + window.location.hash);
    return;
  }
  if (targetLang === 'en' && pageLang === 'ru' && altEn) {
    window.location.replace(altEn + window.location.hash);
    return;
  }

  function applyUiLang(lang) {
    var normalized = lang === 'ru' ? 'ru' : 'en';
    html.setAttribute('data-lang', normalized);
    html.setAttribute('lang', normalized);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = normalized === 'en' ? 'RU' : 'EN';
      btn.setAttribute(
        'aria-label',
        normalized === 'en' ? 'Переключить на русский' : 'Switch to English'
      );
    }
  }

  applyUiLang(altEn || altRu ? pageLang : targetLang);

  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY) return;
    if (event.newValue === 'ru' && pageLang === 'en' && altRu) {
      window.location.replace(altRu + window.location.hash);
    } else if (event.newValue === 'en' && pageLang === 'ru' && altEn) {
      window.location.replace(altEn + window.location.hash);
    } else if (event.newValue === 'en' || event.newValue === 'ru') {
      applyUiLang(event.newValue);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    applyUiLang(altEn || altRu ? pageLang : targetLang);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var current = html.getAttribute('data-lang') === 'ru' ? 'ru' : 'en';
        var next = current === 'en' ? 'ru' : 'en';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
        if (next === 'ru' && altRu) {
          window.location.href = altRu;
        } else if (next === 'en' && altEn) {
          window.location.href = altEn;
        } else {
          applyUiLang(next);
        }
      });
    }
  });
})();
