const THEME_KEY = 'shiv_hq_theme';
const DONE_KEY = 'shiv_hq_web_done_v1';
const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];

const THEME_META_COLORS = {
  berry: '#3b0764', matcha: '#0f2922', peach: '#4a1d1f',
  cobalt: '#0c1e4a', bubblegum: '#4a154b', volt: '#111317', neon: '#05070a',
};

// =========================================================================
// EDIT ONLY HERE: 10 HTML, CSS & JS Chapters
// - title: Topic / Chapter name shown on screen
// - youtube: Direct YouTube lecture link (keep "" if not added yet)
// =========================================================================
const WEB_CHAPTERS = [
  { id: 'web-01', title: 'Chapter 01: HTML', youtube: 'https://youtu.be/HcOc7P5BMi4?si=P0H8scHoVMdwKaQG' },
  { id: 'web-02', title: 'Chapter 02: CSS', youtube: 'https://youtu.be/ESnrn1kAD4E?si=CXIiGpJ2_XV2OMIk' },
  { id: 'web-03', title: 'Chapter 03: JAVASCRIPT', youtube: 'https://youtu.be/VlPiVmYuoqw?si=GPNFoVz5B1rwqVPC' },
  { id: 'web-04', title: 'Chapter 04: COMING SOON!', youtube: '' },
  { id: 'web-05', title: 'Chapter 05: COMING SOON!', youtube: '' },
  { id: 'web-06', title: 'Chapter 06: COMING SOON!', youtube: '' },
  { id: 'web-07', title: 'Chapter 07: COMING SOON!', youtube: '' },
  { id: 'web-08', title: 'Chapter 08: COMING SOON!', youtube: '' },
  { id: 'web-09', title: 'Chapter 09: COMING SOON!', youtube: '' },
  { id: 'web-10', title: 'Chapter 10: COMING SOON!', youtube: '' },
];
// =========================================================================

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

const backCodeBtn = document.getElementById('backCodeBtn');
if (backCodeBtn) backCodeBtn.href = `./code-track.html?theme=${encodeURIComponent(activeTheme)}`;

try { localStorage.setItem(THEME_KEY, activeTheme); } catch (_) {}

requestAnimationFrame(() => {
  setTimeout(() => document.body.classList.remove('is-entering'), 580);
});

let doneMap = {};
try {
  doneMap = JSON.parse(localStorage.getItem(DONE_KEY) || '{}') || {};
} catch (_) {
  doneMap = {};
}

const listEl = document.getElementById('chapterList');
const progressEl = document.getElementById('webProgress');

function updateProgress() {
  const doneCount = WEB_CHAPTERS.filter((ch) => Boolean(doneMap[ch.id])).length;
  if (progressEl) {
    progressEl.textContent = `${doneCount} / ${WEB_CHAPTERS.length} Done`;
  }
}

function renderChapters() {
  if (!listEl) return;
  listEl.innerHTML = '';

  WEB_CHAPTERS.forEach((ch, idx) => {
    const isDone = Boolean(doneMap[ch.id]);
    const hasLink = typeof ch.youtube === 'string' && ch.youtube.trim().length > 0;

    const card = document.createElement('article');
    card.className = `chapter-card${isDone ? ' is-done' : ''}`;

    const top = document.createElement('div');
    top.className = 'chapter-top';

    const meta = document.createElement('div');
    meta.className = 'chapter-meta';

    const num = document.createElement('span');
    num.className = 'chapter-num';
    num.textContent = `CH ${String(idx + 1).padStart(2, '0')}`;

    const title = document.createElement('h2');
    title.className = 'chapter-title';
    title.textContent = ch.title;

    meta.append(num, title);
    top.append(meta);

    const actions = document.createElement('div');
    actions.className = 'chapter-actions';

    const yt = document.createElement('a');
    yt.className = `yt-link${hasLink ? '' : ' is-empty'}`;
    yt.textContent = hasLink ? '▶ Watch Lecture' : 'No Link Yet';
    if (hasLink) {
      yt.href = ch.youtube.trim();
      yt.target = '_blank';
      yt.rel = 'noopener noreferrer';
    } else {
      yt.setAttribute('aria-disabled', 'true');
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'done-btn';
    btn.textContent = isDone ? '✓ Done' : 'Mark Done';
    btn.addEventListener('click', () => {
      doneMap[ch.id] = !doneMap[ch.id];
      try { localStorage.setItem(DONE_KEY, JSON.stringify(doneMap)); } catch (_) {}
      renderChapters();
    });

    actions.append(yt, btn);
    card.append(top, actions);
    listEl.append(card);
  });

  updateProgress();
}

renderChapters();
