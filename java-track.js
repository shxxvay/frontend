const THEME_KEY = 'shiv_hq_theme';
const DONE_KEY = 'shiv_hq_java_done_v1';
const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];

const THEME_META_COLORS = {
  berry: '#3b0764', matcha: '#0f2922', peach: '#4a1d1f',
  cobalt: '#0c1e4a', bubblegum: '#4a154b', volt: '#111317', neon: '#05070a',
};

// =========================================================================
// EDIT ONLY HERE: 45 Java Chapters
// - title: Topic / Chapter name shown on screen
// - youtube: Direct YouTube lecture link (keep "" if not added yet)
// =========================================================================
const JAVA_CHAPTERS = [
  { id: 'ch-01', title: 'Chapter 1: Basics', youtube: 'https://youtu.be/m3fg2PRY1u4?si=Ek1bWeBoJ-JjY0ag' },
  { id: 'ch-02', title: 'Chapter 2: If-Else', youtube: 'https://youtu.be/D96vIVeRQhk?si=CVAl9FbYL7uomgr9' },
  { id: 'ch-03', title: 'Chapter 3: Loops', youtube: 'https://youtu.be/h0S6HUpyWQE?si=37oG7EPRxQ5GNTBa' },
  { id: 'ch-04', title: 'Chapter 4: Patterns Printing', youtube: 'https://youtu.be/ml5hopd2Ycw?si=sY_iv8qkjK16gUq7' },
  { id: 'ch-05', title: 'Chapter 5: Methods/Functions', youtube: 'https://youtu.be/NDO_hnHrsTk?si=yNQMu1zhwUN25ovX' },
  { id: 'ch-06', title: 'Chapter 6: Arrays', youtube: 'https://youtu.be/_MwptrixhCs?si=1sEOc4ctQbLIZcQw' },
  { id: 'ch-07', title: 'Chapter 7: Time And Space Complexity', youtube: 'https://youtu.be/s1OHQ1kNHsM?si=j64nDvIu-WV5U4Dy' },
  { id: 'ch-08', title: 'Chapter 8: Bubble, Selection And Insertion Sort', youtube: 'https://youtu.be/Aa5gV3o7Rno?si=FAbqhU9K9SA8lTWg' },
  { id: 'ch-09', title: 'Chapter 9: Binary Search', youtube: 'https://youtu.be/GeO3HQNnpoE?si=YqD4jmdV9AEbxPtL' },
  { id: 'ch-10', title: 'Chapter 10: Strings', youtube: 'https://youtu.be/bIyit0VaJp8?si=H5b9M3UAyh7sNGuW' },
  { id: 'ch-11', title: 'Chapter 11: 2D Arrays', youtube: 'https://youtu.be/ohIucTEqkVk?si=EplzEh63STGEBjIL' },
  { id: 'ch-12', title: 'Chapter 12: Recursion-1', youtube: 'https://youtu.be/UTutbbpOLgE?si=MT9JmlhjxcA_FpxS' },
  { id: 'ch-13', title: 'Chapter 13: Recursion-2', youtube: 'https://youtu.be/hJmHJSyGAaI?si=cQ0bcvE1B0xTmERA' },
  { id: 'ch-14', title: 'Chapter 14: Merge Sort', youtube: 'https://youtu.be/w9ezyAKdT44?si=VS5_LFLgxomqJb5_' },
  { id: 'ch-15', title: 'Chapter 15: Cyclic Sort', youtube: 'https://youtu.be/LLcjZ768dik?si=TuGF3f02Fz91q0kG' },
  { id: 'ch-16', title: 'Chapter 16: OOP', youtube: 'https://youtu.be/BPABIrkX50M?si=mW3CLqACGgxEDLYM' },
  { id: 'ch-17', title: 'Chapter 17: Linked List-1', youtube: 'https://youtu.be/vMbyRcCabig?si=jsPELAp4I0U1DHfI' },
  { id: 'ch-18', title: 'Chapter 18: Linked List-2', youtube: 'https://youtu.be/BouH1UmDabE?si=W5gb9cjjnJDeRraChttps://youtu.be/BouH1UmDabE?si=W5gb9cjjnJDeRraC' },
  { id: 'ch-19', title: 'Chapter 19: Stacks', youtube: 'https://youtu.be/aM5HOT7IxWE?si=IATCYltHMlN-_I6I' },
  { id: 'ch-20', title: 'Chapter 20: Queues', youtube: 'https://youtu.be/Wx02SYibTQ8?si=zzCHln80dygts3Pj' },
  { id: 'ch-21', title: 'Chapter 21: Binary Tree-1', youtube: 'https://youtu.be/xpyAAGIezVA?si=mW_FZBIfMfYRfB7V' },
  { id: 'ch-22', title: 'Chapter 22: Binart Tree-2', youtube: 'https://youtu.be/_BkqFXyKt2E?si=QLXOoiCxNm_qoxUX' },
  { id: 'ch-23', title: 'Chapter 23: Binary Search Tree-1', youtube: 'https://youtu.be/lDAGfNUrzRQ?si=NYb4Eu3Yg3FttEwf' },
  { id: 'ch-24', title: 'Chapter 24: Binary Search Tree-2', youtube: 'https://youtu.be/Cc4z3N33KFc?si=7dA_xR_HRHoccaSn' },
  { id: 'ch-25', title: 'Chapter 25: Heap 01', youtube: 'https://youtu.be/i8X7cLJXsro?si=mQjrbaLQnmcfNzEC' },
  { id: 'ch-26', title: 'Chapter 26: Heap 02', youtube: 'https://youtu.be/IZz-Q4L5c4A?si=6tn3nmacTzQ0Q7gy' },
  { id: 'ch-27', title: 'Chapter 27: HashMap 01', youtube: 'https://youtu.be/0DJifcw2UGI?si=ULIHwntYU1NbB22f' },
  { id: 'ch-28', title: 'Chapter 28: HashMap 02', youtube: 'https://youtu.be/pAho3GrFHPA?si=86b49f9BBFBAUK8W' },
  { id: 'ch-29', title: 'Chapter 29: Bit Manipulation', youtube: 'https://youtu.be/cXHU1Zej4qA?si=BdIqEt-3D0536HkW' },
  { id: 'ch-30', title: 'Chapter 30: DP 01', youtube: 'https://youtu.be/NCzwXEutr30?si=B_xar6kXHJGJ5LaO' },
  { id: 'ch-31', title: 'Chapter 31: DP 02', youtube: 'https://youtu.be/Qg5fj0ruhEI?si=9b8KzM0i6VvRGDSp' },
  { id: 'ch-32', title: 'Chapter 32: DP 03', youtube: 'https://youtu.be/ZLrE8tOGZrA?si=iIKF9-wMR_S8y96o' },
  { id: 'ch-33', title: 'Chapter 33: Binary Search On Answer', youtube: 'https://youtu.be/B2UY-pXdE2E?si=apWBiZuw3HHx3yPT' },
  { id: 'ch-34', title: 'Chapter 34: Backtracking', youtube: 'https://youtu.be/5iA-PZydN5k?si=BaLGZqt_3cwG2ZaX' },
  { id: 'ch-35', title: 'Chapter 35: Graph', youtube: 'https://youtu.be/cH3mvlMcCrU?si=Nvqt7amS7V2wtUkN' },
  { id: 'ch-36', title: 'Chapter 36: COMING SOON', youtube: '' },
  { id: 'ch-37', title: 'Chapter 37: COMING SOON', youtube: '' },
  { id: 'ch-38', title: 'Chapter 38: COMING SOON', youtube: '' },
  { id: 'ch-39', title: 'Chapter 39: COMING SOON', youtube: '' },
  { id: 'ch-40', title: 'Chapter 40: COMING SOON', youtube: '' },
  { id: 'ch-41', title: 'Chapter 41: COMING SOON', youtube: '' },
  { id: 'ch-42', title: 'Chapter 42: COMING SOON', youtube: '' },
  { id: 'ch-43', title: 'Chapter 43: COMING SOON', youtube: '' },
  { id: 'ch-44', title: 'Chapter 44: COMING SOON', youtube: '' },
  { id: 'ch-45', title: 'Chapter 45: COMING SOON', youtube: '' },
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
const progressEl = document.getElementById('javaProgress');

function updateProgress() {
  const doneCount = JAVA_CHAPTERS.filter((ch) => Boolean(doneMap[ch.id])).length;
  if (progressEl) {
    progressEl.textContent = `${doneCount} / ${JAVA_CHAPTERS.length} Done`;
  }
}

function renderChapters() {
  if (!listEl) return;
  listEl.innerHTML = '';

  JAVA_CHAPTERS.forEach((ch, idx) => {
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
