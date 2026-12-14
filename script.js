(() => {
  const html = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const tabLinks = document.querySelectorAll('[data-tab-link]');
  const panels = {
    home: document.getElementById('tab-home'),
    misc: document.getElementById('tab-misc'),
  };

  // Language persistence (?lang=zh|en -> localStorage -> default 'en')
  function applyLang(lang) {
    const normalized = lang === 'zh' ? 'zh' : 'en';
    html.setAttribute('lang', normalized);
    document.title = normalized === 'zh' ? '浦钰杰 · Yujie Pu' : 'Yujie Pu · 浦钰杰';
    try {
      localStorage.setItem('site_lang', normalized);
    } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('site_lang');
  } catch (_) {}
  applyLang(urlLang || savedLang || 'en');

  langToggle.addEventListener('click', () => {
    const next = html.getAttribute('lang') === 'zh' ? 'en' : 'zh';
    applyLang(next);
  });

  // Tab switching synced with URL hash
  function applyTab(tabName) {
    const target = panels[tabName] ? tabName : 'home';
    Object.entries(panels).forEach(([key, el]) => {
      const active = key === target;
      el.hidden = !active;
      el.classList.toggle('is-active', active);
    });
    tabLinks.forEach((link) => {
      if (link.classList.contains('nav-link')) {
        link.classList.toggle('is-active', link.dataset.tabLink === target);
      }
    });
  }

  function syncFromHash() {
    const hash = window.location.hash.replace('#', '');
    applyTab(hash === 'misc' ? 'misc' : 'home');
  }

  tabLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.dataset.tabLink;
      const newHash = target === 'misc' ? '#misc' : '#home';
      if (window.location.hash !== newHash) {
        history.pushState(null, '', newHash);
      }
      applyTab(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();
