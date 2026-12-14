// Atelier Français — French Verbs, Subject-Tense Conjugation, Mastery Evaluation & Wiktionary Puller

const VERB_TENSE_KEYS = [
  'present',
  'passe_compose',
  'imparfait',
  'futur_simple',
  'conditionnel',
  'subjonctif',
  'imperatif'
];

const DRILL_TENSE_KEYS = [
  'present',
  'passe_compose',
  'imparfait',
  'futur_simple',
  'conditionnel',
  'subjonctif'
];

const FRENCH_ACCENTS = ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ', '’'];

const verbState = {
  builtInVerbs: [],
  loaded: false,
  loading: false,
  loadError: null,
  mode: 'explore', // 'explore' | 'drill'
  search: '',
  scope: 'ALL',    // 'ALL' | 'A1' | 'EXTRA' | 'CUSTOM'
  group: 'ALL',    // 'ALL' | '1' | '2' | '3'
  masteryFilter: 'ALL', // 'ALL' | '0' | '1' | '2' | '3'
  selectedVerbId: null,
  selectedTense: 'present',
  compareAllTenses: false,
  // Live Wiktionary pull preview
  pull: { query: '', loading: false, error: null, verb: null },
  // Conjugation Drill state
  drillPool: 'a1', // 'a1' | 'all' | 'unmastered' | 'custom' | 'single'
  drillSingleVerbId: null,
  drillStyle: 'choice', // 'choice' | 'type'
  drillTenses: ['present'],
  drillQuestions: [],
  drillIndex: 0,
  drillCorrectCount: 0,
  drillAnswered: false,
  drillLastOk: false,
  drillSelectedChoice: null,
  drillTypedAnswer: '',
  drillFinished: false
};

function getCustomVerbs() {
  if (!Array.isArray(state.progress.customVerbs)) state.progress.customVerbs = [];
  return state.progress.customVerbs;
}

function getVerbMasteryMap() {
  if (!state.progress.verbMastery || typeof state.progress.verbMastery !== 'object') {
    state.progress.verbMastery = {};
  }
  return state.progress.verbMastery;
}

function getVerbMastery(verbId) {
  return Number(getVerbMasteryMap()[verbId] || 0);
}

function setVerbMastery(verbId, level, awardXp = true) {
  const map = getVerbMasteryMap();
  const prev = Number(map[verbId] || 0);
  const lv = Math.max(0, Math.min(3, Number(level)));
  map[verbId] = lv;
  saveProgress();
  if (awardXp && lv > prev) {
    const xpMap = { 1: 5, 2: 10, 3: 15 };
    addXp(xpMap[lv] || 5);
  } else {
    showToast(t().verbMasteryUpdated.replace('{level}', verbMasteryLabel(lv)));
  }
  renderVerbsView();
}

function verbMasteryLabel(level) {
  const dict = t();
  if (level === 3) return dict.verbMastery3;
  if (level === 2) return dict.verbMastery2;
  if (level === 1) return dict.verbMastery1;
  return dict.verbMastery0;
}

function verbGroupLabel(group) {
  const dict = t();
  if (Number(group) === 1) return dict.verbGroup1;
  if (Number(group) === 2) return dict.verbGroup2;
  return dict.verbGroup3;
}

function getAllVerbs() {
  const byInf = new Map();
  for (const v of verbState.builtInVerbs) {
    byInf.set(v.infinitive.toLowerCase(), v);
  }
  for (const cv of getCustomVerbs()) {
    const key = cv.infinitive.toLowerCase();
    if (!byInf.has(key)) {
      byInf.set(key, { ...cv, custom: true });
    }
  }
  return Array.from(byInf.values());
}

async function ensureVerbsLoaded() {
  if (verbState.loaded || verbState.loading) return;
  verbState.loading = true;
  try {
    const resp = await fetch('data/verbs.json');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const payload = await resp.json();
    verbState.builtInVerbs = Array.isArray(payload.verbs) ? payload.verbs : [];
    verbState.loaded = true;
    verbState.loadError = null;
    if (!verbState.selectedVerbId && verbState.builtInVerbs.length) {
      verbState.selectedVerbId = verbState.builtInVerbs[0].id;
    }
  } catch (err) {
    verbState.loadError = window.location.protocol === 'file:' ? 'file_protocol' : 'network';
  } finally {
    verbState.loading = false;
    if (state.view === 'verbs') renderVerbsView();
  }
}

// ==========================================
// LIVE WIKTIONARY CONJUGATION PARSER (fr.wiktionary.org + vi + en)
// ==========================================
function cleanConjIpa(parts) {
  const raw = parts
    .filter(Boolean)
    .join(' ')
    .replace(/\\/g, '')
    .replace(/\s+/g, ' ')
    .replace(/‿\s+/g, '‿')
    .trim();
  return raw ? `/${raw}/` : '';
}

function joinPronAndForm(pron, form) {
  const p = String(pron || '').trim();
  const f = String(form || '').trim();
  if (!p) return f;
  if (p.endsWith('’') || p.endsWith("'")) return `${p}${f}`;
  return `${p} ${f}`;
}

