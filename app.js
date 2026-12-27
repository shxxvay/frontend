const STORAGE_KEY = 'shiv_hq_theme';
const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeMeta = document.getElementById('themeMeta');
  const themeMenu = document.getElementById('themeMenu');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const chips = Array.from(document.querySelectorAll('.theme-chip'));
  const diveInBtn = document.getElementById('diveInBtn');

  let currentTheme = 'berry';

  function safeGetStorage(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSetStorage(key, value) {
    try { window.localStorage.setItem(key, value); } catch (_) {}
  }

  function applyTheme(themeName) {
    const safeName = VALID_THEMES.includes(themeName) ? themeName : 'berry';
    const chip = chips.find((el) => el.dataset.theme === safeName) || chips[0];
    currentTheme = chip ? chip.dataset.theme : safeName;

    body.setAttribute('data-theme', currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeMeta && chip && chip.dataset.meta) {
      themeMeta.setAttribute('content', chip.dataset.meta);
    }

    chips.forEach((el) => el.classList.toggle('is-active', el === chip));
    safeSetStorage(STORAGE_KEY, currentTheme);
  }

  function setMenuOpen(isOpen) {
    if (!themeMenu || !themeToggleBtn) return;
    themeMenu.classList.toggle('is-open', isOpen);
    themeToggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (themeToggleBtn && themeMenu) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen(!themeMenu.classList.contains('is-open'));
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      applyTheme(chip.dataset.theme);
      setTimeout(() => setMenuOpen(false), 120);
    });
  });

  document.addEventListener('click', (e) => {
    if (themeMenu && !themeMenu.contains(e.target)) setMenuOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenuOpen(false);
  });

  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  applyTheme(urlTheme || safeGetStorage(STORAGE_KEY) || 'berry');

  if (diveInBtn) {
    diveInBtn.addEventListener('click', (e) => {
      e.preventDefault();
      safeSetStorage(STORAGE_KEY, currentTheme);
      setMenuOpen(false);
      body.classList.add('is-leaving');
      setTimeout(() => {
        window.location.assign(`./dashboard.html?theme=${encodeURIComponent(currentTheme)}`);
      }, 540);
    });
  }

  window.addEventListener('pageshow', () => {
    body.classList.remove('is-leaving');
  });
});
