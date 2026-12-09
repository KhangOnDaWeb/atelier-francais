// Atelier Français — Interactive Application Logic (Vanilla JS)

const STORAGE_KEY = 'atelier_francais_state_v1';

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    uiLang: 'vi',
    theme: 'light',
    savedIds: ['bonjour', 'vouloir', 'bien-que', 'nuancer', 'apprehender'],
    mastery: {},       // { [dictId]: { box: 1..4, nextDue: timestamp } }
    dailyXp: {},       // { 'YYYY-MM-DD': number }
    reviewedToday: {}, // { 'YYYY-MM-DD': number }
    matchBest: 0
  };
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {}
}

const state = {
  progress: loadProgress(),
  view: 'translator', // translator | dictionary | scenarios | practice
  practiceTab: 'flashcards', // flashcards | builder | quiz | match
  // Translator
  srcLang: 'fr',
  dstLang: 'vi',
  inputText: LESSON_SENTENCES[0].fr,
  useOnline: false,
  sampleTopic: 'all',
  translationResult: null,
  selectedTokenIdx: 0,
  speechRate: 1.0,
  // Dictionary
  dictLevel: 'ALL',
  dictReg: 'ALL',
  dictSearch: '',
  dictOnlySaved: false,
  selectedDictId: DICTIONARY[0].id,
  // Flashcards
  fcDeck: 'all', // due | saved | all | A1..C2
  fcIndex: 0,
  fcFlipped: false,
  fcShowHint: false,
  // Sentence Builder
  builderIdx: 0,
  builderPool: [],
  builderAnswer: [],
  builderFeedback: null,
  builderShowHint: false,
  // Response Quiz
  quizIdx: 0,
  quizSelected: null,
  quizScore: 0,
  // Speed Match
  matchLevel: 'ALL',
  matchRunning: false,
  matchTimeLeft: 60,
  matchTimerId: null,
  matchPairs: [],
  matchLeft: [],
  matchRight: [],
  matchSelLeft: null,
  matchSelRight: null,
  matchMatchedIds: new Set(),
  matchScore: 0,
  matchCombo: 0,
  matchFinished: false
};

const t = () => I18N[state.progress.uiLang] || I18N.vi;
const lang = () => state.progress.uiLang;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._tid);
  showToast._tid = setTimeout(() => el.classList.remove('show'), 2200);
}

function speakFrench(text, rate = state.speechRate) {
  if (!('speechSynthesis' in window)) {
    showToast(lang() === 'vi' ? 'Trình duyệt không hỗ trợ đọc âm thanh.' : 'Speech synthesis unavailable.');
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'fr-FR';
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('fr'));
    if (frVoice) utter.voice = frVoice;
    window.speechSynthesis.speak(utter);
  } catch {}
}

function addXp(amount) {
  const key = todayKey();
  state.progress.dailyXp[key] = (state.progress.dailyXp[key] || 0) + amount;
  saveProgress();
  updateHeaderStats();
  showToast(t().xpEarned.replace('{xp}', amount));
}

function getTodayXp() {
  return state.progress.dailyXp[todayKey()] || 0;
}

function getTodayReviewed() {
  return state.progress.reviewedToday[todayKey()] || 0;
}

function getStreakDays() {
  let streak = 0;
  const now = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if ((state.progress.dailyXp[key] || 0) > 0) {
      streak++;
    } else if (i === 0) {
      // Allow today to still be in progress if yesterday had activity
      continue;
    } else {
      break;
    }
  }
  return streak;
}

function getLast7Days() {
  const res = [];
  const now = new Date();
  const labelsVi = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const labelsEn = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    res.push({
      label: lang() === 'vi' ? labelsVi[d.getDay()] : labelsEn[d.getDay()],
      done: (state.progress.dailyXp[key] || 0) > 0
    });
  }
  return res;
}

function isSaved(dictId) {
  return state.progress.savedIds.includes(dictId);
}

function toggleSaved(dictId) {
  if (!dictId) return;
  const idx = state.progress.savedIds.indexOf(dictId);
  if (idx >= 0) state.progress.savedIds.splice(idx, 1);
  else state.progress.savedIds.push(dictId);
  saveProgress();
  renderAll();
}

function regLabel(reg, short = false) {
  const dict = t();
  if (reg === 'familier') return short ? dict.regFamilierShort : dict.regFamilier;
  if (reg === 'soutenu') return short ? dict.regSoutenuShort : dict.regSoutenu;
  return short ? dict.regCourantShort : dict.regCourant;
}

// ==========================================
// TRANSLATOR VIEW
// ==========================================
async function runTranslation() {
  const res = await translateAndAnalyze(state.inputText, state.srcLang, state.dstLang, state.useOnline);
  state.translationResult = res;
  state.selectedTokenIdx = 0;
  renderTranslatorOutput();
}

function renderTranslatorView() {
  const dict = t();
  document.getElementById('trans-title').textContent = dict.transTitle;
  document.getElementById('src-lang-label').textContent = dict.sourceLabel;
  document.getElementById('dst-lang-label').textContent = dict.targetLabel;
  document.getElementById('swap-lang-btn').textContent = `⇄ ${dict.swapLang}`;
  document.getElementById('translate-btn').textContent = dict.translateBtn;
  document.getElementById('clear-btn').textContent = dict.clearBtn;
  document.getElementById('online-assist-text').textContent = dict.onlineAssistLabel;
  document.getElementById('online-assist-cb').checked = state.useOnline;
  document.getElementById('sample-lessons-title').textContent = dict.sampleLessons;

  // Populate language selects ensuring one side is always French
  const srcSel = document.getElementById('src-lang');
  const dstSel = document.getElementById('dst-lang');
  const langOptions = [
    { val: 'fr', label: dict.langFr },
    { val: 'vi', label: dict.langVi },
    { val: 'en', label: dict.langEn }
  ];
  srcSel.innerHTML = langOptions.map(o => `<option value="${o.val}" ${o.val === state.srcLang ? 'selected' : ''}>${o.label}</option>`).join('');
  const dstChoices = state.srcLang === 'fr' ? langOptions.filter(o => o.val !== 'fr') : [langOptions[0]];
  if (!dstChoices.some(o => o.val === state.dstLang)) state.dstLang = dstChoices[0].val;
  dstSel.innerHTML = dstChoices.map(o => `<option value="${o.val}" ${o.val === state.dstLang ? 'selected' : ''}>${o.label}</option>`).join('');

  const inputEl = document.getElementById('translator-input');
  inputEl.value = state.inputText;
  inputEl.placeholder = state.srcLang === 'fr'
    ? dict.inputPlaceholderFr
    : state.srcLang === 'vi' ? dict.inputPlaceholderVi : dict.inputPlaceholderEn;

  // Topic pills for sample lessons
  const topics = [
    { id: 'all', label: dict.topicAll },
    { id: 'greeting', label: dict.topicGreeting },
    { id: 'cafe', label: dict.topicCafe },
    { id: 'study', label: dict.topicStudy },
    { id: 'work', label: dict.topicWork },
    { id: 'debate', label: dict.topicDebate }
  ];
  document.getElementById('sample-topics').innerHTML = topics.map(tp =>
    `<button class="filter-pill ${state.sampleTopic === tp.id ? 'active' : ''}" data-topic="${tp.id}">${tp.label}</button>`
  ).join('');

  const filteredSamples = state.sampleTopic === 'all'
    ? LESSON_SENTENCES
    : LESSON_SENTENCES.filter(s => s.topic === state.sampleTopic);

  document.getElementById('sample-chips').innerHTML = filteredSamples.map(s => `
    <button class="sample-chip" data-sample-id="${s.id}">
      <span class="badge cefr-${s.level}" style="margin-right:6px;">${s.level}</span>
      <span>${escapeHtml(state.srcLang === 'vi' ? s.vi : state.srcLang === 'en' ? s.en : s.fr)}</span>
    </button>
  `).join('');

  renderTranslatorOutput();
}