function splitCompoundCell(subjAux, participle) {
  const s = String(subjAux || '').trim();
  const part = String(participle || '').trim();
  const patterns = [
    /^(qu’il\/elle\/on|qu’ils\/elles|que j’|que je|que tu|que nous|que vous)\s+(.+)$/i,
    /^(il\/elle\/on|ils\/elles|nous|vous|tu|je)\s+(.+)$/i,
    /^(j’|j')(.+)$/i
  ];
  for (const pat of patterns) {
    const m = s.match(pat);
    if (m) {
      const pron = m[1].trim();
      const auxForm = m[2].trim();
      const form = `${auxForm} ${part}`.trim();
      return { pron, form, full: joinPronAndForm(pron, form) };
    }
  }
  const combined = `${s} ${part}`.trim();
  return { pron: '', form: combined, full: combined };
}

function extractTableRows(tableEl) {
  const rows = [];
  const tbody = tableEl.querySelector(':scope > tbody') || tableEl;
  const trs = tbody.querySelectorAll(':scope > tr');
  trs.forEach(tr => {
    const cells = Array.from(tr.querySelectorAll(':scope > td, :scope > th')).map(td =>
      (td.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
    );
    if (cells.some(Boolean)) rows.push(cells);
  });
  return rows;
}

function normalizeLiveTenseRows(rows, isCompound = false, isImperative = false) {
  const out = [];
  const impLabels = ['(tu)', '(nous)', '(vous)'];
  rows.forEach((row, idx) => {
    if (row.length < 2) return;
    if (isImperative) {
      const form = (row[0] === '' ? row[1] : row[0]).trim();
      const ipa = cleanConjIpa(row[0] === '' ? row.slice(2) : row.slice(1));
      if (!form || form === '—') return;
      out.push({ pron: impLabels[idx] || '', form, full: form, ipa });
    } else if (isCompound) {
      const sp = splitCompoundCell(row[0], row[1]);
      const ipa = cleanConjIpa(row.slice(2));
      out.push({ pron: sp.pron, form: sp.form, full: sp.full, ipa });
    } else {
      const pron = row[0].trim();
      const form = row[1].trim();
      const ipa = cleanConjIpa(row.slice(2));
      out.push({ pron, form, full: joinPronAndForm(pron, form), ipa });
    }
  });
  return out;
}

function parseFrWiktionaryConjugationHtml(html, verb) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const introText = (doc.body?.textContent || '').slice(0, 2500).toLowerCase();
  let group = 3;
  if (introText.includes('premier groupe') || introText.includes('1er groupe')) group = 1;
  else if (introText.includes('deuxième groupe') || introText.includes('2e groupe')) group = 2;

  const moodsWanted = new Set(['Modes impersonnels', 'Indicatif', 'Subjonctif', 'Conditionnel', 'Impératif']);
  const seenMoods = new Set();
  let currentMood = '';
  const rawTenses = {};
  let impersonal = null;

  // Walk headings and leaf tables in document order
  const nodes = doc.querySelectorAll('h2, h3, h4, table');
  for (const node of nodes) {
    const tag = node.tagName.toLowerCase();
    if (tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const title = (node.textContent || '').replace(/\[modifier.*?\]/gi, '').trim();
      if (moodsWanted.has(title)) {
        if (seenMoods.has(title)) break; // Stop before Conjugaison pronominale duplicate
        currentMood = title;
        seenMoods.add(title);
      }
      continue;
    }
    if (!currentMood) continue;
    // Skip outer layout wrapper tables that contain nested tables
    if (node.querySelector('table')) continue;

    const rows = extractTableRows(node);
    if (!rows.length) continue;
    const header = rows[0][0] || '';
    const key = `${currentMood}::${header}`;
    if (
      [
        'Indicatif::Présent',
        'Indicatif::Passé composé',
        'Indicatif::Imparfait',
        'Indicatif::Futur simple',
        'Conditionnel::Présent',
        'Subjonctif::Présent',
        'Impératif::Présent'
      ].includes(key)
    ) {
      if (!rawTenses[key]) rawTenses[key] = rows.slice(1);
    } else if (currentMood === 'Modes impersonnels' && !impersonal && rows.some(r => r[0] && r[0].includes('Infinitif'))) {
      impersonal = rows;
    }
  }

  if (!rawTenses['Indicatif::Présent']) return null;

  let infIpa = '';
  let aux = 'avoir';
  let pastParticiple = '';
  if (impersonal) {
    for (const r of impersonal) {
      if (r[0] && r[0].includes('Infinitif') && r.length >= 6) {
        infIpa = cleanConjIpa([r[3]]);
        if ((r[4] || '').toLowerCase().includes('être')) aux = 'être';
        pastParticiple = (r[5] || '').trim();
        break;
      }
    }
  }

  const tenses = {
    present: normalizeLiveTenseRows(rawTenses['Indicatif::Présent'] || [], false, false),
    passe_compose: normalizeLiveTenseRows(rawTenses['Indicatif::Passé composé'] || [], true, false),
    imparfait: normalizeLiveTenseRows(rawTenses['Indicatif::Imparfait'] || [], false, false),
    futur_simple: normalizeLiveTenseRows(rawTenses['Indicatif::Futur simple'] || [], false, false),
    conditionnel: normalizeLiveTenseRows(rawTenses['Conditionnel::Présent'] || [], false, false),
    subjonctif: normalizeLiveTenseRows(rawTenses['Subjonctif::Présent'] || [], false, false),
    imperatif: normalizeLiveTenseRows(rawTenses['Impératif::Présent'] || [], false, true)
  };

  if (tenses.present.length < 6) return null;

  return { group, aux, pastParticiple, ipa: infIpa, tenses };
}

async function pullVerbFromWiktionary(rawInput) {
  const verb = String(rawInput || '').trim().toLowerCase();
  if (!verb) return;

  // Check if verb is already in library
  const existing = getAllVerbs().find(v => v.infinitive.toLowerCase() === verb);
  if (existing) {
    verbState.pull = { query: '', loading: false, error: null, verb: null };
    verbState.selectedVerbId = existing.id;
    verbState.mode = 'explore';
    renderVerbsView();
    showToast(`${existing.infinitive} — ${t().verbAlreadyInLibrary}`);
    return;
  }

  verbState.mode = 'explore';
  verbState.pull = { query: verb, loading: true, error: null, verb: null };
  renderVerbsView();

  const enc = encodeURIComponent(verb);
  const conjPage = encodeURIComponent(`Conjugaison:français/${verb}`);
  const frConjUrl = `https://fr.wiktionary.org/w/api.php?action=parse&page=${conjPage}&prop=text&redirects=1&format=json&origin=*`;
  const viApiUrl = `https://vi.wiktionary.org/w/api.php?action=query&titles=${enc}&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json&origin=*`;
  const enApiUrl = `https://en.wiktionary.org/api/rest_v1/page/definition/${enc}`;

  try {
    const [conjRes, viRes, enRes] = await Promise.allSettled([
      fetch(frConjUrl).then(r => (r.ok ? r.json() : null)),
      fetch(viApiUrl).then(r => (r.ok ? r.json() : null)),
      fetch(enApiUrl).then(r => (r.ok ? r.json() : null))
    ]);

    if (conjRes.status !== 'fulfilled' || !conjRes.value?.parse?.text?.['*']) {
      verbState.pull = {
        query: verb,
        loading: false,
        error: conjRes.status === 'rejected' ? 'network' : 'not_found',
        verb: null
      };
      renderVerbsView();
      return;
    }

    const parsed = parseFrWiktionaryConjugationHtml(conjRes.value.parse.text['*'], verb);
    if (!parsed) {
      verbState.pull = { query: verb, loading: false, error: 'not_found', verb: null };
      renderVerbsView();
      return;
    }

    let viData = { senses: [], ipa: '', examples: [], hasFvdp: false };
    if (viRes.status === 'fulfilled' && viRes.value?.query?.pages) {
      const page = Object.values(viRes.value.query.pages)[0];
      const txt = page?.revisions?.[0]?.slots?.main?.['*'] || '';
      if (typeof parseViWikitextLive === 'function') {
        viData = parseViWikitextLive(txt);
      }
    }

    let enMeaning = '';
    let enExample = null;
    if (enRes.status === 'fulfilled' && Array.isArray(enRes.value?.fr)) {
      const verbBlock = enRes.value.fr.find(b => /verb/i.test(b.partOfSpeech || '')) || enRes.value.fr[0];
      if (verbBlock?.definitions?.length) {
        enMeaning = stripHtmlTags(verbBlock.definitions[0].definition);
        const exObj = verbBlock.definitions[0].parsedExamples?.[0];
        if (exObj) {
          enExample = { fr: stripHtmlTags(exObj.example), vi: '', en: stripHtmlTags(exObj.translation) };
        }
      }
    }

    const viMeaning = viData.senses[0] || enMeaning || `Động từ « ${verb} »`;
    const example = viData.examples[0]
      ? { fr: viData.examples[0].fr, vi: viData.examples[0].vi, en: '' }
      : enExample;

    const pulledVerb = {
      id: `verb-custom-${verb}`,
      infinitive: verb,
      ipa: parsed.ipa || viData.ipa || '',
      level: 'B1',
      group: parsed.group,
      aux: parsed.aux,
      pastParticiple: parsed.pastParticiple,
      vi: viMeaning,
      en: enMeaning || viMeaning,
      curatedA1: false,
      custom: true,
      tenses: parsed.tenses,
      source: {
        conj: 'Wiktionary (fr — Conjugaison)',
        dictVi: viData.senses.length ? ('Wiktionary (vi)' + (viData.hasFvdp ? ' · FVDP' : '')) : 'Wiktionary (en)',
        dictEn: 'Wiktionary (en)',
        license: 'CC BY-SA 4.0',
        conjUrl: `https://fr.wiktionary.org/wiki/Conjugaison:fran%C3%A7ais/${enc}`,
        viUrl: `https://vi.wiktionary.org/wiki/${enc}#Tiếng_Pháp`,
        enUrl: `https://en.wiktionary.org/wiki/${enc}#French`
      }
    };
    if (example && example.fr) pulledVerb.example = example;

    verbState.pull = { query: verb, loading: false, error: null, verb: pulledVerb };
  } catch {
    verbState.pull = { query: verb, loading: false, error: 'network', verb: null };
  }
  renderVerbsView();
}

function addPulledVerbToLibrary(verbObj) {
  if (!verbObj) return;
  const list = getCustomVerbs();
  if (!list.some(v => v.infinitive.toLowerCase() === verbObj.infinitive.toLowerCase())) {
    list.unshift({ ...verbObj, custom: true });
    saveProgress();
  }
  verbState.pull = { query: '', loading: false, error: null, verb: null };
  verbState.selectedVerbId = verbObj.id;
  verbState.search = '';
  verbState.scope = 'ALL';
  showToast(t().verbAddedToLibrary.replace('{v}', verbObj.infinitive));
  addXp(5);
  renderVerbsView();
}

function removeCustomVerb(verbId) {
  const list = getCustomVerbs();
  const idx = list.findIndex(v => v.id === verbId);
  if (idx < 0) return;
  const removed = list.splice(idx, 1)[0];
  saveProgress();
  if (verbState.selectedVerbId === verbId) {
    verbState.selectedVerbId = verbState.builtInVerbs[0]?.id || null;
  }
  showToast(t().verbRemovedToast.replace('{v}', removed.infinitive));
  renderVerbsView();
}

// ==========================================
// FILTERING & EXPLORER RENDERING
// ==========================================
function getFilteredVerbs() {
  const all = getAllVerbs();
  const q = normalizeText(verbState.search);
  const qAscii = normalizeAsciiVi(verbState.search);
  return all.filter(v => {
    if (verbState.scope === 'A1' && !v.curatedA1) return false;
    if (verbState.scope === 'EXTRA' && (v.curatedA1 || v.custom)) return false;
    if (verbState.scope === 'CUSTOM' && !v.custom) return false;
    if (verbState.group !== 'ALL' && String(v.group) !== verbState.group) return false;
    if (verbState.masteryFilter !== 'ALL' && String(getVerbMastery(v.id)) !== verbState.masteryFilter) return false;
    if (q) {
      const hay = normalizeText(`${v.infinitive} ${v.vi} ${v.en} ${v.pastParticiple || ''} ${v.level}`);
      const hayAscii = normalizeAsciiVi(`${v.infinitive} ${v.vi} ${v.en}`);
      if (!hay.includes(q) && !hayAscii.includes(qAscii)) return false;
    }
    return true;
  });
}

function renderVerbDetailCard(verb, isPullPreview = false) {
  const dict = t();
  const isVi = lang() === 'vi';
  const mastery = getVerbMastery(verb.id);
  const inLib = getAllVerbs().some(v => v.infinitive.toLowerCase() === verb.infinitive.toLowerCase());
  const availableTenses = VERB_TENSE_KEYS.filter(tk => Array.isArray(verb.tenses?.[tk]) && verb.tenses[tk].length > 0);
  if (!availableTenses.includes(verbState.selectedTense)) {
    verbState.selectedTense = availableTenses[0] || 'present';
  }
  const activeRows = verb.tenses?.[verbState.selectedTense] || [];

  return `
    <div class="card">
      <div class="row-between">
        <div>
          <div class="row-gap">
            ${isPullPreview ? `<span class="source-tag source-tag-live">🌐 Wiktionary</span>` : ''}
            ${verb.curatedA1 ? `<span class="source-tag source-tag-curated">⭐ A1 Core</span>` : `<span class="badge cefr-${verb.level || 'B1'}">${escapeHtml(verb.level || 'B1')}</span>`}
            ${verb.custom && !isPullPreview ? `<span class="source-tag source-tag-live">✦ ${escapeHtml(dict.verbScopeCustom.replace('✦ ', ''))}</span>` : ''}
            <span class="reg-badge">${escapeHtml(verbGroupLabel(verb.group))}</span>
            <span class="aux-badge ${verb.aux === 'être' ? 'aux-etre' : ''}">${escapeHtml(dict.verbAuxLabel)}: ${escapeHtml(verb.aux)}</span>
          </div>
          <div class="dict-detail-word mt-12">${escapeHtml(verb.infinitive)}</div>
          <div class="row-gap" style="margin-top:2px;">
            ${verb.ipa ? `<span class="ipa">${escapeHtml(verb.ipa)}</span>` : ''}
            ${verb.pastParticiple ? `<span class="muted" style="font-size:12.5px;">· ${escapeHtml(dict.verbPpLabel)}: <strong>${escapeHtml(verb.pastParticiple)}</strong></span>` : ''}
          </div>
        </div>
        <div class="row-gap">
          <button type="button" class="btn btn-sm" id="verb-speak-inf-btn">🔊 ${escapeHtml(dict.listenFr)}</button>
          ${isPullPreview ? `
            <button type="button" class="btn btn-sm btn-primary" id="verb-add-lib-btn" ${inLib ? 'disabled' : ''}>
              ${inLib ? escapeHtml(dict.verbAlreadyInLibrary) : escapeHtml(dict.verbAddToLibrary)}
            </button>
          ` : verb.custom ? `
            <button type="button" class="btn btn-sm" id="verb-remove-custom-btn">${escapeHtml(dict.verbRemoveCustom)}</button>
          ` : ''}
        </div>
      </div>

      ${isPullPreview ? `
        <div class="tip-box" style="margin-top:12px;">
          ${escapeHtml(dict.verbCustomNote)}
        </div>
      ` : ''}

      <div class="card-subtle mt-16">
        <div style="font-size:16.5px;font-weight:700;">${escapeHtml(isVi ? verb.vi : verb.en)}</div>
        <div class="secondary" style="font-size:13.5px;margin-top:2px;">${escapeHtml(isVi ? verb.en : verb.vi)}</div>
        ${verb.note ? `<p style="margin:10px 0 0;font-size:13.5px;">${escapeHtml(isVi ? verb.note.vi : verb.note.en)}</p>` : ''}
      </div>

      <div class="mt-16">
        <div class="row-between">
          <div class="pill-group" id="verb-tense-pills">
            ${availableTenses.map(tk => `
              <button type="button" class="filter-pill ${!verbState.compareAllTenses && verbState.selectedTense === tk ? 'active' : ''}" data-vtense="${tk}">
                ${escapeHtml(dict.tenseLabels[tk] || tk)}
              </button>
            `).join('')}
          </div>
          <button type="button" class="btn btn-sm" id="verb-compare-toggle">
            ${verbState.compareAllTenses ? escapeHtml(dict.verbSingleTenseMode) : escapeHtml(dict.verbCompareAllTenses)}
          </button>
        </div>

        ${verbState.compareAllTenses ? `
          <div class="all-tenses-grid">
            ${availableTenses.map(tk => `
              <div class="tense-mini-card">
                <h4>${escapeHtml(dict.tenseLabels[tk] || tk)}</h4>
                ${(verb.tenses[tk] || []).map(row => `
                  <div class="tense-mini-row">
                    <span class="muted">${escapeHtml(row.pron)}</span>
                    <span class="serif" style="font-weight:600;">${escapeHtml(row.form)}</span>
                  </div>
                `).join('')}
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="conj-table">
            ${activeRows.map((row, idx) => `
              <div class="conj-row">
                <span class="conj-pron">${escapeHtml(row.pron)}</span>
                <span class="conj-full">
                  ${row.pron && !row.pron.startsWith('(')
                    ? `${escapeHtml(row.pron)}${row.pron.endsWith('’') || row.pron.endsWith("'") ? '' : ' '}<span class="conj-verb-hl">${escapeHtml(row.form)}</span>`
                    : `<span class="conj-verb-hl">${escapeHtml(row.form)}</span>`}
                </span>
                <span class="conj-ipa">${escapeHtml(row.ipa || '')}</span>
                <button type="button" class="btn btn-sm conj-speak-btn" data-conj-idx="${idx}">🔊</button>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      ${verb.example?.fr ? `
        <div class="mt-16">
          <div class="row-between">
            <div class="meta-label">${escapeHtml(dict.exampleSentence)}</div>
            <div class="row-gap">
              <button type="button" class="btn btn-sm" id="verb-speak-ex-btn">🔊</button>
              <button type="button" class="btn btn-sm" id="verb-analyze-ex-btn">${escapeHtml(dict.analyzeThisSentence)} →</button>
            </div>
          </div>
          <div class="card-subtle" style="margin-top:8px;">
            <div class="serif" style="font-size:17.5px;font-weight:600;">${escapeHtml(verb.example.fr)}</div>
            ${(isVi ? (verb.example.vi || verb.example.en) : (verb.example.en || verb.example.vi)) ? `
              <div class="secondary" style="font-size:13.5px;margin-top:4px;">${escapeHtml(isVi ? (verb.example.vi || verb.example.en) : (verb.example.en || verb.example.vi))}</div>
            ` : ''}
          </div>
        </div>
      ` : ''}

      ${!isPullPreview ? `
        <div class="mastery-eval-box">
          <div class="row-between">
            <div class="meta-label">${escapeHtml(dict.verbMasteryTitle)}</div>
            <button type="button" class="btn btn-sm btn-primary" id="verb-drill-this-btn">${escapeHtml(dict.verbDrillThisBtn)}</button>
          </div>
          <div class="mastery-rating-grid" id="verb-mastery-rating">
            ${[0, 1, 2, 3].map(lv => `
              <button type="button" class="mastery-btn ${mastery === lv ? `active-${lv}` : ''}" data-set-mastery="${lv}">
                ${lv === 0 ? '⚪' : lv === 1 ? '🟠' : lv === 2 ? '🔵' : '🟢'} ${escapeHtml(verbMasteryLabel(lv))}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="source-box">
        <div class="meta-label">${escapeHtml(dict.sourceAttributionTitle)}</div>
        <div class="source-box-grid">
          <div><strong>${escapeHtml(dict.definitionSource)}:</strong> ${escapeHtml(verb.source?.conj || 'Wiktionary (fr)')}</div>
          ${verb.source?.cefr ? `<div><strong>${escapeHtml(dict.cefrLevelSource)}:</strong> ${escapeHtml(verb.source.cefr)}</div>` : ''}
          <div><strong>${escapeHtml(dict.licenseLabel)}:</strong> ${escapeHtml(verb.source?.license || 'CC BY-SA 4.0')}</div>
        </div>
        <div class="source-links">
          ${verb.source?.conjUrl ? `<a class="ext-link" href="${escapeHtml(verb.source.conjUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.verbOpenConjWikt)}</a>` : ''}
          ${verb.source?.viUrl ? `<a class="ext-link" href="${escapeHtml(verb.source.viUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.openOnViWikt)}</a>` : ''}
          ${verb.source?.enUrl ? `<a class="ext-link" href="${escapeHtml(verb.source.enUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.openOnEnWikt)}</a>` : ''}
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// CONJUGATION DRILL & MASTERY EVALUATION
// ==========================================
function normalizeConjugationInput(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/['’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function getDrillVerbPool() {
  const all = getAllVerbs();
  if (verbState.drillPool === 'single' && verbState.drillSingleVerbId) {
    const found = all.find(v => v.id === verbState.drillSingleVerbId);
    return found ? [found] : [];
  }
  if (verbState.drillPool === 'a1') return all.filter(v => v.curatedA1);
  if (verbState.drillPool === 'unmastered') return all.filter(v => getVerbMastery(v.id) < 3);
  if (verbState.drillPool === 'custom') return all.filter(v => v.custom);
  return all;
}

function buildDrillQuestions() {
  const pool = getDrillVerbPool();
  const tenses = verbState.drillTenses.length ? verbState.drillTenses : ['present'];
  const candidates = [];

  for (const v of pool) {
    for (const tk of tenses) {
      const rows = v.tenses?.[tk] || [];
      for (const row of rows) {
        if (!row.form || !row.pron) continue;
        candidates.push({ verb: v, tense: tk, row });
      }
    }
  }
  if (!candidates.length) return [];

  const shuffled = [...candidates].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, Math.min(5, shuffled.length));

  return picked.map(item => {
    // Build 3 plausible distractors from other subjects/tenses of the same verb (then fallback to pool)
    const distractorSet = new Set();
    const correctForm = item.row.form;
    for (const tk of Object.keys(item.verb.tenses || {})) {
      for (const r of item.verb.tenses[tk] || []) {
        if (r.form && r.form !== correctForm) distractorSet.add(r.form);
      }
    }
    const distractors = Array.from(distractorSet).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [correctForm, ...distractors].sort(() => Math.random() - 0.5);
    return { ...item, choices };
  });
}

function startVerbDrill(poolOverride = null, singleVerbId = null) {
  if (poolOverride) verbState.drillPool = poolOverride;
  if (singleVerbId !== undefined) verbState.drillSingleVerbId = singleVerbId;
  verbState.drillQuestions = buildDrillQuestions();
  verbState.drillIndex = 0;
  verbState.drillCorrectCount = 0;
  verbState.drillAnswered = false;
  verbState.drillLastOk = false;
  verbState.drillSelectedChoice = null;
  verbState.drillTypedAnswer = '';
  verbState.drillFinished = false;
  renderVerbsView();
}

function renderVerbsDrillPane(pane) {
  const dict = t();
  const isVi = lang() === 'vi';
  const all = getAllVerbs();
  const singleVerb = verbState.drillSingleVerbId ? all.find(v => v.id === verbState.drillSingleVerbId) : null;

  const poolOptions = [
    { val: 'a1', label: dict.verbDrillPoolA1 },
    { val: 'all', label: dict.verbDrillPoolAll },
    { val: 'unmastered', label: dict.verbDrillPoolUnmastered },
    { val: 'custom', label: `${dict.verbDrillPoolCustom} (${getCustomVerbs().length})` }
  ];
  if (singleVerb) {
    poolOptions.unshift({ val: 'single', label: dict.verbDrillSingleVerb.replace('{v}', singleVerb.infinitive) });
  }

  let bodyHtml = '';
  if (!verbState.drillQuestions.length) {
    bodyHtml = `<div class="card-subtle secondary mt-16">${escapeHtml(dict.verbDrillEmptyPool)}</div>`;
  } else if (verbState.drillFinished) {
    const total = verbState.drillQuestions.length;
    const ok = verbState.drillCorrectCount;
    const pct = Math.round((ok / total) * 100);
    const suggestedLv = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
    bodyHtml = `
      <div class="drill-prompt-box">
        <h3 class="serif" style="margin:0;font-size:24px;">${escapeHtml(dict.verbDrillFinishedTitle)}</h3>
        <p style="font-size:16px;font-weight:600;margin:10px 0 0;">
          ${escapeHtml(dict.verbDrillScoreSummary.replace('{ok}', ok).replace('{total}', total).replace('{pct}', pct))}
        </p>
        ${singleVerb ? `
          <div class="mt-16">
            <div class="secondary" style="font-size:13.5px;">
              ${escapeHtml(dict.verbDrillSuggestMastery.replace('{v}', singleVerb.infinitive))}
              <span class="mastery-pill mastery-${suggestedLv}" style="margin-left:6px;">${escapeHtml(verbMasteryLabel(suggestedLv))}</span>
            </div>
            <div class="row-gap mt-12" style="justify-content:center;">
              <button type="button" class="btn btn-primary btn-sm" id="drill-apply-mastery-btn" data-lv="${suggestedLv}">
                ✓ ${escapeHtml(dict.verbDrillApplyMastery)}
              </button>
              <button type="button" class="btn btn-sm" id="drill-restart-btn">${escapeHtml(dict.verbDrillStart)}</button>
            </div>
          </div>
        ` : `
          <div class="mt-16">
            <button type="button" class="btn btn-primary" id="drill-restart-btn">${escapeHtml(dict.verbDrillStart)}</button>
          </div>
        `}
      </div>
    `;
  } else {
    const q = verbState.drillQuestions[verbState.drillIndex];
    const pron = q.row.pron;
    const noSpace = pron.endsWith('’') || pron.endsWith("'");

    bodyHtml = `
      <div class="row-between mt-16">
        <div class="row-gap">
          <span class="badge cefr-${q.verb.level || 'A1'}">${escapeHtml(q.verb.level || 'A1')}</span>
          <span class="reg-badge">${escapeHtml(dict.tenseLabels[q.tense] || q.tense)}</span>
        </div>
        <span class="muted" style="font-size:13px;font-weight:600;">
          ${verbState.drillIndex + 1} / ${verbState.drillQuestions.length} · ${verbState.drillCorrectCount} ✓
        </span>
      </div>

      <div class="drill-prompt-box">
        <div class="secondary" style="font-size:14px;">
          <strong class="serif" style="font-size:20px;color:var(--ink);">${escapeHtml(q.verb.infinitive)}</strong>
          — ${escapeHtml(isVi ? q.verb.vi : q.verb.en)}
        </div>
        <div class="drill-subject-line">
          <span>${escapeHtml(pron)}${noSpace ? '' : ' '}</span>
          <span class="drill-blank">${verbState.drillAnswered ? escapeHtml(q.row.form) : '_______'}</span>
        </div>
        ${verbState.drillAnswered && q.row.ipa ? `<div class="ipa mt-12">${escapeHtml(q.row.ipa)}</div>` : ''}
      </div>

      ${verbState.drillStyle === 'choice' ? `
        <div>
          ${q.choices.map((ch, idx) => {
            let cls = 'quiz-option';
            if (verbState.drillAnswered) {
              if (ch === q.row.form) cls += ' correct';
              else if (verbState.drillSelectedChoice === idx) cls += ' wrong';
            }
            return `
              <button type="button" class="${cls}" data-dchoice="${idx}" ${verbState.drillAnswered ? 'disabled' : ''}>
                <span class="muted" style="margin-right:8px;">${escapeHtml(pron)}${noSpace ? '' : ' '}</span>
                <strong class="serif" style="font-size:18px;">${escapeHtml(ch)}</strong>
              </button>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="drill-input-row">
          <input type="text" id="drill-type-input" class="search-input" value="${escapeHtml(verbState.drillTypedAnswer)}" placeholder="${escapeHtml(dict.verbDrillPlaceholder)}" ${verbState.drillAnswered ? 'disabled' : ''} autocomplete="off" />
          <button type="button" class="btn btn-primary" id="drill-check-type-btn" ${verbState.drillAnswered ? 'disabled' : ''}>${escapeHtml(dict.verbDrillCheck)}</button>
        </div>
        <div class="accent-bar" id="drill-accent-bar">
          ${FRENCH_ACCENTS.map(ch => `<button type="button" class="accent-key" data-accent="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`).join('')}
        </div>
      `}

      ${verbState.drillAnswered ? `
        <div class="feedback-banner ${verbState.drillLastOk ? 'feedback-ok' : 'feedback-err'}">
          <div class="row-between">
            <div>
              <strong>${escapeHtml(verbState.drillLastOk ? dict.verbDrillCorrect : dict.verbDrillWrong)}</strong>
              <span class="serif" style="font-size:17px;font-weight:600;margin-left:6px;">${escapeHtml(q.row.full)}</span>
            </div>
            <div class="row-gap">
              <button type="button" class="btn btn-sm" id="drill-speak-ans-btn">🔊</button>
              <button type="button" class="btn btn-primary btn-sm" id="drill-next-btn">${escapeHtml(dict.verbDrillNext)}</button>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  pane.innerHTML = `
    <div class="card flashcard-stage">
      <div class="row-between">
        <div class="row-gap">
          <label class="meta-label" for="drill-pool-sel">${escapeHtml(dict.verbDrillPoolLabel)}</label>
          <select id="drill-pool-sel" class="select-input">
            ${poolOptions.map(o => `<option value="${o.val}" ${o.val === verbState.drillPool ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
          </select>
        </div>
        <div class="pill-group">
          <button type="button" class="filter-pill ${verbState.drillStyle === 'choice' ? 'active' : ''}" data-dstyle="choice">${escapeHtml(dict.verbDrillStyleChoice)}</button>
          <button type="button" class="filter-pill ${verbState.drillStyle === 'type' ? 'active' : ''}" data-dstyle="type">${escapeHtml(dict.verbDrillStyleType)}</button>
        </div>
      </div>

      <div class="mt-12">
        <div class="meta-label" style="margin-bottom:6px;">${escapeHtml(dict.verbDrillTensesLabel)}</div>
        <div class="pill-group" id="drill-tense-toggles">
          ${DRILL_TENSE_KEYS.map(tk => `
            <button type="button" class="filter-pill ${verbState.drillTenses.includes(tk) ? 'active' : ''}" data-dtense="${tk}">
              ${escapeHtml(dict.tenseLabels[tk] || tk)}
            </button>
          `).join('')}
        </div>
      </div>

      ${bodyHtml}
    </div>
  `;

  // Bind drill controls
  pane.querySelector('#drill-pool-sel')?.addEventListener('change', e => {
    startVerbDrill(e.target.value, e.target.value === 'single' ? verbState.drillSingleVerbId : null);
  });

  pane.querySelectorAll('[data-dstyle]').forEach(btn => {
    btn.addEventListener('click', () => {
      verbState.drillStyle = btn.dataset.dstyle;
      renderVerbsView();
    });
  });

  pane.querySelectorAll('[data-dtense]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tk = btn.dataset.dtense;
      if (verbState.drillTenses.includes(tk)) {
        if (verbState.drillTenses.length > 1) {
          verbState.drillTenses = verbState.drillTenses.filter(x => x !== tk);
        }
      } else {
        verbState.drillTenses.push(tk);
      }
      startVerbDrill();
    });
  });

  pane.querySelectorAll('[data-dchoice]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (verbState.drillAnswered) return;
      const idx = Number(btn.dataset.dchoice);
      const q = verbState.drillQuestions[verbState.drillIndex];
      verbState.drillSelectedChoice = idx;
      verbState.drillAnswered = true;
      verbState.drillLastOk = q.choices[idx] === q.row.form;
      if (verbState.drillLastOk) {
        verbState.drillCorrectCount++;
        addXp(8);
      }
      speakFrench(q.row.full);
      renderVerbsView();
    });
  });

  const typeInput = pane.querySelector('#drill-type-input');
  typeInput?.addEventListener('input', e => {
    verbState.drillTypedAnswer = e.target.value;
  });

  function checkTypedDrill() {
    if (verbState.drillAnswered) return;
    const q = verbState.drillQuestions[verbState.drillIndex];
    const userAns = normalizeConjugationInput(verbState.drillTypedAnswer);
    const targetForm = normalizeConjugationInput(q.row.form);
    const targetFull = normalizeConjugationInput(q.row.full);
    verbState.drillAnswered = true;
    verbState.drillLastOk = userAns === targetForm || userAns === targetFull;
    if (verbState.drillLastOk) {
      verbState.drillCorrectCount++;
      addXp(10);
    }
    speakFrench(q.row.full);
    renderVerbsView();
  }

  typeInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') checkTypedDrill();
  });
  pane.querySelector('#drill-check-type-btn')?.addEventListener('click', checkTypedDrill);

  pane.querySelectorAll('[data-accent]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!typeInput || typeInput.disabled) return;
      verbState.drillTypedAnswer += btn.dataset.accent;
      typeInput.value = verbState.drillTypedAnswer;
      typeInput.focus();
    });
  });

  pane.querySelector('#drill-speak-ans-btn')?.addEventListener('click', () => {
    const q = verbState.drillQuestions[verbState.drillIndex];
    if (q) speakFrench(q.row.full);
  });

  pane.querySelector('#drill-next-btn')?.addEventListener('click', () => {
    if (verbState.drillIndex + 1 >= verbState.drillQuestions.length) {
      verbState.drillFinished = true;
      addXp(15);
    } else {
      verbState.drillIndex++;
      verbState.drillAnswered = false;
      verbState.drillSelectedChoice = null;
      verbState.drillTypedAnswer = '';
    }
    renderVerbsView();
  });

  pane.querySelector('#drill-restart-btn')?.addEventListener('click', () => startVerbDrill());
  pane.querySelector('#drill-apply-mastery-btn')?.addEventListener('click', e => {
    if (!singleVerb) return;
    setVerbMastery(singleVerb.id, Number(e.target.dataset.lv), true);
  });
}

// ==========================================
// MAIN VERBS VIEW RENDERER
// ==========================================
function renderVerbsView() {
  const dict = t();
  const isVi = lang() === 'vi';
  ensureVerbsLoaded();

  const titleEl = document.getElementById('verbs-title');
  const subEl = document.getElementById('verbs-subtitle');
  if (titleEl) titleEl.textContent = dict.verbsTitle;
  if (subEl) subEl.textContent = dict.verbsSubtitle;

  const allVerbs = getAllVerbs();
  const a1Verbs = allVerbs.filter(v => v.curatedA1);
  const a1Mastered = a1Verbs.filter(v => getVerbMastery(v.id) === 3).length;
  const totalMastered = allVerbs.filter(v => getVerbMastery(v.id) === 3).length;
  const totalLearning = allVerbs.filter(v => {
    const m = getVerbMastery(v.id);
    return m === 1 || m === 2;
  }).length;
  const customCount = getCustomVerbs().length;
  const a1Pct = a1Verbs.length ? Math.round((a1Mastered / a1Verbs.length) * 100) : 0;

  const statsEl = document.getElementById('verbs-stats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(dict.verbStatLibrary)}</div>
        <div class="stat-value">${allVerbs.length} ${escapeHtml(dict.verbUnits)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(dict.verbStatA1Progress)}</div>
        <div class="stat-value">${a1Mastered} / ${a1Verbs.length || 30}</div>
        <div class="xp-bar"><div class="xp-bar-fill" style="width:${a1Pct}%;"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(dict.verbStatMastered)}</div>
        <div class="stat-value" style="color:var(--sage);">🟢 ${totalMastered}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(dict.verbStatLearning)}</div>
        <div class="stat-value" style="color:var(--navy);">🔵 ${totalLearning}</div>
      </div>
    `;
  }

  const modeTabsEl = document.getElementById('verbs-mode-tabs');
  if (modeTabsEl) {
    modeTabsEl.innerHTML = `
      <button type="button" class="subtab ${verbState.mode === 'explore' ? 'active' : ''}" data-vmode="explore">${escapeHtml(dict.verbsModeExplore)}</button>
      <button type="button" class="subtab ${verbState.mode === 'drill' ? 'active' : ''}" data-vmode="drill">${escapeHtml(dict.verbsModeDrill)}</button>
    `;
  }

  const explorerPane = document.getElementById('verbs-explorer-pane');
  const drillPane = document.getElementById('verbs-drill-pane');
  if (verbState.mode === 'drill') {
    if (explorerPane) explorerPane.hidden = true;
    if (drillPane) {
      drillPane.hidden = false;
      if (!verbState.drillQuestions.length && allVerbs.length) {
        verbState.drillQuestions = buildDrillQuestions();
      }
      renderVerbsDrillPane(drillPane);
    }
    return;
  }

  if (explorerPane) explorerPane.hidden = false;
  if (drillPane) drillPane.hidden = true;

  const searchEl = document.getElementById('verb-search');
  if (searchEl) {
    searchEl.placeholder = dict.verbSearchPlaceholder;
    if (searchEl.value !== verbState.search) searchEl.value = verbState.search;
  }
  const pullBtn = document.getElementById('verb-pull-btn');
  if (pullBtn) pullBtn.textContent = dict.verbPullBtn;

  // Scope pills
  const scopes = [
    { id: 'ALL', label: `${dict.verbScopeAll} (${allVerbs.length})` },
    { id: 'A1', label: dict.verbScopeA1 },
    { id: 'EXTRA', label: dict.verbScopeExtra },
    { id: 'CUSTOM', label: `${dict.verbScopeCustom} (${customCount})` }
  ];
  document.getElementById('verb-scope-pills').innerHTML = scopes.map(s => `
    <button type="button" class="filter-pill ${verbState.scope === s.id ? 'active' : ''}" data-vscope="${s.id}">
      ${escapeHtml(s.label)}
    </button>
  `).join('');

  // Group pills
  const groups = [
    { id: 'ALL', label: dict.verbGroupAll },
    { id: '1', label: dict.verbGroup1 },
    { id: '2', label: dict.verbGroup2 },
    { id: '3', label: dict.verbGroup3 }
  ];
  document.getElementById('verb-group-pills').innerHTML = groups.map(g => `
    <button type="button" class="filter-pill ${verbState.group === g.id ? 'active' : ''}" data-vgroup="${g.id}">
      ${escapeHtml(g.label)}
    </button>
  `).join('');

  // Mastery filter pills
  const masteries = [
    { id: 'ALL', label: dict.verbMasteryAll },
    { id: '0', label: `⚪ ${dict.verbMastery0}` },
    { id: '1', label: `🟠 ${dict.verbMastery1}` },
    { id: '2', label: `🔵 ${dict.verbMastery2}` },
    { id: '3', label: `🟢 ${dict.verbMastery3}` }
  ];
  document.getElementById('verb-mastery-pills').innerHTML = masteries.map(m => `
    <button type="button" class="filter-pill ${verbState.masteryFilter === m.id ? 'active' : ''}" data-vmastery="${m.id}">
      ${escapeHtml(m.label)}
    </button>
  `).join('');

  const items = getFilteredVerbs();
  const countEl = document.getElementById('verb-count');
  if (countEl) countEl.textContent = `${dict.showingCount} ${items.length} / ${allVerbs.length} ${dict.verbUnits}`;

  const pullActive = verbState.pull.loading || verbState.pull.error || verbState.pull.verb;
  if (!pullActive && items.length && !items.some(v => v.id === verbState.selectedVerbId)) {
    verbState.selectedVerbId = items[0].id;
  }

  const listEl = document.getElementById('verb-list');
  let listHtml = '';
  if (verbState.loading && !allVerbs.length) {
    listHtml = `<div class="card-subtle muted">${escapeHtml(dict.loadingDict)}</div>`;
  } else if (!items.length) {
    listHtml = `<div class="card-subtle muted">${escapeHtml(dict.noResults)}</div>`;
  } else {
    listHtml = items.map(v => {
      const m = getVerbMastery(v.id);
      return `
        <button type="button" class="dict-item ${!pullActive && v.id === verbState.selectedVerbId ? 'active' : ''}" data-verb-id="${escapeHtml(v.id)}">
          <div class="dict-item-head">
            <span class="dict-item-fr">${escapeHtml(v.infinitive)}</span>
            <span class="row-gap">
              ${v.curatedA1 ? `<span class="source-tag source-tag-curated">★ A1</span>` : `<span class="badge cefr-${v.level || 'B1'}">${escapeHtml(v.level || 'B1')}</span>`}
              ${v.custom ? `<span class="source-tag source-tag-live">✦</span>` : ''}
              <span class="mastery-pill mastery-${m}">${escapeHtml(verbMasteryLabel(m))}</span>
            </span>
          </div>
          <div class="dict-item-meaning">${escapeHtml(isVi ? v.vi : v.en)}</div>
        </button>
      `;
    }).join('');
  }

  const trimmed = verbState.search.trim();
  if (trimmed.length >= 2) {
    listHtml += `
      <div class="live-lookup-bar">
        <div class="muted" style="font-size:12px;">${escapeHtml(dict.verbCustomNote)}</div>
        <button type="button" class="btn btn-sm btn-primary" id="verb-pull-inline-btn">
          🌐 ${escapeHtml(dict.verbPullBtn)}: « ${escapeHtml(trimmed)} »
        </button>
      </div>
    `;
  }
  listEl.innerHTML = listHtml;

  const detailEl = document.getElementById('verb-detail');
  if (verbState.pull.loading) {
    detailEl.innerHTML = `
      <div class="card">
        <span class="source-tag source-tag-live">🌐 Wiktionary</span>
        <p class="secondary mt-12">${escapeHtml(dict.verbPulling.replace('{v}', verbState.pull.query))}</p>
      </div>
    `;
    return;
  }
  if (verbState.pull.error) {
    const msg = verbState.pull.error === 'network'
      ? dict.verbPullError
      : dict.verbPullNotFound.replace('{v}', verbState.pull.query);
    detailEl.innerHTML = `
      <div class="card">
        <span class="source-tag source-tag-live">🌐 Wiktionary</span>
        <p class="secondary mt-12">${escapeHtml(msg)}</p>
      </div>
    `;
    return;
  }

  const activeVerb = verbState.pull.verb || allVerbs.find(v => v.id === verbState.selectedVerbId);
  if (!activeVerb) {
    detailEl.innerHTML = `<div class="card muted">${escapeHtml(dict.loadingDict)}</div>`;
    return;
  }

  const isPreview = Boolean(verbState.pull.verb);
  detailEl.innerHTML = renderVerbDetailCard(activeVerb, isPreview);

  // Bind detail card interactions
  detailEl.querySelector('#verb-speak-inf-btn')?.addEventListener('click', () => speakFrench(activeVerb.infinitive));
  detailEl.querySelector('#verb-add-lib-btn')?.addEventListener('click', () => addPulledVerbToLibrary(activeVerb));
  detailEl.querySelector('#verb-remove-custom-btn')?.addEventListener('click', () => removeCustomVerb(activeVerb.id));
  detailEl.querySelector('#verb-compare-toggle')?.addEventListener('click', () => {
    verbState.compareAllTenses = !verbState.compareAllTenses;
    renderVerbsView();
  });
  detailEl.querySelectorAll('[data-vtense]').forEach(btn => {
    btn.addEventListener('click', () => {
      verbState.compareAllTenses = false;
      verbState.selectedTense = btn.dataset.vtense;
      renderVerbsView();
    });
  });
  detailEl.querySelectorAll('.conj-speak-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const rows = activeVerb.tenses?.[verbState.selectedTense] || [];
      const row = rows[Number(btn.dataset.conjIdx)];
      if (row) speakFrench(row.full.replace(/il\/elle\/on/i, 'il').replace(/ils\/elles/i, 'ils'));
    });
  });
  detailEl.querySelector('#verb-speak-ex-btn')?.addEventListener('click', () => {
    if (activeVerb.example?.fr) speakFrench(activeVerb.example.fr);
  });
  detailEl.querySelector('#verb-analyze-ex-btn')?.addEventListener('click', () => {
    if (!activeVerb.example?.fr) return;
    state.srcLang = 'fr';
    state.dstLang = lang() === 'vi' ? 'vi' : 'en';
    state.inputText = activeVerb.example.fr;
    switchView('translator');
    runTranslation();
  });
  detailEl.querySelectorAll('[data-set-mastery]').forEach(btn => {
    btn.addEventListener('click', () => setVerbMastery(activeVerb.id, Number(btn.dataset.setMastery), true));
  });
  detailEl.querySelector('#verb-drill-this-btn')?.addEventListener('click', () => {
    verbState.mode = 'drill';
    startVerbDrill('single', activeVerb.id);
  });
}

function initVerbsModule() {
  document.getElementById('verbs-mode-tabs')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-vmode]');
    if (!btn) return;
    verbState.mode = btn.dataset.vmode;
    if (verbState.mode === 'drill' && !verbState.drillQuestions.length) {
      verbState.drillQuestions = buildDrillQuestions();
    }
    renderVerbsView();
  });

  document.getElementById('verb-search')?.addEventListener('input', e => {
    verbState.search = e.target.value;
    if (verbState.pull.verb || verbState.pull.error) {
      verbState.pull = { query: '', loading: false, error: null, verb: null };
    }
    renderVerbsView();
  });

  document.getElementById('verb-search')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && verbState.search.trim().length >= 2) {
      e.preventDefault();
      pullVerbFromWiktionary(verbState.search);
    }
  });

  document.getElementById('verb-pull-btn')?.addEventListener('click', () => {
    const q = verbState.search.trim();
    if (q.length >= 2) {
      pullVerbFromWiktionary(q);
    } else {
      const inp = document.getElementById('verb-search');
      inp?.focus();
      showToast(lang() === 'vi' ? 'Hãy nhập một động từ tiếng Pháp (vd: chanter, courir)...' : 'Enter a French verb infinitive (e.g., chanter, courir)...');
    }
  });

  document.getElementById('verb-scope-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-vscope]');
    if (!btn) return;
    verbState.scope = btn.dataset.vscope;
    verbState.pull = { query: '', loading: false, error: null, verb: null };
    renderVerbsView();
  });

  document.getElementById('verb-group-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-vgroup]');
    if (!btn) return;
    verbState.group = btn.dataset.vgroup;
    verbState.pull = { query: '', loading: false, error: null, verb: null };
    renderVerbsView();
  });

  document.getElementById('verb-mastery-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-vmastery]');
    if (!btn) return;
    verbState.masteryFilter = btn.dataset.vmastery;
    verbState.pull = { query: '', loading: false, error: null, verb: null };
    renderVerbsView();
  });

  document.getElementById('verb-list')?.addEventListener('click', e => {
    if (e.target.closest('#verb-pull-inline-btn')) {
      pullVerbFromWiktionary(verbState.search);
      return;
    }
    const btn = e.target.closest('[data-verb-id]');
    if (!btn) return;
    verbState.pull = { query: '', loading: false, error: null, verb: null };
    verbState.selectedVerbId = btn.dataset.verbId;
    renderVerbsView();
  });
}
