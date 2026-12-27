const VALID_THEMES = ["berry", "matcha", "peach", "cobalt", "bubblegum", "volt", "neon"];
const META_THEMES = {
  berry: "#3b0764", matcha: "#0f2922", peach: "#4a1d1f",
  cobalt: "#0c1e4a", bubblegum: "#4a154b", volt: "#111317", neon: "#05070a",
};
const THEME_KEY = "shiv_hq_theme";

function getTheme() {
  const q = new URLSearchParams(window.location.search).get("theme");
  if (VALID_THEMES.includes(q)) return q;
  try {
    const s = localStorage.getItem(THEME_KEY);
    if (VALID_THEMES.includes(s)) return s;
  } catch (_) {}
  return "berry";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.body.setAttribute("data-theme", theme);
  const meta = document.getElementById("themeMeta");
  if (meta && META_THEMES[theme]) meta.setAttribute("content", META_THEMES[theme]);
  const backBtn = document.getElementById("backDashboardBtn");
  if (backBtn) backBtn.setAttribute("href", `./dashboard.html?theme=${encodeURIComponent(theme)}`);
}

applyTheme(getTheme());

let isLeaving = false;

function triggerGovEnter() {
  isLeaving = false;
  document.body.classList.remove("gov-exit", "is-leaving", "is-entering", "gov-enter");
  void document.body.offsetWidth;
  document.body.classList.add("gov-enter", "is-ready");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", triggerGovEnter, { once: true });
} else {
  triggerGovEnter();
}
window.addEventListener("pageshow", triggerGovEnter);

document.getElementById("backDashboardBtn")?.addEventListener("click", (e) => {
  const href = e.currentTarget.getAttribute("href");
  if (!href || isLeaving) return;
  e.preventDefault();
  isLeaving = true;
  document.body.classList.remove("gov-enter", "is-ready");
  document.body.classList.add("gov-exit", "is-leaving");
  setTimeout(() => window.location.assign(href), 450);
});

document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
  const cur = getTheme();
  const next = VALID_THEMES[(VALID_THEMES.indexOf(cur) + 1) % VALID_THEMES.length];
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  applyTheme(next);
});

window.addEventListener("storage", (e) => {
  if (e.key === THEME_KEY) applyTheme(getTheme());
});

const BOXES = [
  { id: 1, title: "Math", type: "tracker" },
  { id: 2, title: "Reasoning", type: "tracker" },
  { id: 3, title: "G.K & Current Affairs", type: "tracker" },
  { id: 4, title: "History", type: "tracker" },
  { id: 5, title: "Geography", type: "tracker" },
  { id: 6, title: "Politics", type: "tracker" },
  { id: 7, title: "Economics", type: "tracker" },
  { id: 8, title: "Science", type: "tracker" },
  { id: 9, title: "English", type: "tracker" },
  { id: 10, title: "Typing Test", type: "typing" },
  ...Array.from({ length: 10 }, (_, i) => ({ id: 11 + i, title: "Coming Soon", type: "soon" })),
];

const STORAGE_PREFIX = "htr_gov_exam_box_";
const grid = document.getElementById("boxesGrid");

function getBoxData(id) {
  try {
    const d = JSON.parse(localStorage.getItem(STORAGE_PREFIX + id) || "{}");
    return {
      remaining: typeof d.remaining === "string" ? d.remaining : "",
      history: Array.isArray(d.history) ? d.history : [],
    };
  } catch {
    return { remaining: "", history: [] };
  }
}

function saveBoxData(id, data) {
  try { localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(data)); } catch (_) {}
}

function handleBoxLaunch(el, action) {
  el.classList.add("is-launching");
  setTimeout(() => {
    el.classList.remove("is-launching");
    action();
  }, 120);
}

function renderGrid() {
  if (!grid) return;
  const frag = document.createDocumentFragment();
  BOXES.forEach((box) => {
    const el = document.createElement("button");
    el.type = "button";
    const clickable = box.type !== "soon";
    el.className = "gov-box" + (clickable ? " is-clickable" : " is-soon");

    let sub = "Coming Soon";
    if (box.type === "tracker") {
      const n = getBoxData(box.id).history.length;
      sub = `${n} saved log${n === 1 ? "" : "s"}`;
    } else if (box.type === "typing") {
      sub = "10 Passages • Custom Words";
    }

    el.innerHTML = `
      <div>
        <div class="gov-box-num">BOX ${String(box.id).padStart(2, "0")}</div>
        <div class="gov-box-title">${box.title}</div>
      </div>
      <div class="gov-box-sub">${sub}</div>
    `;

    if (box.type === "tracker") el.addEventListener("click", () => handleBoxLaunch(el, () => openTracker(box)));
    else if (box.type === "typing") el.addEventListener("click", () => handleBoxLaunch(el, openTyping));
    frag.appendChild(el);
  });
  grid.replaceChildren(frag);
}