function renderTranslatorOutput() {
  const dict = t();
  const outPanel = document.getElementById('translator-output-card');
  const analysisArea = document.getElementById('translator-analysis-area');
  const res = state.translationResult;

  if (!res) {
    outPanel.innerHTML = `<p class="muted">${escapeHtml(dict.inputPlaceholderFr)}</p>`;
    analysisArea.innerHTML = '';
    return;
  }

  const primaryText = res[res.dstLang] || res.fr;
  const thirdLang = ['vi', 'en', 'fr'].find(l => l !== res.srcLang && l !== res.dstLang);
  const thirdLabel = thirdLang === 'vi' ? dict.langVi : thirdLang === 'en' ? dict.langEn : dict.langFr;

  outPanel.innerHTML = `
    <div class="row-between">
      <div class="row-gap">
        <span class="badge cefr-${res.level}">${res.level}</span>
        <span class="reg-badge reg-${res.register}">${escapeHtml(regLabel(res.register))}</span>
      </div>
      <div class="row-gap">
        <button class="btn btn-sm" id="speak-fr-btn">🔊 ${escapeHtml(dict.listenFr)}</button>
        <button class="btn btn-sm" id="speed-toggle-btn">${state.speechRate < 1 ? escapeHtml(dict.slowSpeed) : escapeHtml(dict.normalSpeed)}</button>
        <button class="btn btn-sm" id="copy-trans-btn">${escapeHtml(dict.copyBtn)}</button>
      </div>
    </div>

    <div class="mt-12">
      <div class="meta-label">${escapeHtml(dict.langFr)}</div>
      <div class="output-french">${escapeHtml(res.fr)}</div>
    </div>

    <div class="card-subtle">
      <div class="meta-label">${escapeHtml(dict.resultTranslation)} (${escapeHtml(res.dstLang === 'vi' ? dict.langVi : res.dstLang === 'en' ? dict.langEn : dict.langFr)})</div>
      <div class="output-translation">${escapeHtml(primaryText)}</div>
      ${thirdLang ? `
        <div class="output-parallel">
          <strong>${escapeHtml(dict.otherLangTranslation)} (${escapeHtml(thirdLabel)}):</strong> ${escapeHtml(res[thirdLang])}
        </div>
      ` : ''}
    </div>

    ${!res.isCurated ? `
      <div class="muted" style="font-size:12px;margin-top:10px;">
        ${escapeHtml(res.isOnline ? dict.onlineTranslationBadge : dict.customTranslationNotice)}
      </div>
    ` : ''}
  `;

  // Bind output buttons
  document.getElementById('speak-fr-btn')?.addEventListener('click', () => speakFrench(res.fr));
  document.getElementById('speed-toggle-btn')?.addEventListener('click', () => {
    state.speechRate = state.speechRate < 1 ? 1.0 : 0.75;
    renderTranslatorOutput();
    speakFrench(res.fr, state.speechRate);
  });
  document.getElementById('copy-trans-btn')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(primaryText).catch(() => {});
    showToast(dict.copied);
  });

  // Render Word-by-Word Context + Grammar Structure + Responses
  const selectedWord = res.words[state.selectedTokenIdx] || res.words[0];
  const isVi = lang() === 'vi';

  const grammarHtml = res.grammar
    ? `
      <div class="mt-12">
        <div style="font-weight:700;font-size:15px;">${escapeHtml(isVi ? res.grammar.titleVi : res.grammar.titleEn)}</div>
        <p class="secondary" style="margin:6px 0 0;font-size:14px;">${escapeHtml(isVi ? res.grammar.explanationVi : res.grammar.explanationEn)}</p>
        <div class="tip-box"><strong>${escapeHtml(dict.grammarTip)}:</strong> ${escapeHtml(isVi ? res.grammar.tipVi : res.grammar.tipEn)}</div>
      </div>
    `
    : `
      <div class="mt-12">
        <div class="meta-label" style="margin-bottom:8px;">${escapeHtml(dict.detectedStructures)}</div>
        ${res.findings.map(f => `
          <div class="card-subtle" style="margin-bottom:8px;">
            <div style="font-weight:700;font-size:14px;">${escapeHtml(isVi ? f.titleVi : f.titleEn)}</div>
            <div class="secondary" style="font-size:13.5px;margin-top:4px;">${escapeHtml(isVi ? f.descVi : f.descEn)}</div>
          </div>
        `).join('')}
      </div>
    `;

  analysisArea.innerHTML = `
    <div class="analysis-grid">
      <div class="card">
        <div class="meta-label">${escapeHtml(dict.wordContextTitle)}</div>
        <div class="token-list" id="token-list">
          ${res.words.map((w, idx) => `
            <button class="token-pill ${idx === state.selectedTokenIdx ? 'active' : ''}" data-tok-idx="${idx}">
              ${escapeHtml(w.token)}
            </button>
          `).join('')}
        </div>

        ${selectedWord ? `
          <div class="word-inspector">
            <div class="inspector-top">
              <div class="row-gap">
                <span class="inspector-word">${escapeHtml(selectedWord.token)}</span>
                <span class="badge cefr-${selectedWord.level || 'A1'}">${selectedWord.level || 'A1'}</span>
              </div>
              <div class="row-gap">
                <button class="btn btn-sm" id="speak-word-btn">🔊</button>
                ${selectedWord.dictId ? `
                  <button class="btn btn-sm ${isSaved(selectedWord.dictId) ? 'btn-saved' : ''}" id="save-tok-btn">
                    ${isSaved(selectedWord.dictId) ? '★ ' + escapeHtml(dict.savedInDeck) : '☆ ' + escapeHtml(dict.saveToDeck)}
                  </button>
                  <button class="btn btn-sm" id="jump-dict-btn">${escapeHtml(dict.viewInDict)}</button>
                ` : ''}
              </div>
            </div>

            <div class="inspector-meta">
              <div class="meta-cell">
                <div class="meta-label">${escapeHtml(dict.lemmaLabel)}</div>
                <div class="meta-val serif">${escapeHtml(selectedWord.lemma)}</div>
              </div>
              <div class="meta-cell">
                <div class="meta-label">${escapeHtml(dict.posLabel)}</div>
                <div class="meta-val">${escapeHtml(isVi ? selectedWord.posVi : selectedWord.posEn)}</div>
              </div>
              <div class="meta-cell">
                <div class="meta-label">${escapeHtml(dict.grammarFormLabel)}</div>
                <div class="meta-val">${escapeHtml(selectedWord.grammarForm)}</div>
              </div>
            </div>

            <div style="margin-top:10px;font-size:14.5px;">
              <strong>${escapeHtml(dict.meaningInContext)}:</strong>
              ${escapeHtml(isVi ? selectedWord.meaningVi : selectedWord.meaningEn)}
              <span class="muted"> (${escapeHtml(isVi ? selectedWord.meaningEn : selectedWord.meaningVi)})</span>
            </div>
            <div class="secondary" style="margin-top:6px;font-size:13.5px;">
              <strong>${escapeHtml(dict.contextNuance)}:</strong>
              ${escapeHtml(isVi ? selectedWord.contextVi : selectedWord.contextEn)}
            </div>
          </div>
        ` : `<p class="muted">${escapeHtml(dict.clickWordHint)}</p>`}
      </div>

      <div class="card">
        <div class="meta-label">${escapeHtml(dict.grammarStructureTitle)}</div>
        ${res.formula && res.formula.length ? `
          <div class="formula-strip">
            ${res.formula.map(f => `
              <div class="formula-chip">
                <span class="formula-role">${escapeHtml(f.role)}</span>
                <span class="formula-text">${escapeHtml(f.text)}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}
        ${grammarHtml}

        ${res.responses && res.responses.length ? `
          <div class="mt-16" style="padding-top:14px;border-top:1px solid var(--border);">
            <div class="meta-label">${escapeHtml(dict.naturalResponsesTitle)}</div>
            <div class="response-list">
              ${res.responses.map(r => `
                <div class="response-item">
                  <div class="row-between">
                    <span class="reg-badge reg-${r.register}">${escapeHtml(regLabel(r.register, true))}</span>
                    <button class="btn btn-sm speak-reply-btn" data-fr="${escapeHtml(r.fr)}">🔊</button>
                  </div>
                  <div class="response-fr">${escapeHtml(r.fr)}</div>
                  <div class="response-tr">${escapeHtml(isVi ? r.vi : r.en)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Bind interactive word clicks
  document.querySelectorAll('#token-list [data-tok-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedTokenIdx = Number(btn.dataset.tokIdx);
      renderTranslatorOutput();
    });
  });

  document.getElementById('speak-word-btn')?.addEventListener('click', () => {
    if (selectedWord) speakFrench(selectedWord.token);
  });

  document.getElementById('save-tok-btn')?.addEventListener('click', () => {
    if (selectedWord?.dictId) toggleSaved(selectedWord.dictId);
  });

  document.getElementById('jump-dict-btn')?.addEventListener('click', () => {
    if (selectedWord?.dictId) {
      state.selectedDictId = selectedWord.dictId;
      state.dictLevel = 'ALL';
      state.dictReg = 'ALL';
      state.dictSearch = '';
      state.dictOnlySaved = false;
      switchView('dictionary');
    }
  });

  document.querySelectorAll('.speak-reply-btn').forEach(btn => {
    btn.addEventListener('click', () => speakFrench(btn.dataset.fr));
  });
}

// ==========================================
// CEFR A1-C2 DICTIONARY VIEW
// ==========================================
function getFilteredDictionary() {
  const q = normalizeText(state.dictSearch);
  const qAscii = normalizeAsciiVi(state.dictSearch);
  return DICTIONARY.filter(item => {
    if (state.dictLevel !== 'ALL' && item.level !== state.dictLevel) return false;
    if (state.dictReg !== 'ALL' && item.register !== state.dictReg) return false;
    if (state.dictOnlySaved && !isSaved(item.id)) return false;
    if (q) {
      const hay = normalizeText(`${item.fr} ${item.vi} ${item.en} ${item.category} ${item.level} ${item.register}`);
      const hayAscii = normalizeAsciiVi(`${item.fr} ${item.vi} ${item.en}`);
      if (!hay.includes(q) && !hayAscii.includes(qAscii)) return false;
    }
    return true;
  });
}

function renderDictionaryView() {
  const dict = t();
  const isVi = lang() === 'vi';
  document.getElementById('dict-title').textContent = dict.dictTitle;
  document.getElementById('dict-subtitle').textContent = dict.dictSubtitle;
  const searchEl = document.getElementById('dict-search');
  searchEl.placeholder = dict.searchPlaceholder;
  searchEl.value = state.dictSearch;

  // Level pills
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  document.getElementById('dict-level-pills').innerHTML = levels.map(lv => `
    <button class="filter-pill ${state.dictLevel === lv ? 'active' : ''}" data-level="${lv}">
      ${lv === 'ALL' ? escapeHtml(dict.levelAll) : lv}
    </button>
  `).join('');

  // CEFR description strip
  const cefrInfoEl = document.getElementById('cefr-level-desc');
  cefrInfoEl.textContent = state.dictLevel === 'ALL' ? '' : `${state.dictLevel}: ${dict.cefrDesc[state.dictLevel]}`;

  // Register pills
  const regs = [
    { id: 'ALL', label: dict.registerAll },
    { id: 'familier', label: dict.regFamilier },
    { id: 'courant', label: dict.regCourant },
    { id: 'soutenu', label: dict.regSoutenu }
  ];
  document.getElementById('dict-reg-pills').innerHTML = regs.map(r => `
    <button class="filter-pill ${state.dictReg === r.id ? 'active' : ''}" data-reg="${r.id}">
      ${escapeHtml(r.label)}
    </button>
  `).join('') + `
    <button class="filter-pill ${state.dictOnlySaved ? 'active' : ''}" id="dict-saved-toggle">
      ★ ${escapeHtml(dict.onlySaved)} (${state.progress.savedIds.length})
    </button>
  `;

  const items = getFilteredDictionary();
  document.getElementById('dict-count').textContent = `${dict.showingCount} ${items.length} / ${DICTIONARY.length} ${dict.wordsUnit}`;

  if (items.length && !items.some(i => i.id === state.selectedDictId)) {
    state.selectedDictId = items[0].id;
  }

  const listEl = document.getElementById('dict-list');
  if (!items.length) {
    listEl.innerHTML = `<div class="card-subtle muted">${escapeHtml(dict.noResults)}</div>`;
  } else {
    listEl.innerHTML = items.map(item => `
      <button class="dict-item ${item.id === state.selectedDictId ? 'active' : ''}" data-dict-id="${item.id}">
        <div class="dict-item-head">
          <span class="dict-item-fr">${escapeHtml(item.fr)}</span>
          <span class="row-gap">
            <span class="badge cefr-${item.level}">${item.level}</span>
            <span class="reg-badge reg-${item.register}">${escapeHtml(regLabel(item.register, true))}</span>
          </span>
        </div>
        <div class="dict-item-meaning">${escapeHtml(isVi ? item.vi : item.en)}</div>
      </button>
    `).join('');
  }

  // Detail card
  const entry = DICTIONARY.find(d => d.id === state.selectedDictId);
  const detailEl = document.getElementById('dict-detail');
  if (!entry) {
    detailEl.innerHTML = `<div class="card muted">${escapeHtml(dict.selectWordPrompt)}</div>`;
    return;
  }

  detailEl.innerHTML = `
    <div class="card">
      <div class="row-between">
        <div>
          <div class="row-gap">
            <span class="badge cefr-${entry.level}">${entry.level}</span>
            <span class="reg-badge reg-${entry.register}">${escapeHtml(regLabel(entry.register))}</span>
            <span class="muted" style="font-size:12.5px;">${escapeHtml(isVi ? entry.pos.vi : entry.pos.en)}</span>
          </div>
          <div class="dict-detail-word mt-12">${escapeHtml(entry.fr)}</div>
          <div class="ipa">${escapeHtml(entry.ipa)}</div>
        </div>
        <div class="row-gap">
          <button class="btn btn-sm" id="dict-speak-btn">🔊 ${escapeHtml(dict.listenFr)}</button>
          <button class="btn btn-sm ${isSaved(entry.id) ? 'btn-saved' : ''}" id="dict-save-btn">
            ${isSaved(entry.id) ? '★ ' + escapeHtml(dict.savedInDeck) : '☆ ' + escapeHtml(dict.saveToDeck)}
          </button>
        </div>
      </div>

      <div class="card-subtle mt-16">
        <div style="font-size:16.5px;font-weight:700;">${escapeHtml(isVi ? entry.vi : entry.en)}</div>
        <div class="secondary" style="font-size:13.5px;margin-top:2px;">${escapeHtml(isVi ? entry.en : entry.vi)}</div>
        <p style="margin:10px 0 0;font-size:14px;">${escapeHtml(isVi ? entry.contextNote.vi : entry.contextNote.en)}</p>
      </div>

      <div class="mt-16">
        <div class="meta-label">${escapeHtml(dict.registerLadderTitle)}</div>
        <div class="ladder-grid">
          <div class="ladder-cell">
            <span class="reg-badge reg-familier">${escapeHtml(dict.regFamilierShort)}</span>
            <div class="ladder-fr">${escapeHtml(entry.registerCompare.familier)}</div>
          </div>
          <div class="ladder-cell">
            <span class="reg-badge reg-courant">${escapeHtml(dict.regCourantShort)}</span>
            <div class="ladder-fr">${escapeHtml(entry.registerCompare.courant)}</div>
          </div>
          <div class="ladder-cell">
            <span class="reg-badge reg-soutenu">${escapeHtml(dict.regSoutenuShort)}</span>
            <div class="ladder-fr">${escapeHtml(entry.registerCompare.soutenu)}</div>
          </div>
        </div>
      </div>

      <div class="mt-16">
        <div class="row-between">
          <div class="meta-label">${escapeHtml(dict.exampleSentence)}</div>
          <div class="row-gap">
            <button class="btn btn-sm" id="dict-speak-ex-btn">🔊</button>
            <button class="btn btn-sm" id="dict-analyze-ex-btn">${escapeHtml(dict.analyzeThisSentence)} →</button>
          </div>
        </div>
        <div class="card-subtle" style="margin-top:8px;">
          <div class="serif" style="font-size:18px;font-weight:600;">${escapeHtml(entry.example.fr)}</div>
          <div class="secondary" style="font-size:13.5px;margin-top:4px;">${escapeHtml(isVi ? entry.example.vi : entry.example.en)}</div>
        </div>
      </div>

      <div class="mt-16">
        <div class="meta-label">${escapeHtml(dict.howToRespond)}</div>
        <div class="card-subtle" style="margin-top:8px;">
          <div class="meta-label">${escapeHtml(dict.frenchSays)}</div>
          <div class="row-between">
            <div class="serif" style="font-size:17px;font-weight:600;margin-top:3px;">« ${escapeHtml(entry.response.promptFr)} »</div>
            <button class="btn btn-sm" id="dict-speak-prompt-btn">🔊</button>
          </div>
          <div class="secondary" style="font-size:13px;">${escapeHtml(isVi ? entry.response.promptVi : entry.response.promptEn)}</div>

          <div class="response-list">
            <div class="response-item" style="background:var(--surface);">
              <div class="row-between">
                <span class="reg-badge reg-familier">${escapeHtml(dict.replyCasual)}</span>
                <button class="btn btn-sm" id="dict-speak-rc-btn">🔊</button>
              </div>
              <div class="response-fr">${escapeHtml(entry.response.replyCasualFr)}</div>
              <div class="response-tr">${escapeHtml(entry.response.replyCasualVi)}</div>
            </div>
            <div class="response-item" style="background:var(--surface);">
              <div class="row-between">
                <span class="reg-badge reg-soutenu">${escapeHtml(dict.replyFormal)}</span>
                <button class="btn btn-sm" id="dict-speak-rf-btn">🔊</button>
              </div>
              <div class="response-fr">${escapeHtml(entry.response.replyFormalFr)}</div>
              <div class="response-tr">${escapeHtml(entry.response.replyFormalVi)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind dictionary events
  document.getElementById('dict-speak-btn')?.addEventListener('click', () => speakFrench(entry.fr));
  document.getElementById('dict-save-btn')?.addEventListener('click', () => toggleSaved(entry.id));
  document.getElementById('dict-speak-ex-btn')?.addEventListener('click', () => speakFrench(entry.example.fr));
  document.getElementById('dict-speak-prompt-btn')?.addEventListener('click', () => speakFrench(entry.response.promptFr));
  document.getElementById('dict-speak-rc-btn')?.addEventListener('click', () => speakFrench(entry.response.replyCasualFr));
  document.getElementById('dict-speak-rf-btn')?.addEventListener('click', () => speakFrench(entry.response.replyFormalFr));
  document.getElementById('dict-analyze-ex-btn')?.addEventListener('click', () => {
    state.srcLang = 'fr';
    state.dstLang = lang() === 'vi' ? 'vi' : 'en';
    state.inputText = entry.example.fr;
    switchView('translator');
    runTranslation();
  });
}

// ==========================================
// SCENARIOS (SPEECH LEVELS & RESPONSES) VIEW
// ==========================================
function renderScenariosView() {
  const dict = t();
  const isVi = lang() === 'vi';
  document.getElementById('scenarios-title').textContent = dict.scenariosTitle;
  document.getElementById('scenarios-subtitle').textContent = dict.scenariosSubtitle;

  document.getElementById('scenarios-grid').innerHTML = SCENARIOS.map(sc => `
    <article class="card">
      <h3 class="serif" style="margin:0 0 4px;font-size:21px;">${escapeHtml(isVi ? sc.title.vi : sc.title.en)}</h3>
      <p class="secondary" style="margin:0 0 14px;font-size:13.5px;">${escapeHtml(isVi ? sc.situation.vi : sc.situation.en)}</p>

      <div class="meta-label">${escapeHtml(dict.scenarioCompareLabel)}</div>
      ${sc.levels.map(lv => `
        <div class="scenario-row">
          <div class="row-between">
            <div class="row-gap">
              <span class="reg-badge reg-${lv.register}">${escapeHtml(regLabel(lv.register, true))}</span>
              <span class="badge cefr-${lv.cefr.slice(0, 2)}">${lv.cefr}</span>
            </div>
            <div class="row-gap">
              <button class="btn btn-sm sc-speak-btn" data-fr="${escapeHtml(lv.fr)}">🔊</button>
              <button class="btn btn-sm sc-analyze-btn" data-fr="${escapeHtml(lv.fr)}">${escapeHtml(dict.tryInTranslator)}</button>
            </div>
          </div>
          <div class="serif" style="font-size:17px;font-weight:600;margin-top:6px;">${escapeHtml(lv.fr)}</div>
          <div class="secondary" style="font-size:13px;">${escapeHtml(isVi ? lv.vi : lv.en)}</div>
        </div>
      `).join('')}

      <div class="meta-label mt-16">${escapeHtml(dict.scenarioReplyLabel)}</div>
      ${sc.replies.map(rp => `
        <div class="scenario-row" style="background:var(--surface-elevated);">
          <div class="row-between">
            <span class="reg-badge reg-${rp.register}">${escapeHtml(regLabel(rp.register, true))}</span>
            <button class="btn btn-sm sc-speak-btn" data-fr="${escapeHtml(rp.fr)}">🔊</button>
          </div>
          <div class="serif" style="font-size:16px;font-weight:600;margin-top:4px;">${escapeHtml(rp.fr)}</div>
          <div class="secondary" style="font-size:13px;">${escapeHtml(isVi ? rp.vi : rp.en)}</div>
        </div>
      `).join('')}
    </article>
  `).join('');

  document.querySelectorAll('.sc-speak-btn').forEach(btn => {
    btn.addEventListener('click', () => speakFrench(btn.dataset.fr));
  });
  document.querySelectorAll('.sc-analyze-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.srcLang = 'fr';
      state.dstLang = lang() === 'vi' ? 'vi' : 'en';
      state.inputText = btn.dataset.fr;
      switchView('translator');
      runTranslation();
    });
  });
}

// ==========================================
// PRACTICE & DAILY MINI-GAMES VIEW
// ==========================================
function getFlashcardDeck() {
  const now = Date.now();
  if (state.fcDeck === 'saved') {
    return DICTIONARY.filter(d => isSaved(d.id));
  }
  if (state.fcDeck === 'due') {
    const due = DICTIONARY.filter(d => {
      const m = state.progress.mastery[d.id];
      return !m || m.nextDue <= now;
    });
    return due.length ? due : DICTIONARY;
  }
  if (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(state.fcDeck)) {
    return DICTIONARY.filter(d => d.level === state.fcDeck);
  }
  return DICTIONARY;
}

function renderPracticeView() {
  const dict = t();
  document.getElementById('practice-title').textContent = dict.practiceTitle;
  document.getElementById('practice-subtitle').textContent = dict.practiceSubtitle;

  const xp = getTodayXp();
  const xpPct = Math.min(100, Math.round((xp / 50) * 100));
  const masteredCount = Object.values(state.progress.mastery).filter(m => m.box >= 3).length;
  const days = getLast7Days();

  document.getElementById('practice-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">${escapeHtml(dict.streakLabel)}</div>
      <div class="stat-value" style="color:var(--terracotta);">🔥 ${getStreakDays()} ${escapeHtml(dict.daysUnit)}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">${escapeHtml(dict.dailyGoal)} (50 XP)</div>
      <div class="stat-value">${xp} / 50 XP</div>
      <div class="xp-bar"><div class="xp-bar-fill" style="width:${xpPct}%;"></div></div>
    </div>
    <div class="stat-card">
      <div class="stat-label">${escapeHtml(dict.cardsReviewed)} · ${escapeHtml(dict.cardsMastered)}</div>
      <div class="stat-value">${getTodayReviewed()} · ${masteredCount}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">${escapeHtml(dict.activity7Days)}</div>
      <div class="week-dots">
        ${days.map(d => `<div class="day-dot ${d.done ? 'done' : ''}">${d.label}</div>`).join('')}
      </div>
    </div>
  `;

  const tabs = [
    { id: 'flashcards', label: dict.tabFlashcards },
    { id: 'builder', label: dict.tabBuilder },
    { id: 'quiz', label: dict.tabQuiz },
    { id: 'match', label: dict.tabMatch }
  ];
  document.getElementById('practice-subtabs').innerHTML = tabs.map(tb => `
    <button class="subtab ${state.practiceTab === tb.id ? 'active' : ''}" data-ptab="${tb.id}">${escapeHtml(tb.label)}</button>
  `).join('');

  const container = document.getElementById('practice-stage');
  if (state.practiceTab === 'flashcards') renderFlashcardsGame(container);
  else if (state.practiceTab === 'builder') renderBuilderGame(container);
  else if (state.practiceTab === 'quiz') renderQuizGame(container);
  else renderMatchGame(container);
}

function renderFlashcardsGame(container) {
  const dict = t();
  const isVi = lang() === 'vi';
  const deck = getFlashcardDeck();

  const deckOptions = [
    { val: 'all', label: dict.deckAll },
    { val: 'due', label: dict.deckDue },
    { val: 'saved', label: `${dict.deckSaved} (${state.progress.savedIds.length})` },
    ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => ({ val: l, label: `CEFR ${l}` }))
  ];

  if (!deck.length) {
    container.innerHTML = `
      <div class="card flashcard-stage">
        <div class="row-between">
          <label class="meta-label">${escapeHtml(dict.deckFilter)}</label>
          <select class="select-input" id="fc-deck-select">
            ${deckOptions.map(o => `<option value="${o.val}" ${o.val === state.fcDeck ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
          </select>
        </div>
        <p class="secondary mt-16">${escapeHtml(dict.deckEmptySaved)}</p>
      </div>
    `;
    bindFcDeckSelect();
    return;
  }

  state.fcIndex = state.fcIndex % deck.length;
  const card = deck[state.fcIndex];

  container.innerHTML = `
    <div class="flashcard-stage">
      <div class="row-between">
        <div class="row-gap">
          <span class="meta-label">${escapeHtml(dict.deckFilter)}</span>
          <select class="select-input" id="fc-deck-select">
            ${deckOptions.map(o => `<option value="${o.val}" ${o.val === state.fcDeck ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
          </select>
        </div>
        <span class="muted" style="font-size:13px;font-weight:600;">${state.fcIndex + 1} / ${deck.length}</span>
      </div>

      <div class="flashcard-scene">
        <div class="flashcard ${state.fcFlipped ? 'flipped' : ''}" id="flashcard-el">
          <div class="flashcard-face flashcard-front">
            <div class="row-between">
              <div class="row-gap">
                <span class="badge cefr-${card.level}">${card.level}</span>
                <span class="reg-badge reg-${card.register}">${escapeHtml(regLabel(card.register, true))}</span>
              </div>
              <button class="btn btn-sm" id="fc-speak-btn">🔊</button>
            </div>
            <div>
              <div class="fc-word">${escapeHtml(card.fr)}</div>
              <div class="ipa" style="text-align:center;">${escapeHtml(card.ipa)} · ${escapeHtml(isVi ? card.pos.vi : card.pos.en)}</div>
              ${state.fcShowHint ? `
                <div class="card-subtle mt-12" style="text-align:center;font-size:13.5px;">
                  <em>« ${escapeHtml(card.example.fr)} »</em>
                </div>
              ` : ''}
            </div>
            <div class="row-between">
              <button class="btn btn-sm" id="fc-hint-btn">${escapeHtml(dict.showHint)}</button>
              <span class="muted" style="font-size:12px;">${escapeHtml(dict.flipHint)}</span>
            </div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div class="row-between">
              <span class="serif" style="font-size:20px;font-weight:600;">${escapeHtml(card.fr)}</span>
              <span class="badge cefr-${card.level}">${card.level}</span>
            </div>
            <div style="margin:10px 0;">
              <div style="font-size:18px;font-weight:700;">${escapeHtml(isVi ? card.vi : card.en)}</div>
              <div class="secondary" style="font-size:13.5px;">${escapeHtml(isVi ? card.en : card.vi)}</div>
              <div class="card-subtle mt-12" style="font-size:13.5px;">
                <div class="serif" style="font-weight:600;font-size:15.5px;">${escapeHtml(card.example.fr)}</div>
                <div class="secondary">${escapeHtml(isVi ? card.example.vi : card.example.en)}</div>
              </div>
            </div>
            <div class="muted" style="font-size:12.5px;">
              <strong>${escapeHtml(dict.registerLadderTitle)}:</strong>
              ${escapeHtml(card.registerCompare.familier)} · ${escapeHtml(card.registerCompare.courant)} · ${escapeHtml(card.registerCompare.soutenu)}
            </div>
          </div>
        </div>
      </div>

      <div class="srs-actions">
        <button class="srs-btn srs-again" data-rate="again">${escapeHtml(dict.rateAgain)}</button>
        <button class="srs-btn srs-hard" data-rate="hard">${escapeHtml(dict.rateHard)} (+5 XP)</button>
        <button class="srs-btn srs-good" data-rate="good">${escapeHtml(dict.rateGood)} (+10 XP)</button>
        <button class="srs-btn srs-easy" data-rate="easy">${escapeHtml(dict.rateEasy)} (+15 XP)</button>
      </div>
    </div>
  `;

  bindFcDeckSelect();
  document.getElementById('flashcard-el')?.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    state.fcFlipped = !state.fcFlipped;
    renderPracticeView();
  });
  document.getElementById('fc-speak-btn')?.addEventListener('click', e => {
    e.stopPropagation();
    speakFrench(card.fr);
  });
  document.getElementById('fc-hint-btn')?.addEventListener('click', e => {
    e.stopPropagation();
    state.fcShowHint = !state.fcShowHint;
    renderPracticeView();
  });

  document.querySelectorAll('[data-rate]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rate = btn.dataset.rate;
      const now = Date.now();
      const dayMs = 86400000;
      const cur = state.progress.mastery[card.id] || { box: 1, nextDue: now };
      let xpGain = 5;
      if (rate === 'again') {
        state.progress.mastery[card.id] = { box: 1, nextDue: now };
        xpGain = 2;
      } else if (rate === 'hard') {
        state.progress.mastery[card.id] = { box: Math.max(1, cur.box), nextDue: now + dayMs };
        xpGain = 5;
      } else if (rate === 'good') {
        state.progress.mastery[card.id] = { box: Math.min(4, cur.box + 1), nextDue: now + dayMs * 3 };
        xpGain = 10;
      } else {
        state.progress.mastery[card.id] = { box: 4, nextDue: now + dayMs * 7 };
        xpGain = 15;
      }
      const key = todayKey();
      state.progress.reviewedToday[key] = (state.progress.reviewedToday[key] || 0) + 1;
      addXp(xpGain);
      state.fcIndex = (state.fcIndex + 1) % deck.length;
      state.fcFlipped = false;
      state.fcShowHint = false;
      renderPracticeView();
    });
  });
}

function bindFcDeckSelect() {
  document.getElementById('fc-deck-select')?.addEventListener('change', e => {
    state.fcDeck = e.target.value;
    state.fcIndex = 0;
    state.fcFlipped = false;
    state.fcShowHint = false;
    renderPracticeView();
  });
}

// Game 2: Sentence Builder
function initBuilderRound(idx) {
  state.builderIdx = idx % SENTENCE_BUILDER_DATA.length;
  const item = SENTENCE_BUILDER_DATA[state.builderIdx];
  const shuffled = item.chunks.map((text, i) => ({ id: i, text })).sort(() => Math.random() - 0.5);
  state.builderPool = shuffled;
  state.builderAnswer = [];
  state.builderFeedback = null;
  state.builderShowHint = false;
}

function renderBuilderGame(container) {
  const dict = t();
  const isVi = lang() === 'vi';
  if (!state.builderPool.length) initBuilderRound(state.builderIdx);
  const item = SENTENCE_BUILDER_DATA[state.builderIdx];
  const usedIds = new Set(state.builderAnswer.map(a => a.id));

  container.innerHTML = `
    <div class="card flashcard-stage">
      <div class="row-between">
        <span class="badge cefr-${item.level}">${item.level}</span>
        <span class="muted" style="font-size:13px;font-weight:600;">${state.builderIdx + 1} / ${SENTENCE_BUILDER_DATA.length}</span>
      </div>
      <div class="secondary mt-12" style="font-size:13.5px;">${escapeHtml(dict.builderPrompt)}</div>
      <div style="font-size:19px;font-weight:700;margin-top:6px;">${escapeHtml(isVi ? item.vi : item.en)}</div>

      <div class="builder-zone" id="builder-answer-zone">
        ${state.builderAnswer.length
          ? state.builderAnswer.map((tile, pos) => `<button class="tile-btn" data-ans-pos="${pos}">${escapeHtml(tile.text)}</button>`).join('')
          : `<span class="muted" style="font-size:13.5px;">...</span>`}
      </div>

      <div class="row-gap" id="builder-pool">
        ${state.builderPool.map(tile => `
          <button class="tile-btn ${usedIds.has(tile.id) ? 'used' : ''}" data-pool-id="${tile.id}">${escapeHtml(tile.text)}</button>
        `).join('')}
      </div>

      ${state.builderShowHint ? `<div class="tip-box">${escapeHtml(isVi ? item.hintVi : item.hintEn)}</div>` : ''}

      ${state.builderFeedback === 'ok' ? `
        <div class="feedback-banner feedback-ok">
          <strong>${escapeHtml(dict.builderCorrect)}</strong>
          <div class="serif" style="font-size:18px;margin-top:4px;">${escapeHtml(item.chunks.join(' '))}</div>
          <div style="font-size:13px;margin-top:4px;">${escapeHtml(isVi ? item.hintVi : item.hintEn)}</div>
        </div>
      ` : state.builderFeedback === 'err' ? `
        <div class="feedback-banner feedback-err">${escapeHtml(dict.builderWrong)}</div>
      ` : ''}

      <div class="row-between mt-16">
        <div class="row-gap">
          <button class="btn btn-primary" id="builder-check-btn">${escapeHtml(dict.builderCheck)}</button>
          <button class="btn" id="builder-reset-btn">${escapeHtml(dict.builderReset)}</button>
          <button class="btn" id="builder-hint-btn">${escapeHtml(dict.builderHintBtn)}</button>
        </div>
        <button class="btn" id="builder-next-btn">${escapeHtml(dict.builderNext)} →</button>
      </div>
    </div>
  `;

  document.querySelectorAll('[data-pool-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tile = state.builderPool.find(x => x.id === Number(btn.dataset.poolId));
      if (tile && !usedIds.has(tile.id)) {
        state.builderAnswer.push(tile);
        state.builderFeedback = null;
        renderPracticeView();
      }
    });
  });

  document.querySelectorAll('[data-ans-pos]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.builderAnswer.splice(Number(btn.dataset.ansPos), 1);
      state.builderFeedback = null;
      renderPracticeView();
    });
  });

  document.getElementById('builder-check-btn')?.addEventListener('click', () => {
    const attempt = state.builderAnswer.map(x => x.text).join(' ');
    const target = item.chunks.join(' ');
    if (attempt === target) {
      state.builderFeedback = 'ok';
      speakFrench(target);
      addXp(12);
    } else {
      state.builderFeedback = 'err';
    }
    renderPracticeView();
  });

  document.getElementById('builder-reset-btn')?.addEventListener('click', () => {
    state.builderAnswer = [];
    state.builderFeedback = null;
    renderPracticeView();
  });

  document.getElementById('builder-hint-btn')?.addEventListener('click', () => {
    state.builderShowHint = true;
    renderPracticeView();
  });

  document.getElementById('builder-next-btn')?.addEventListener('click', () => {
    initBuilderRound(state.builderIdx + 1);
    renderPracticeView();
  });
}

// Game 3: Register & Response Challenge
function renderQuizGame(container) {
  const dict = t();
  const isVi = lang() === 'vi';
  const item = RESPONSE_QUIZ_DATA[state.quizIdx % RESPONSE_QUIZ_DATA.length];

  container.innerHTML = `
    <div class="card flashcard-stage">
      <div class="row-between">
        <div class="row-gap">
          <span class="badge cefr-${item.level}">${item.level}</span>
          <span class="reg-badge reg-${item.targetReg}">${escapeHtml(dict.quizTargetReg)}: ${escapeHtml(regLabel(item.targetReg, true))}</span>
        </div>
        <span class="muted" style="font-size:13px;font-weight:600;">${escapeHtml(dict.quizScore)}: ${state.quizScore}</span>
      </div>

      <div class="card-subtle mt-16">
        <div class="meta-label">${escapeHtml(dict.quizSituation)}</div>
        <div style="font-size:14.5px;margin-top:4px;">${escapeHtml(isVi ? item.situationVi : item.situationEn)}</div>
        <div class="serif" style="font-size:19px;font-weight:600;margin-top:8px;">${escapeHtml(item.promptFr)}</div>
      </div>

      <div class="mt-16" style="font-weight:600;font-size:14.5px;">${escapeHtml(dict.quizQuestion)}</div>

      <div>
        ${item.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (state.quizSelected !== null) {
            if (opt.ok) cls += ' correct';
            else if (state.quizSelected === idx) cls += ' wrong';
          }
          return `
            <button class="${cls}" data-qopt="${idx}" ${state.quizSelected !== null ? 'disabled' : ''}>
              <div class="serif" style="font-size:17px;font-weight:600;">${escapeHtml(opt.fr)}</div>
              ${state.quizSelected !== null ? `
                <div style="font-size:13px;margin-top:5px;" class="secondary">${escapeHtml(isVi ? opt.noteVi : opt.noteEn)}</div>
              ` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${state.quizSelected !== null ? `
        <div class="row-between mt-16">
          <span style="font-weight:600;color:${item.options[state.quizSelected].ok ? 'var(--sage)' : 'var(--terracotta)'};">
            ${escapeHtml(item.options[state.quizSelected].ok ? dict.quizCorrectMsg : dict.quizWrongMsg)}
          </span>
          <button class="btn btn-primary" id="quiz-next-btn">${escapeHtml(dict.quizNext)} →</button>
        </div>
      ` : ''}
    </div>
  `;

  document.querySelectorAll('[data-qopt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.qopt);
      state.quizSelected = idx;
      if (item.options[idx].ok) {
        state.quizScore += 10;
        speakFrench(item.options[idx].fr);
        addXp(10);
      }
      renderPracticeView();
    });
  });

  document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
    state.quizIdx = (state.quizIdx + 1) % RESPONSE_QUIZ_DATA.length;
    state.quizSelected = null;
    renderPracticeView();
  });
}

