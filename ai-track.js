const THEME_KEY = 'shiv_hq_theme';
const API_BASE_KEY = 'shiv_hq_api_base';
const SESSIONS_KEY = 'shiv_hq_ai_sessions_v2';
const ACTIVE_SESSION_KEY = 'shiv_hq_ai_active_session_v2';
const VALID_THEMES = ['berry', 'matcha', 'peach', 'cobalt', 'bubblegum', 'volt', 'neon'];

const THEME_META_COLORS = {
  berry: '#3b0764',
  matcha: '#0f2922',
  peach: '#4a1d1f',
  cobalt: '#0c1e4a',
  bubblegum: '#4a154b',
  volt: '#111317',
  neon: '#05070a',
};

function getApiBase() {
  const injected = (window.__HTR_API_BASE__ || document.body?.dataset?.apiBase || '').trim();
  if (injected) return injected.replace(/\/+$/, '');
  try {
    const saved = (localStorage.getItem(API_BASE_KEY) || '').trim();
    if (saved) return saved.replace(/\/+$/, '');
  } catch (_) {}
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return window.location.port === '3000' ? '' : 'http://localhost:3000';
  }
  return '';
}

function getApiEndpoint() {
  const base = getApiBase();
  return base ? `${base}/api/chat` : '/api/chat';
}

const params = new URLSearchParams(window.location.search);
let activeTheme = params.get('theme') || window.__SHIV_ACTIVE_THEME__;
if (!VALID_THEMES.includes(activeTheme)) {
  try {
    activeTheme = localStorage.getItem(THEME_KEY) || 'berry';
  } catch (_) {
    activeTheme = 'berry';
  }
}
if (!VALID_THEMES.includes(activeTheme)) activeTheme = 'berry';

document.documentElement.setAttribute('data-theme', activeTheme);
document.body.setAttribute('data-theme', activeTheme);

const themeMeta = document.getElementById('themeMeta');
if (themeMeta) themeMeta.setAttribute('content', THEME_META_COLORS[activeTheme]);

const backDashBtn = document.getElementById('backDashBtn');
if (backDashBtn) backDashBtn.href = `./dashboard.html?theme=${encodeURIComponent(activeTheme)}`;

try {
  localStorage.setItem(THEME_KEY, activeTheme);
} catch (_) {}

requestAnimationFrame(() => {
  setTimeout(() => document.body.classList.remove('is-entering'), 580);
});

const feedEl = document.getElementById('chatFeed');
const formEl = document.getElementById('chatForm');
const inputEl = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearChatBtn');
const tempBtn = document.getElementById('tempChatBtn');
const historyBtn = document.getElementById('historyBtn');
const apiConfigBtn = document.getElementById('apiConfigBtn');
const newChatBtn = document.getElementById('newChatBtn');
const drawerNewChatBtn = document.getElementById('drawerNewChatBtn');
const historyPanel = document.getElementById('historyPanel');
const historyList = document.getElementById('historyList');
const statusEl = document.getElementById('aiStatus');

function defaultWelcome(isTemp = false) {
  return [
    {
      role: 'assistant',
      content: isTemp
        ? 'Temp Chat ON hai Shiv 👻 — ye messages save nahi honge.'
        : 'Yo Shiv! hTr AI ready hai. Kuch bhi puch — code, doubts, ya placement prep. 😎',
    },
  ];
}

function loadSessions() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SESSIONS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

let isTempMode = false;
let tempMessages = defaultWelcome(true);

let sessions = loadSessions();
let activeSessionId = '';
try {
  activeSessionId = localStorage.getItem(ACTIVE_SESSION_KEY) || '';
} catch (_) {}

if (!sessions.length) {
  activeSessionId = `chat_${Date.now()}`;
  sessions = [{ id: activeSessionId, title: 'New Chat', messages: defaultWelcome(false) }];
} else if (!sessions.some((s) => s.id === activeSessionId)) {
  activeSessionId = sessions[0].id;
}

function getActiveSession() {
  return sessions.find((s) => s.id === activeSessionId) || sessions[0];
}

function getCurrentMessages() {
  return isTempMode ? tempMessages : getActiveSession().messages;
}

function saveSessions() {
  try {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions.slice(0, 30)));
    localStorage.setItem(ACTIVE_SESSION_KEY, activeSessionId);
  } catch (_) {}
}

function syncTempUi() {
  if (!tempBtn) return;
  tempBtn.textContent = isTempMode ? 'Temp: On' : 'Temp: Off';
  tempBtn.classList.toggle('is-active', isTempMode);
  tempBtn.setAttribute('aria-pressed', String(isTempMode));
  if (statusEl) {
    statusEl.textContent = isTempMode
      ? 'Temp mode • Not saved to history'
      : 'Ready • Saved chat history active';
  }
}

function createNewChatSession() {
  isTempMode = false;
  activeSessionId = `chat_${Date.now()}`;
  sessions.unshift({ id: activeSessionId, title: 'New Chat', messages: defaultWelcome(false) });
  saveSessions();
  historyPanel?.classList.add('hidden');
  syncTempUi();
  renderMessages();
  renderHistory();
}

