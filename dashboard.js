(() => {
  const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];
  const THEME_KEY = 'shiv_hq_theme';
  const AI_URL = './ai-track.html';

  const CODE_CANDIDATES = ['./code.html', './code-track.html', './tracks/code.html'];
  const GOV_CANDIDATES = ['./gov-exam.html', './gov_exam.html', './tracks/gov-exam.html'];

  let isNavigating = false;

  const getTheme = () => {
    const q = new URLSearchParams(location.search).get('theme');
    if (VALID_THEMES.includes(q)) return q;
    try {
      const s = localStorage.getItem(THEME_KEY);
      if (VALID_THEMES.includes(s)) return s;
    } catch (_) {}
    const attr = document.documentElement.getAttribute('data-theme');
    return VALID_THEMES.includes(attr) ? attr : 'berry';
  };

  const withTheme = (url, theme) => {
    try {
      const u = new URL(url, location.href);
      u.searchParams.set('theme', theme);
      return u.toString();
    } catch (_) {
      return `${url}${url.includes('?') ? '&' : '?'}theme=${encodeURIComponent(theme)}`;
    }
  };

  const resetState = () => {
    isNavigating = false;
    document.body.classList.remove('is-leaving', 'is-entering');
    document.body.classList.add('is-ready');
    document.querySelectorAll('.track-card.is-launching').forEach((el) => el.classList.remove('is-launching'));
  };

  const goTo = (file, card) => {
    if (isNavigating) return;
    isNavigating = true;
    const theme = getTheme();
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    card?.classList.add('is-launching');
    document.body.classList.remove('is-ready');
    document.body.classList.add('is-leaving');
    location.href = withTheme(file, theme);
  };

  const openTrack = async (id, card) => {
    if (id !== 'code' && id !== 'gov-exam') return goTo(`./coming-soon.html?box=${id}`, card);
    const list = id === 'code' ? CODE_CANDIDATES : GOV_CANDIDATES;
    if (location.protocol === 'file:') return goTo(list[0], card);
    for (const p of list) {
      try {
        const r = await fetch(p, { cache: 'no-store' });
        if (r.ok) return goTo(p, card);
      } catch (_) {}
    }
    goTo(list[0], card);
  };

  const openAi = () => {
    const theme = getTheme();
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    const url = withTheme(AI_URL, theme);
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    if (!w) location.href = url;
  };

  const bindCards = () => {
    const theme = getTheme();
    const back = document.getElementById('backHomeBtn');
    if (back) {
      back.setAttribute('href', `./index.html?theme=${encodeURIComponent(theme)}`);
      if (!back.dataset.bound) {
        back.dataset.bound = '1';
        back.addEventListener('click', (e) => {
          e.preventDefault();
          goTo('./index.html', null);
        });
      }
    }

    document.querySelectorAll('.track-card').forEach((card) => {
      const id = card.getAttribute('data-id');
      const active = true;
      if (!active || card.classList.contains('is-locked')) {
        card.classList.remove('is-clickable');
        card.classList.add('is-locked', 'is-coming-soon');
        card.setAttribute('aria-disabled', 'true');
        return;
      }
      if (card.dataset.bound) return;
      card.dataset.bound = '1';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.addEventListener('click', (e) => { e.preventDefault(); openTrack(id, card); });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTrack(id, card); }
      });
    });
  };

  const bindFab = () => {
    const fab = document.getElementById('aiFabBtn');
    if (!fab || fab.dataset.bound) return;
    fab.dataset.bound = '1';
    fab.style.pointerEvents = 'auto';
    fab.style.zIndex = '2147483645';

    let dragging = false, moved = false, sx = 0, sy = 0, ol = 0, ot = 0;
    fab.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; moved = false;
      const r = fab.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ol = r.left; ot = r.top;
      fab.style.right = fab.style.bottom = 'auto';
      fab.style.left = `${ol}px`; fab.style.top = `${ot}px`;
      try { fab.setPointerCapture(e.pointerId); } catch (_) {}
    });
    fab.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 8) moved = true;
      fab.style.left = `${Math.max(12, Math.min(innerWidth - fab.offsetWidth - 12, ol + dx))}px`;
      fab.style.top = `${Math.max(12, Math.min(innerHeight - fab.offsetHeight - 12, ot + dy))}px`;
    });
    const stop = (e) => {
      if (!dragging) return;
      dragging = false;
      try { fab.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    fab.addEventListener('pointerup', stop);
    fab.addEventListener('pointercancel', stop);
    fab.addEventListener('click', (e) => {
      e.preventDefault();
      if (moved) { moved = false; return; }
      openAi();
    });
  };

  const init = () => { resetState(); bindCards(); bindFab(); };
  addEventListener('pageshow', init);
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', init, { once: true }) : init();
})();