// Game 4: Speed Match
function stopMatchTimer() {
  if (state.matchTimerId) {
    clearInterval(state.matchTimerId);
    state.matchTimerId = null;
  }
}

function startMatchRound() {
  stopMatchTimer();
  const pool = state.matchLevel === 'ALL'
    ? DICTIONARY
    : DICTIONARY.filter(d => d.level === state.matchLevel);
  const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
  state.matchPairs = picked;
  state.matchLeft = [...picked].sort(() => Math.random() - 0.5);
  state.matchRight = [...picked].sort(() => Math.random() - 0.5);
  state.matchMatchedIds = new Set();
  state.matchSelLeft = null;
  state.matchSelRight = null;
  state.matchScore = 0;
  state.matchCombo = 0;
  state.matchTimeLeft = 60;
  state.matchRunning = true;
  state.matchFinished = false;

  state.matchTimerId = setInterval(() => {
    state.matchTimeLeft--;
    const tEl = document.getElementById('match-timer-val');
    if (tEl) tEl.textContent = `${state.matchTimeLeft}s`;
    if (state.matchTimeLeft <= 0) {
      stopMatchTimer();
      state.matchRunning = false;
      state.matchFinished = true;
      renderPracticeView();
    }
  }, 1000);

  renderPracticeView();
}