function renderHistory() {
  if (!historyList) return;
  historyList.innerHTML = '';

  sessions.forEach((s) => {
    const row = document.createElement('div');
    row.className = 'history-row';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `history-item${!isTempMode && s.id === activeSessionId ? ' is-active' : ''}`;
    btn.textContent = s.title || 'Untitled Chat';
    btn.addEventListener('click', () => {
      isTempMode = false;
      activeSessionId = s.id;
      saveSessions();
      syncTempUi();
      renderMessages();
      renderHistory();
      historyPanel?.classList.add('hidden');
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'history-del';
    delBtn.textContent = '×';
    delBtn.title = 'Delete chat';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sessions = sessions.filter((item) => item.id !== s.id);
      if (!sessions.length) {
        activeSessionId = `chat_${Date.now()}`;
        sessions = [{ id: activeSessionId, title: 'New Chat', messages: defaultWelcome(false) }];
      } else if (activeSessionId === s.id) {
        activeSessionId = sessions[0].id;
      }
      saveSessions();
      renderMessages();
      renderHistory();
    });

    row.append(btn, delBtn);
    historyList.append(row);
  });
}

function renderMessages(list = getCurrentMessages(), showTyping = false) {
  if (!feedEl) return;
  feedEl.innerHTML = '';

  list.forEach((m) => {
    const bubble = document.createElement('div');
    bubble.className = `msg ${m.role === 'user' ? 'user' : 'assistant'}${m.error ? ' is-error' : ''}`;
    bubble.textContent = m.content;
    feedEl.append(bubble);
  });

  if (showTyping) {
    const typing = document.createElement('div');
    typing.className = 'msg assistant is-typing';
    typing.innerHTML =
      '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    feedEl.append(typing);
  }

  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

inputEl?.addEventListener('input', () => {
  inputEl.style.height = 'auto';
  inputEl.style.height = `${Math.min(inputEl.scrollHeight, 140)}px`;
});

inputEl?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    formEl?.requestSubmit();
  }
});

tempBtn?.addEventListener('click', () => {
  isTempMode = !isTempMode;
  if (isTempMode) tempMessages = defaultWelcome(true);
  historyPanel?.classList.add('hidden');
  syncTempUi();
  renderMessages();
  renderHistory();
});

newChatBtn?.addEventListener('click', createNewChatSession);
drawerNewChatBtn?.addEventListener('click', createNewChatSession);

historyBtn?.addEventListener('click', () => {
  renderHistory();
  historyPanel?.classList.toggle('hidden');
});

apiConfigBtn?.addEventListener('click', () => {
  const current = getApiBase();
  const next = window.prompt(
    'Live backend base URL daalo (e.g. https://shiv-hq-api.onrender.com):',
    current
  );
  if (next === null) return;
  const cleaned = next.trim().replace(/\/+$/, '');
  try {
    localStorage.setItem(API_BASE_KEY, cleaned);
  } catch (_) {}
  if (statusEl) {
    statusEl.textContent = cleaned ? `API: ${cleaned}` : 'API: relative /api/chat';
  }
});

clearBtn?.addEventListener('click', () => {
  if (isTempMode) {
    tempMessages = defaultWelcome(true);
    renderMessages();
    return;
  }
  const current = getActiveSession();
  current.title = 'New Chat';
  current.messages = [{ role: 'assistant', content: 'Chat clear ho gaya Shiv. 🚀' }];
  saveSessions();
  renderMessages();
  renderHistory();
});

formEl?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const prompt = (inputEl?.value || '').trim();
  if (!prompt) return;

  const endpoint = getApiEndpoint();
  const isHostedOrigin =
    window.location.protocol.startsWith('http') &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';

  if (isHostedOrigin && !getApiBase()) {
    const msg =
      'Live backend URL set nahi hai. Upar "API URL" button dabake apna deployed server.js URL daalo.';
    renderMessages([...getCurrentMessages(), { role: 'assistant', error: true, content: msg }], false);
    if (statusEl) statusEl.textContent = 'Set live API URL to chat';
    return;
  }

  const targetList = getCurrentMessages();
  targetList.push({ role: 'user', content: prompt });

  if (!isTempMode) {
    const session = getActiveSession();
    if (session.title === 'New Chat') session.title = prompt.slice(0, 32);
    saveSessions();
  }

  inputEl.value = '';
  inputEl.style.height = 'auto';
  if (sendBtn) sendBtn.disabled = true;
  if (statusEl) statusEl.textContent = 'hTr AI soch raha hai...';

  renderMessages(targetList, true);

  const historyForApi = targetList
    .filter((m) => !m.error)
    .map(({ role, content }) => ({ role, content }));

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: historyForApi }),
    });

    const rawText = await res.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch (_) {
      throw new Error(
        `HTTP ${res.status} at ${endpoint} ne HTML/non-JSON diya: ${rawText
          .slice(0, 90)
          .replace(/\s+/g, ' ')}`
      );
    }

    if (!res.ok) {
      throw new Error(data?.error || `HTTP ${res.status}`);
    }

    const reply = data?.reply || data?.message || 'Empty response aaya.';
    targetList.push({ role: 'assistant', content: reply });

    if (!isTempMode) {
      saveSessions();
      renderHistory();
    }
    renderMessages(targetList, false);
    syncTempUi();
  } catch (err) {
    renderMessages(
      [...targetList, { role: 'assistant', error: true, content: `Error: ${err.message}` }],
      false
    );
    if (statusEl) statusEl.textContent = 'Connection issue • Check API URL or server';
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    inputEl?.focus();
  }
});

saveSessions();
syncTempUi();
renderHistory();
renderMessages();