const trackerModal = document.getElementById("trackerModal");
const trackerTitle = document.getElementById("trackerTitle");
const doneTodayInput = document.getElementById("doneTodayInput");
const remainingInput = document.getElementById("remainingInput");
const saveTrackerBtn = document.getElementById("saveTrackerBtn");
const saveStatus = document.getElementById("saveStatus");
const historyList = document.getElementById("historyList");
const closeTrackerBtn = document.getElementById("closeTrackerBtn");
let activeBox = null;

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function openTracker(box) {
  activeBox = box;
  const d = getBoxData(box.id);
  trackerTitle.textContent = `${box.id}. ${box.title}`;
  doneTodayInput.value = "";
  remainingInput.value = d.remaining || "";
  saveStatus.textContent = "";
  renderHistory(d.history);
  trackerModal.classList.remove("hidden");
}

function closeTracker() {
  trackerModal.classList.add("hidden");
  activeBox = null;
}

closeTrackerBtn?.addEventListener("click", closeTracker);
trackerModal?.addEventListener("click", (e) => { if (e.target === trackerModal) closeTracker(); });

function renderHistory(history) {
  historyList.innerHTML = history.length ? "" : `<p class="gov-meta">Abhi koi entry save nahi hai.</p>`;
  history.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "gov-history-item";
    row.innerHTML = `
      <div class="gov-history-top">
        <span>${esc(item.date)}</span>
        <button class="gov-del-btn" type="button">Delete</button>
      </div>
      <div><strong>Done:</strong> ${esc(item.done || "—")}</div>
      <div style="margin-top:4px;"><strong>Remaining:</strong> ${esc(item.remaining || "—")}</div>
    `;
    row.querySelector(".gov-del-btn").addEventListener("click", () => {
      const d = getBoxData(activeBox.id);
      d.history.splice(idx, 1);
      saveBoxData(activeBox.id, d);
      renderHistory(d.history);
      renderGrid();
    });
    historyList.appendChild(row);
  });
}

saveTrackerBtn?.addEventListener("click", () => {
  if (!activeBox) return;
  const done = doneTodayInput.value.trim();
  const remaining = remainingInput.value.trim();
  if (!done && !remaining) { saveStatus.textContent = "Kuch likho pehle!"; return; }
  const d = getBoxData(activeBox.id);
  d.remaining = remaining;
  const date = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  d.history.unshift({ date, done, remaining });
  saveBoxData(activeBox.id, d);
  doneTodayInput.value = "";
  saveStatus.textContent = "Saved!";
  renderHistory(d.history);
  renderGrid();
});

const PASSAGES = [
  { title: "Governance", text: "Public administration plays a vital role in national development. Transparent institutions, accountable officers, and timely policy execution build citizen trust across every district." },
  { title: "Polity", text: "The Constitution of India establishes a sovereign, socialist, secular, and democratic republic. Fundamental rights protect liberty while directive principles guide welfare." },
  { title: "Economy", text: "Fiscal discipline, digital payments, and modern logistics strengthen economic resilience. Small enterprises expand employment while lowering supply chain friction." },
  { title: "History", text: "Inscriptions, coins, and monuments reveal ancient trade routes, urban planning, and administrative reforms that shaped regional governance." },
  { title: "Geography", text: "Monsoon winds, river basins, and plateau terrain govern cropping calendars. Coastal corridors link markets and demand disaster resilience." },
  { title: "Science", text: "Scientific temper depends on evidence, falsifiable hypotheses, and repeatable experiments across medicine, energy storage, and space telemetry." },
  { title: "Current Affairs", text: "Global summits, trade agreements, and public health missions require aspirants to connect daily news with constitutional institutions." },
  { title: "Judiciary", text: "An independent judiciary upholds constitutional supremacy, provides legal aid, and ensures timely resolution of disputes." },
  { title: "Ethics", text: "Integrity in civil service requires neutrality, empathy, proportional decisions, and clear written records under pressure." },
  { title: "Exam Strategy", text: "Daily practice in aptitude, reasoning, and comprehension builds speed with accuracy. Review every mock error before moving ahead." },
];