function renderMatchGame(container) {
  const dict = t();
  const isVi = lang() === 'vi';
  const levels = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  container.innerHTML = `
    <div class="card flashcard-stage">
      <div class="row-between">
        <div>
          <div style="font-weight:700;font-size:15.5px;">${escapeHtml(dict.matchTitle)}</div>
          <div class="row-gap mt-12">
            <select class="select-input" id="match-level-sel">
              ${levels.map(l => `<option value="${l}" ${l === state.matchLevel ? 'selected' : ''}>${l === 'ALL' ? escapeHtml(dict.levelAll) : 'CEFR ' + l}</option>`).join('')}
            </select>
            <button class="btn btn-primary btn-sm" id="match-start-btn">
              ${state.matchRunning ? escapeHtml(dict.matchRestart) : escapeHtml(dict.matchStart)}
            </button>
          </div>
        </div>
        <div class="row-gap">
          <div class="meta-cell">
            <div class="meta-label">${escapeHtml(dict.matchTime)}</div>
            <div class="meta-val" id="match-timer-val">${state.matchTimeLeft}s</div>
          </div>
          <div class="meta-cell">
            <div class="meta-label">${escapeHtml(dict.matchCombo)}</div>
            <div class="meta-val">${state.matchCombo}×</div>
          </div>
          <div class="meta-cell">
            <div class="meta-label">${escapeHtml(dict.matchBest)}</div>
            <div class="meta-val">${state.progress.matchBest}</div>
          </div>
        </div>
      </div>

      ${state.matchFinished ? `
        <div class="feedback-banner ${state.matchMatchedIds.size === state.matchPairs.length ? 'feedback-ok' : 'feedback-err'}">
          <strong>${escapeHtml(state.matchMatchedIds.size === state.matchPairs.length ? dict.matchDone : dict.matchTimeUp)}</strong>
          — ${state.matchScore} pts
        </div>
      ` : ''}

      ${state.matchPairs.length ? `
        <div class="match-grid">
          <div class="match-col">
            ${state.matchLeft.map(item => `
              <button class="match-card fr-side ${state.matchMatchedIds.has(item.id) ? 'matched' : state.matchSelLeft === item.id ? 'selected' : ''}" data-mleft="${item.id}">
                <span>${escapeHtml(item.fr)}</span>
                <span class="badge cefr-${item.level}" style="float:right;">${item.level}</span>
              </button>
            `).join('')}
          </div>
          <div class="match-col">
            ${state.matchRight.map(item => `
              <button class="match-card ${state.matchMatchedIds.has(item.id) ? 'matched' : state.matchSelRight === item.id ? 'selected' : ''}" data-mright="${item.id}">
                ${escapeHtml(isVi ? item.vi : item.en)}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  document.getElementById('match-level-sel')?.addEventListener('change', e => {
    state.matchLevel = e.target.value;
    startMatchRound();
  });
  document.getElementById('match-start-btn')?.addEventListener('click', startMatchRound);

  function checkMatchPair() {
    if (!state.matchSelLeft || !state.matchSelRight) return;
    if (state.matchSelLeft === state.matchSelRight) {
      state.matchMatchedIds.add(state.matchSelLeft);
      state.matchCombo++;
      state.matchScore += 10 * state.matchCombo;
      const found = state.matchPairs.find(p => p.id === state.matchSelLeft);
      if (found) speakFrench(found.fr);
      state.matchSelLeft = null;
      state.matchSelRight = null;
      if (state.matchMatchedIds.size === state.matchPairs.length) {
        stopMatchTimer();
        state.matchRunning = false;
        state.matchFinished = true;
        state.matchScore += state.matchTimeLeft * 2;
        if (state.matchScore > state.progress.matchBest) {
          state.progress.matchBest = state.matchScore;
          saveProgress();
        }
        addXp(20);
      }
      renderPracticeView();
    } else {
      state.matchCombo = 0;
      const lBtn = document.querySelector(`[data-mleft="${state.matchSelLeft}"]`);
      const rBtn = document.querySelector(`[data-mright="${state.matchSelRight}"]`);
      lBtn?.classList.add('shake');
      rBtn?.classList.add('shake');
      setTimeout(() => {
        state.matchSelLeft = null;
        state.matchSelRight = null;
        renderPracticeView();
      }, 360);
    }
  }

  document.querySelectorAll('[data-mleft]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state.matchRunning) return;
      state.matchSelLeft = btn.dataset.mleft;
      if (state.matchSelRight) checkMatchPair();
      else renderPracticeView();
    });
  });

  document.querySelectorAll('[data-mright]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!state.matchRunning) return;
      state.matchSelRight = btn.dataset.mright;
      if (state.matchSelLeft) checkMatchPair();
      else renderPracticeView();
    });
  });
}

// ==========================================
// NAVIGATION & GLOBAL BINDINGS
// ==========================================
function updateHeaderStats() {
  const dict = t();
  document.getElementById('brand-sub').textContent = dict.brandSub;
  document.getElementById('header-streak').textContent = `🔥 ${getStreakDays()} ${dict.daysUnit} · ${getTodayXp()} XP`;
  document.querySelector('[data-nav="translator"]').textContent = dict.navTranslator;
  document.querySelector('[data-nav="dictionary"]').textContent = dict.navDictionary;
  document.querySelector('[data-nav="scenarios"]').textContent = dict.navScenarios;
  document.querySelector('[data-nav="practice"]').textContent = dict.navPractice;

  document.querySelectorAll('[data-ui-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.uiLang === lang());
  });
}

function switchView(viewId) {
  if (viewId !== 'practice') stopMatchTimer();
  state.view = viewId;
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.nav === viewId));
  document.querySelectorAll('.view-panel').forEach(p => p.classList.toggle('active', p.id === `view-${viewId}`));
  renderCurrentView();
}

function renderCurrentView() {
  if (state.view === 'translator') renderTranslatorView();
  else if (state.view === 'dictionary') renderDictionaryView();
  else if (state.view === 'scenarios') renderScenariosView();
  else renderPracticeView();
}

function renderAll() {
  document.documentElement.setAttribute('data-theme', state.progress.theme);
  updateHeaderStats();
  renderCurrentView();
}

function initApp() {
  // Navigation tabs
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.nav));
  });

  // UI Language Switch (VI default | EN)
  document.querySelectorAll('[data-ui-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.progress.uiLang = btn.dataset.uiLang;
      saveProgress();
      renderAll();
    });
  });

  // Theme toggle
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    state.progress.theme = state.progress.theme === 'dark' ? 'light' : 'dark';
    saveProgress();
    renderAll();
  });

  // Translator interactions
  document.getElementById('src-lang')?.addEventListener('change', e => {
    state.srcLang = e.target.value;
    state.dstLang = state.srcLang === 'fr' ? (lang() === 'vi' ? 'vi' : 'en') : 'fr';
    renderTranslatorView();
  });

  document.getElementById('dst-lang')?.addEventListener('change', e => {
    state.dstLang = e.target.value;
    runTranslation();
  });

  document.getElementById('swap-lang-btn')?.addEventListener('click', () => {
    const prevSrc = state.srcLang;
    state.srcLang = state.dstLang;
    state.dstLang = prevSrc;
    if (state.translationResult && state.translationResult[state.srcLang]) {
      state.inputText = state.translationResult[state.srcLang];
    }
    renderTranslatorView();
    runTranslation();
  });

  document.getElementById('translator-input')?.addEventListener('input', e => {
    state.inputText = e.target.value;
  });

  document.getElementById('translator-input')?.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') runTranslation();
  });

  document.getElementById('translate-btn')?.addEventListener('click', runTranslation);

  document.getElementById('clear-btn')?.addEventListener('click', () => {
    state.inputText = '';
    state.translationResult = null;
    renderTranslatorView();
  });

  document.getElementById('online-assist-cb')?.addEventListener('change', e => {
    state.useOnline = e.target.checked;
  });

  // Delegated sample topic & sentence clicks
  document.getElementById('sample-topics')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-topic]');
    if (!btn) return;
    state.sampleTopic = btn.dataset.topic;
    renderTranslatorView();
  });

  document.getElementById('sample-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-sample-id]');
    if (!btn) return;
    const found = LESSON_SENTENCES.find(s => s.id === btn.dataset.sampleId);
    if (!found) return;
    state.inputText = state.srcLang === 'vi' ? found.vi : state.srcLang === 'en' ? found.en : found.fr;
    renderTranslatorView();
    runTranslation();
  });

  // Dictionary delegated clicks
  document.getElementById('dict-search')?.addEventListener('input', e => {
    state.dictSearch = e.target.value;
    renderDictionaryView();
  });

  document.getElementById('dict-level-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-level]');
    if (!btn) return;
    state.dictLevel = btn.dataset.level;
    renderDictionaryView();
  });

  document.getElementById('dict-reg-pills')?.addEventListener('click', e => {
    if (e.target.closest('#dict-saved-toggle')) {
      state.dictOnlySaved = !state.dictOnlySaved;
      renderDictionaryView();
      return;
    }
    const btn = e.target.closest('[data-reg]');
    if (!btn) return;
    state.dictReg = btn.dataset.reg;
    renderDictionaryView();
  });

  document.getElementById('dict-list')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-dict-id]');
    if (!btn) return;
    state.selectedDictId = btn.dataset.dictId;
    renderDictionaryView();
  });

  // Practice subtabs
  document.getElementById('practice-subtabs')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-ptab]');
    if (!btn) return;
    stopMatchTimer();
    state.practiceTab = btn.dataset.ptab;
    renderPracticeView();
  });

  // Keyboard shortcut: Space flips flashcard
  document.addEventListener('keydown', e => {
    if (e.code === 'Space' && state.view === 'practice' && state.practiceTab === 'flashcards' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      state.fcFlipped = !state.fcFlipped;
      renderPracticeView();
    }
  });

  renderAll();
  runTranslation();
}

document.addEventListener('DOMContentLoaded', initApp);
