const THEME_KEY = 'shiv_hq_theme';
const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];
const THEME_META_COLORS = {
  berry: '#3b0764', matcha: '#0f2922', peach: '#4a1d1f',
  cobalt: '#0c1e4a', bubblegum: '#4a154b', volt: '#111317', neon: '#05070a',
};

const params = new URLSearchParams(window.location.search);
let activeTheme = params.get('theme') || window.__SHIV_ACTIVE_THEME__;
if (!VALID_THEMES.includes(activeTheme)) {
  try { activeTheme = localStorage.getItem(THEME_KEY) || 'berry'; } catch (_) { activeTheme = 'berry'; }
}
if (!VALID_THEMES.includes(activeTheme)) activeTheme = 'berry';

document.documentElement.setAttribute('data-theme', activeTheme);
document.body.setAttribute('data-theme', activeTheme);

const themeMeta = document.getElementById('themeMeta');
if (themeMeta) themeMeta.setAttribute('content', THEME_META_COLORS[activeTheme]);

const backDashBtn = document.getElementById('backDashBtn');
if (backDashBtn) backDashBtn.href = `./dashboard.html?theme=${encodeURIComponent(activeTheme)}`;

try { localStorage.setItem(THEME_KEY, activeTheme); } catch (_) {}

requestAnimationFrame(() => {
  setTimeout(() => document.body.classList.remove('is-entering'), 580);

  const javaCard = document.querySelector('.sub-card[data-sub="java"]');
if (javaCard) {
  javaCard.classList.add('is-clickable');
  javaCard.setAttribute('role', 'button');
  javaCard.setAttribute('tabindex', '0');

  const openJava = () => {
    document.body.classList.add('is-leaving');
    setTimeout(() => {
      window.location.assign(`./java-track.html?theme=${encodeURIComponent(activeTheme)}`);
    }, 480);
  };

  javaCard.addEventListener('click', openJava);
  javaCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openJava();
    }
  });
}
const webCard = document.querySelector('.sub-card[data-sub="web"]');
if (webCard) {
  webCard.classList.add('is-clickable');
  webCard.setAttribute('role', 'button');
  webCard.setAttribute('tabindex', '0');

  const openWeb = () => {
    document.body.classList.add('is-leaving');
    setTimeout(() => {
      window.location.assign(`./web-track.html?theme=${encodeURIComponent(activeTheme)}`);
    }, 480);
  };

  webCard.addEventListener('click', openWeb);
  webCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openWeb();
    }
  });
}

});