const typingModal = document.getElementById("typingModal");
const closeTypingBtn = document.getElementById("closeTypingBtn");
const durationSelect = document.getElementById("durationSelect");
const wordCountInput = document.getElementById("wordCountInput");
const passageSelect = document.getElementById("passageSelect");
const restartTypingBtn = document.getElementById("restartTypingBtn");
const timeLeftEl = document.getElementById("timeLeft");
const wpmDisplay = document.getElementById("wpmDisplay");
const accuracyDisplay = document.getElementById("accuracyDisplay");
const errorsDisplay = document.getElementById("errorsDisplay");
const passageMeta = document.getElementById("passageMeta");
const passageDisplay = document.getElementById("passageDisplay");
const typingInput = document.getElementById("typingInput");
const typingResult = document.getElementById("typingResult");

let timer = null, duration = 60, timeLeft = 60, started = false, currentPassage = "", lastIdx = -1;

function nextPassageIdx() {
  const v = passageSelect.value;
  if (v !== "random") {
    const i = Number(v);
    if (PASSAGES[i]) { lastIdx = i; return i; }
  }
  const pool = PASSAGES.map((_, i) => i).filter((i) => i !== lastIdx);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  lastIdx = pick;
  return pick;
}

function buildText(base, count) {
  const words = base.trim().split(/\s+/);
  const n = Math.min(250, Math.max(15, Number(count) || 45));
  const out = [];
  for (let i = 0; i < n; i++) out.push(words[i % words.length]);
  return { text: out.join(" "), n };
}

function renderPassage(typed = "") {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < currentPassage.length; i++) {
    const s = document.createElement("span");
    s.textContent = currentPassage[i];
    if (i < typed.length) s.className = typed[i] === currentPassage[i] ? "ok" : "bad";
    else if (i === typed.length) s.className = "cur";
    frag.appendChild(s);
  }
  passageDisplay.replaceChildren(frag);
}

function resetTyping({ keepPassage = false } = {}) {
  clearInterval(timer); timer = null;
  duration = Number(durationSelect.value) || 60;
  timeLeft = duration; started = false;
  const idx = keepPassage && lastIdx >= 0 ? lastIdx : nextPassageIdx();
  const built = buildText(PASSAGES[idx].text, wordCountInput.value);
  currentPassage = built.text;
  wordCountInput.value = String(built.n);
  passageMeta.textContent = `Passage ${String(idx + 1).padStart(2, "0")}/10 • ${PASSAGES[idx].title} • ${built.n} words`;
  timeLeftEl.textContent = `${timeLeft}s`;
  wpmDisplay.textContent = "0"; accuracyDisplay.textContent = "100%"; errorsDisplay.textContent = "0";
  typingInput.value = ""; typingInput.disabled = false;
  typingResult.classList.add("hidden"); typingResult.textContent = "";
  renderPassage("");
}

function finishTyping() {
  clearInterval(timer); timer = null;
  typingInput.disabled = true;
  typingResult.classList.remove("hidden");
  typingResult.textContent = `Done! Speed: ${wpmDisplay.textContent} WPM | Accuracy: ${accuracyDisplay.textContent} | Errors: ${errorsDisplay.textContent}`;
}

function tickStats() {
  const typed = typingInput.value;
  let ok = 0, err = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentPassage[i]) ok++; else err++;
  }
  const sec = Math.max(1, duration - timeLeft);
  wpmDisplay.textContent = String(Math.round(ok / 5 / (sec / 60)));
  accuracyDisplay.textContent = `${typed.length ? Math.round((ok / typed.length) * 100) : 100}%`;
  errorsDisplay.textContent = String(err);
  renderPassage(typed);
  if (typed.length >= currentPassage.length) finishTyping();
}

function openTyping() { typingModal.classList.remove("hidden"); resetTyping(); typingInput.focus(); }
function closeTyping() { clearInterval(timer); timer = null; typingModal.classList.add("hidden"); }

closeTypingBtn?.addEventListener("click", closeTyping);
typingModal?.addEventListener("click", (e) => { if (e.target === typingModal) closeTyping(); });
durationSelect?.addEventListener("change", () => resetTyping({ keepPassage: true }));
wordCountInput?.addEventListener("change", () => resetTyping({ keepPassage: true }));
passageSelect?.addEventListener("change", () => resetTyping());
restartTypingBtn?.addEventListener("click", () => resetTyping());

typingInput?.addEventListener("input", () => {
  if (!started) {
    started = true;
    timer = setInterval(() => {
      timeLeft--;
      timeLeftEl.textContent = `${Math.max(0, timeLeft)}s`;
      tickStats();
      if (timeLeft <= 0) finishTyping();
    }, 1000);
  }
  tickStats();
});

renderGrid();
