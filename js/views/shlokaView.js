// Interactive Shloka, Stotra & Purāṇa Reader View
// - Displays prominent full meanings on EVERY shloka and EVERY verse
// - Supports single shlokas (Original, Sandhi-Split, Anvaya, interactive word inspector + full word glossary)
// - Supports multi-verse Stotras like Āditya Hṛdayam (Verse-by-Verse Study + All 31 Verses & Meanings view)

import { SHLOKAS } from '../data/shlokas.js';
import {
  CHANT_STYLE_OPTIONS,
  configureAudioPrefs,
  speakSanskrit,
  speakLocalMasterVerse,
  getMasterVerseWindow,
  formatMasterTime,
  preloadLocalMaster,
  rebindActiveWordSync,
  stopSanskritAudio,
  togglePauseSanskritAudio,
  isSanskritPlaying,
  isSanskritPaused,
  getActiveAudioTrackKey,
  playChime
} from '../audio.js';
import { ICONS } from '../icons.js';
import {
  positionSubtabSlider,
  initSegmentedBar,
  swapPanelSmoothly,
  renderReciteDock,
  renderSectionPicker
} from '../ui/components.js';
import { devToIast, formatPronunciation } from '../transliterate.js';

const SHLOKA_POS_KEY = 'sanskrit_gurukula_shloka_pos_v1';

function loadSavedShlokaPos() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(SHLOKA_POS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const validId = SHLOKAS.some(s => s.id === parsed.shlokaId) ? parsed.shlokaId : SHLOKAS[0].id;
    return {
      shlokaId: validId,
      viewMode: ['verse', 'split', 'anvaya'].includes(parsed.viewMode) ? parsed.viewMode : 'verse',
      stotraViewMode: ['study', 'all', 'recite'].includes(parsed.mode) ? parsed.mode : 'study',
      stotraVerseNum: Math.max(1, Number(parsed.verseNum) || 1)
    };
  } catch {
    return null;
  }
}

const savedPos = loadSavedShlokaPos();
let selectedShlokaId = savedPos?.shlokaId || SHLOKAS[0].id;
let viewMode = savedPos?.viewMode || 'verse'; // Single shloka: 'verse' | 'split' | 'anvaya'
let selectedWordIdx = 0;

// Multi-verse Stotra state (e.g., Āditya Hṛdayam, Viṣṇu & Śiva Sahasranāmam)
let stotraViewMode = savedPos?.stotraViewMode || 'study'; // 'study' | 'all' | 'recite'
let stotraVerseNum = savedPos?.stotraVerseNum || 1;
let reciteShowMeaning = true;
let continuousToken = 0;
let continuousTimer = null;
let wakeLockSentinel = null;

async function acquireWakeLock() {
  try {
    if (typeof navigator !== 'undefined' && navigator.wakeLock?.request && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener?.('release', () => { wakeLockSentinel = null; });
    }
  } catch {}
}

function releaseWakeLock() {
  try {
    if (wakeLockSentinel) {
      wakeLockSentinel.release?.();
      wakeLockSentinel = null;
    }
  } catch {
    wakeLockSentinel = null;
  }
}

function cancelContinuousRecite() {
  continuousToken += 1;
  if (continuousTimer !== null) {
    clearTimeout(continuousTimer);
    continuousTimer = null;
  }
  releaseWakeLock();
}

function getNextReciteVerseNum(stotra, currentNum) {
  const total = stotra?.verses?.length || 0;
  return currentNum + 1 <= total ? currentNum + 1 : null;
}

function saveShlokaPosition({ silent = false } = {}) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SHLOKA_POS_KEY, JSON.stringify({
        shlokaId: selectedShlokaId,
        verseNum: stotraVerseNum,
        mode: stotraViewMode,
        viewMode
      }));
    }
    if (!silent && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('gurukula:route-sync'));
    }
  } catch {}
}

export function getShlokaRouteState() {
  return {
    shlokaId: selectedShlokaId,
    verseNum: stotraVerseNum,
    mode: stotraViewMode
  };
}
let cleanupPopoverListeners = null;
let cleanupVoicePopover = null;

function getLocalMaster(shloka) {
  return shloka?.localMaster || null;
}

function isLocalMasterActive(shloka, state) {
  return Boolean(getLocalMaster(shloka)) && (state?.settings?.masterAudioSource || 'local-master') === 'local-master';
}

function updateMasterStripClock(shloka, rawSec) {
  const master = getLocalMaster(shloka);
  if (!master) return;
  const sec = Math.max(0, Math.floor(Number(rawSec) || 0));
  const badge = document.getElementById('ytm-time-badge');
  if (badge) badge.textContent = `${formatMasterTime(sec)} / ${formatMasterTime(master.durationSec)}`;
}

const SCROLL_STORAGE_KEY = 'sanskrit_gurukula_stotra_scroll_v1';
let stotraAllScrollMap = loadStotraScrollMap();
let stotraScrollPersistTimer = null;

function loadStotraScrollMap() {
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function flushStotraScrollStorage() {
  try {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(stotraAllScrollMap));
  } catch {}
}

function saveStotraScrollPos(shlokaId, scrollTop) {
  if (!shlokaId) return;
  stotraAllScrollMap[shlokaId] = Math.max(0, Math.round(Number(scrollTop) || 0));
  flushStotraScrollStorage();
}

function getStotraScrollPos(shlokaId) {
  return Number(stotraAllScrollMap[shlokaId]) || 0;
}

function captureCurrentAllListScroll(scopeEl, shlokaId) {
  const listEl = scopeEl?.querySelector('#stotra-full-list');
  if (!listEl) return;
  saveStotraScrollPos(shlokaId, listEl.scrollTop);
}

function restoreAndTrackAllListScroll(scopeEl, shlokaId) {
  const listEl = scopeEl?.querySelector('#stotra-full-list');
  if (!listEl) return;

  const saved = getStotraScrollPos(shlokaId);
  if (saved > 0) {
    listEl.scrollTop = saved;
    requestAnimationFrame(() => {
      if (listEl.isConnected) listEl.scrollTop = saved;
    });
  }

  listEl.addEventListener('scroll', () => {
    stotraAllScrollMap[shlokaId] = Math.max(0, Math.round(listEl.scrollTop));
    if (stotraScrollPersistTimer) clearTimeout(stotraScrollPersistTimer);
    stotraScrollPersistTimer = setTimeout(() => {
      stotraScrollPersistTimer = null;
      flushStotraScrollStorage();
    }, 120);
  }, { passive: true });
}

function detachPopoverListeners() {
  if (cleanupPopoverListeners) {
    cleanupPopoverListeners();
    cleanupPopoverListeners = null;
  }
}

// Prosody-aware Sanskrit syllable weight for metered Anuṣṭubh recitation highlighting
// (syllable-timed chanting uses ~1.24:1 guru-to-laghu ratio rather than spoken 1.6:1,
// keeping 8+8 pāda halves rhythmically balanced).
const DEV_LONG_VOWELS = new Set(['आ', 'ई', 'ऊ', 'ॠ', 'ए', 'ऐ', 'ओ', 'औ', 'ा', 'ी', 'ू', 'ॄ', 'े', 'ै', 'ो', 'ौ']);
function isDevConsonant(c) {
  return (c >= '\u0915' && c <= '\u0939') || (c >= '\u0958' && c <= '\u095F');
}
function isDevIndepVowel(c) {
  return (c >= '\u0905' && c <= '\u0914') || c === '\u0960' || c === '\u0961';
}
function isDevMatra(c) {
  return (c >= '\u093E' && c <= '\u094C') || c === '\u0962' || c === '\u0963';
}
function sanskritWordMetrics(word) {
  const syl = [];
  let consRun = 0;
  let i = 0;
  const n = word.length;
  while (i < n) {
    const c = word[i];
    if (c === 'ॐ') {
      syl.push({ w: 2.2 });
      consRun = 0;
      i += 1;
    } else if (isDevIndepVowel(c)) {
      if (consRun >= 2 && syl.length) syl[syl.length - 1].guru = true;
      syl.push({ guru: DEV_LONG_VOWELS.has(c) });
      consRun = 0;
      i += 1;
    } else if (isDevConsonant(c)) {
      let j = i + 1;
      if (word[j] === '\u093C') j += 1; // nukta
      consRun += 1;
      if (word[j] === '\u094D') {
        i = j + 1; // half consonant joins the following cluster
        continue;
      }
      if (consRun >= 2 && syl.length) syl[syl.length - 1].guru = true;
      let long = false;
      if (isDevMatra(word[j])) {
        long = DEV_LONG_VOWELS.has(word[j]);
        j += 1;
      }
      syl.push({ guru: long });
      consRun = 0;
      i = j;
    } else {
      i += 1;
      continue;
    }
    while (i < n && (word[i] === '\u0902' || word[i] === '\u0903' || word[i] === '\u0901')) {
      if (syl.length) syl[syl.length - 1].guru = true;
      i += 1;
    }
  }
  if (consRun > 0 && syl.length) syl[syl.length - 1].guru = true; // word-final halanta closes the syllable
  const weight = syl.reduce((acc, s) => acc + (s.w || (s.guru ? 1.24 : 1.0)), 0.08);
  return {
    weight: Math.max(1, Number(weight.toFixed(2))),
    syllables: Math.max(1, syl.length)
  };
}

// Render synchronized word spans on BOTH top pronunciation line & bottom Devanagari support line
function renderSyncedVerseHtml(lines, pronStyle, showIast, isCompact = false) {
  let wIdx = 0;
  const pronRows = [];
  const devRows = [];

  lines.forEach((rawLine, lineIdx) => {
    const rawTokens = rawLine.trim().split(/\s+/).filter(Boolean);
    const words = [];
    let endPunct = '';

    for (const tok of rawTokens) {
      if (/^[।॥|—]+$/.test(tok)) {
        endPunct = tok;
      } else {
        const cleanWord = tok.replace(/[।॥]+$/g, '');
        const trailing = tok.slice(cleanWord.length);
        if (cleanWord) words.push({ word: cleanWord, trailing });
      }
    }

    const metrics = words.map(item => sanskritWordMetrics(item.word));
    // Locate natural 8+8 Anuṣṭubh pāda boundary (micro-caesura between pāda 1/2 or 3/4)
    const contentSyls = words.reduce((acc, item, idx) => acc + (item.word === 'ॐ' ? 0 : metrics[idx].syllables), 0);
    let padaBreakIdx = -1;
    if (contentSyls >= 13 && contentSyls <= 19 && words.length >= 3) {
      let run = 0;
      let bestDist = Infinity;
      const halfTarget = contentSyls / 2;
      for (let i = 0; i < words.length - 1; i++) {
        if (words[i].word !== 'ॐ') run += metrics[i].syllables;
        const dist = Math.abs(run - halfTarget);
        if (run >= 6 && run <= 10 && dist < bestDist) {
          bestDist = dist;
          padaBreakIdx = i;
        }
      }
    }

    const pSpans = [];
    const dSpans = [];

    words.forEach((item, idx) => {
      const isLastInLine = idx === words.length - 1;
      const punct = item.trailing || (isLastInLine ? endPunct : '');
      const hasDouble = punct.includes('॥');
      const hasSingle = punct.includes('।');
      const pause = hasDouble
        ? 0.85
        : (hasSingle || isLastInLine)
          ? 1.35
          : (idx === padaBreakIdx ? 0.45 : 0);
      const weight = metrics[idx].weight;
      const isLeadingOm = lineIdx === 0 && idx === 0 && item.word === 'ॐ';
      const omAttr = isLeadingOm ? ' data-leading-om="1"' : '';
      const pronWord = formatPronunciation(item.word, pronStyle);
      const pronPunct = pronStyle === 'iast'
        ? (hasDouble ? ' ||' : hasSingle ? ' |' : '')
        : (hasDouble ? '.' : hasSingle ? ',' : '');
      const devPunct = punct ? ` ${punct}` : '';

      pSpans.push(
        `<span class="recite-word" data-widx="${wIdx}" data-line="${lineIdx}" data-weight="${weight}" data-pause="${pause}"${omAttr}>${pronWord}</span>${pronPunct}`
      );
      dSpans.push(
        `<span class="recite-word" data-widx="${wIdx}" data-line="${lineIdx}" data-weight="${weight}" data-pause="${pause}"${omAttr}>${item.word}</span>${devPunct}`
      );
      wIdx += 1;
    });

    pronRows.push(`<div>${pSpans.join(' ')}</div>`);
    devRows.push(`<div>${dSpans.join(' ')}</div>`);
  });

  if (isCompact) {
    return showIast
      ? `<div class="sac-pron">${pronRows.join('')}</div><div class="sac-dev-support">${devRows.join('')}</div>`
      : `<div class="sac-dev-support" style="color:var(--text);font-size:1.18rem;">${devRows.join('')}</div>`;
  }

  return showIast
    ? `<div class="verse-pron-lines">${pronRows.join('')}</div><div class="verse-dev-support">${devRows.join('')}</div>`
    : `<div class="verse-lines">${devRows.map(r => r.replace('<div>', '<div class="verse-line">')).join('')}</div>`;
}

export function renderShlokaView(container, state, actions) {
  const shloka = SHLOKAS.find(s => s.id === selectedShlokaId) || SHLOKAS[0];
  const isMastered = Boolean(state.masteredShlokas[shloka.id]);
  const showIast = state.settings.showIast;
  const pronStyle = state.settings.pronStyle || 'easy';
  const chantStyle = state.settings.chantStyle || 'anushtubh';
  const masteredCount = Object.keys(state.masteredShlokas).length;

  const shortNavLabel = (s) => s.title
    .split('—')[0]
    .trim()
    .replace(/^Śrīmad\s+/i, '')
    .replace(/^Śrī\s+/i, '');

  container.innerHTML = `
    <div class="shloka-layout">
      <div class="shloka-top-shelf" aria-label="Scripture Library">
        <nav class="shloka-shelf-tabs" role="tablist" aria-label="Quick switch scripture">
          ${SHLOKAS.map(s => {
            const done = Boolean(state.masteredShlokas[s.id]);
            const label = shortNavLabel(s);
            return `
              <button type="button" class="shelf-tab ${s.id === shloka.id ? 'active' : ''}" role="tab" aria-selected="${s.id === shloka.id}" data-shloka-id="${s.id}" title="${s.title}">
                <span class="shelf-tab-name">${label}</span>
                ${done ? `<span class="shelf-tab-done">${ICONS.check}</span>` : (s.isMultiVerse ? `<span class="shelf-tab-count">${s.verses.length}v</span>` : '')}
              </button>
            `;
          }).join('')}
        </nav>
      </div>

      <div class="shloka-reader-main" id="shloka-reader-main">
        ${shloka.isMultiVerse
          ? renderMultiVerseReader(shloka, isMastered, showIast, pronStyle, state)
          : renderSingleShlokaReader(shloka, isMastered, showIast, pronStyle, chantStyle)}
      </div>
    </div>
  `;

  bindShlokaEvents(container, shloka, isMastered, state, actions);
  saveShlokaPosition({ silent: true });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('shloka-reader-change'));
    window.dispatchEvent(new CustomEvent('gurukula:route-sync'));
  }
}

export function openShlokaTarget(shlokaId, verseNum = 1, mode = 'study', { silent = false } = {}) {
  if (shlokaId && SHLOKAS.some(s => s.id === shlokaId)) selectedShlokaId = shlokaId;
  selectedWordIdx = 0;
  stotraViewMode = ['study', 'all', 'recite'].includes(mode) ? mode : 'study';
  stotraVerseNum = Math.max(1, Number(verseNum) || 1);
  saveShlokaPosition({ silent });
}

export function getSelectedShlokaInfo() {
  const shloka = SHLOKAS.find(s => s.id === selectedShlokaId) || SHLOKAS[0];
  const shortTitle = shloka.title.split('—')[0].trim();
  if (shloka.isMultiVerse) {
    const v = shloka.verses[Math.max(0, Math.min(shloka.verses.length - 1, stotraVerseNum - 1))];
    const lbl = v?.label || String(stotraVerseNum);
    return { id: shloka.id, title: shortTitle, subtitle: `Verse ${lbl}` };
  }
  return { id: shloka.id, title: shortTitle, subtitle: '' };
}

function renderPronOnlySwitch(pronStyle) {
  return `
    <div class="pron-style-switch segmented-tabs segmented-sm" id="shloka-pron-switch" role="tablist" aria-label="Pronunciation display style">
      <span class="subtab-slider" aria-hidden="true"></span>
      <button class="subtab-btn ${pronStyle === 'easy' ? 'active' : ''}" role="tab" aria-selected="${pronStyle === 'easy'}" data-pron-style="easy">Easy English</button>
      <button class="subtab-btn ${pronStyle === 'iast' ? 'active' : ''}" role="tab" aria-selected="${pronStyle === 'iast'}" data-pron-style="iast">Scholarly IAST</button>
    </div>
  `;
}

function renderUnifiedAudioBar(shloka, {
  verseNum = 1,
  verseLabel = '',
  trackKey = '',
  chantStyle = 'anushtubh',
  isSingle = false,
  isAllMode = false,
  state = null
} = {}) {
  const master = getLocalMaster(shloka);
  const useMaster = isLocalMasterActive(shloka, state);
  const win = master ? getMasterVerseWindow(master, verseNum) : { startSec: 0 };
  const timeText = master ? `${formatMasterTime(win.startSec)} / ${formatMasterTime(master.durationSec)}` : '';
  const shortTitle = shloka.title.split('—')[0].trim();
  const cleanBarTitle = shortTitle
    .replace(/^Śrīmad\s+/i, '')
    .replace(/^Śrī\s+/i, '');
  const safeTrackKey = trackKey || `${shloka.id}:${verseNum || 1}`;
  const isOwner = getActiveAudioTrackKey() === safeTrackKey;
  const playing = isOwner && isSanskritPlaying();
  const paused = isOwner && isSanskritPaused();

  const leftDockHtml = isAllMode
    ? `
      <div class="recite-dock recite-dock-icons" ${safeTrackKey ? `data-track-key="${safeTrackKey}"` : ''} role="group" aria-label="Recitation controls">
        <button type="button" class="ytm-play-btn ${playing ? 'is-playing' : ''}" id="ytm-play-btn" title="${playing ? 'Pause recitation' : 'Play / Resume recitation'}" aria-label="${playing ? 'Pause recitation' : 'Play / Resume recitation'}">${playing ? ICONS.pause : ICONS.play}</button>
        <button class="rd-btn rd-icon-only stop-audio-btn ${(playing || paused) ? 'audio-active' : ''}" id="stop-stotra-btn" data-stop-audio title="Stop recitation" aria-label="Stop recitation">${ICONS.stop}</button>
      </div>
    `
    : renderReciteDock({
        reciteId: isSingle ? 'recite-shloka-btn' : 'recite-stotra-verse',
        reciteLabel: isSingle ? `Recite ${shortTitle}` : `Recite Verse ${verseLabel || verseNum}`,
        slowId: isSingle ? 'recite-slow-btn' : 'recite-stotra-slow',
        stopId: isSingle ? 'stop-shloka-btn' : 'stop-stotra-btn',
        trackKey: safeTrackKey,
        isPlaying: playing,
        isPaused: paused,
        iconOnly: true,
        ariaLabel: 'Verse recitation controls'
      });

  const activeStyleOpt = CHANT_STYLE_OPTIONS.find(o => o.id === chantStyle) || CHANT_STYLE_OPTIONS[0];
  const activeVoiceShortLabel = useMaster
    ? (master.shortLabel || 'Studio Chant')
    : (activeStyleOpt?.shortLabel || 'Chant');

  return `
    <div class="ytm-scrim" aria-hidden="true"></div>
    <div class="yt-master-strip ytm-card" id="yt-master-strip" data-audio-source="${useMaster ? 'local-master' : 'offline'}" data-yt-state="${useMaster ? 'ready' : 'offline'}">
      <div class="ytm-body">
        <div class="ytm-bar-left">
          ${leftDockHtml}
          <span class="ytm-vsep" aria-hidden="true"></span>
          <div class="ytm-meta-stack">
            <div class="ytm-head">
              <span class="ytm-status-dot" aria-hidden="true"></span>
              <span class="ytm-track-title">${cleanBarTitle}${verseLabel ? ` · ${verseLabel}` : ''}</span>
            </div>
            <div class="ytm-artist-line">
              <strong id="ytm-source-name">${useMaster ? master.artist : 'Indian Scholar Neural TTS'}</strong>
              <span class="ytm-dot-sep">·</span>
              <span class="ytm-state-inline" id="ytm-state-badge">${useMaster ? 'Ad-Free Local' : 'Scholar TTS'}</span>
            </div>
          </div>
        </div>
        <div class="ytm-controls">
          <div class="ytm-voice-wrap" id="ytm-voice-wrap">
            <button type="button" class="ytm-btn ytm-voice-btn" id="shloka-chant-style" aria-haspopup="listbox" aria-expanded="false" title="Choose recitation voice &amp; cadence">
              <span class="ytm-voice-label" id="ytm-voice-label">${activeVoiceShortLabel}</span>
              <span class="ytm-voice-chev" aria-hidden="true">${ICONS.chevronDown}</span>
            </button>
            <div class="ytm-voice-popover" id="ytm-voice-popover" role="listbox" aria-label="Recitation voice" hidden>
              ${master ? `
                <button type="button" class="ytm-vopt ${useMaster ? 'active' : ''}" role="option" aria-selected="${useMaster}" data-chant-value="local-master" data-chant-short="${master.shortLabel || 'Studio Chant'}">
                  <span class="ytm-vopt-main">${master.shortLabel || 'Studio Chant'}</span>
                  <span class="ytm-vopt-sub">${master.subLabel || 'Ad-Free Local Audio'}</span>
                </button>
              ` : ''}
              ${CHANT_STYLE_OPTIONS.map(opt => {
                const isAct = !useMaster && chantStyle === opt.id;
                return `
                  <button type="button" class="ytm-vopt ${isAct ? 'active' : ''}" role="option" aria-selected="${isAct}" data-chant-value="${opt.id}" data-chant-short="${opt.shortLabel}">
                    <span class="ytm-vopt-main">${opt.shortLabel}</span>
                    <span class="ytm-vopt-sub">Neural TTS</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          ${master ? `<span class="ytm-time yt-only" id="ytm-time-badge">${timeText}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

// =========================================================================
// SINGLE SHLOKA READER (with prominent Meaning + Complete Word Glossary)
// =========================================================================
function renderSingleShlokaModeBody(shloka, showIast, pronStyle) {
  const p = (dev, iast = '') => formatPronunciation(dev, pronStyle, iast);
  if (viewMode === 'verse') {
    return `
      <div class="verse-display" id="active-verse-display">
        <div class="verse-display-inner mode-panel" id="active-verse-inner">
          ${renderSyncedVerseHtml(shloka.verseLines, pronStyle, showIast, false)}
        </div>
      </div>
    `;
  }
  if (viewMode === 'split') {
    return `
      <div class="split-display">
        <p class="mode-caption">Sandhi (sound merging) has been untangled below — tap any word to hear and inspect it:</p>
        <div class="split-flow">
          ${shloka.words.map((w, idx) => `
            <button class="split-pill ${idx === selectedWordIdx ? 'active' : ''}" data-word-idx="${idx}">
              ${showIast ? `<span class="sp-pron">${p(w.split, w.iast)}</span>` : ''}
              <span class="sp-dev">${w.split}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }
  return `
    <div class="anvaya-display">
      <p class="mode-caption">Anvaya rearranges Sanskrit poetry into natural Subject → Object → Verb prose order:</p>
      <div class="anvaya-list">
        ${shloka.anvaya.map((a, idx) => `
          <div class="anvaya-row">
            <span class="anvaya-num">${idx + 1}</span>
            <div>
              ${showIast ? `<div class="anvaya-pron">${p(a.dev)}</div>` : ''}
              <div class="anvaya-dev">${a.dev}</div>
              <div class="anvaya-gloss">${a.gloss}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSingleWordDissectorHtml(shloka, showIast, pronStyle) {
  if (selectedWordIdx >= shloka.words.length) selectedWordIdx = 0;
  const activeWord = shloka.words[selectedWordIdx];
  const p = (dev, iast = '') => formatPronunciation(dev, pronStyle, iast);
  return `
    <div class="step-label">Tap Any Word to Dissect Grammar &amp; Pronunciation</div>
    <div class="word-chip-bar">
      ${shloka.words.map((w, idx) => `
        <button class="word-inspect-chip ${idx === selectedWordIdx ? 'active' : ''}" data-word-idx="${idx}">
          ${showIast ? `<span class="wic-pron">${p(w.surface, w.iast)}</span>` : ''}
          <span class="wic-dev devanagari-inline">${w.surface}</span>
        </button>
      `).join('')}
    </div>

    <div class="word-inspector-card">
      <div class="wi-left">
        ${showIast ? `<div class="wi-pron">${p(activeWord.surface, activeWord.iast)}</div>` : ''}
        <div class="wi-surface">${activeWord.surface}</div>
        <button class="btn btn-ghost btn-sm" id="speak-word-btn">${ICONS.volume} <span>Pronounce</span></button>
      </div>
      <div class="wi-details">
        <div class="wi-row"><span class="wi-key">Meaning</span><span class="wi-val wi-meaning">${activeWord.meaning}</span></div>
        <div class="wi-row"><span class="wi-key">Sandhi Split</span><span class="wi-val">${showIast ? `<strong>${p(activeWord.split)}</strong> · ` : ''}<span class="devanagari-inline">${activeWord.split}</span></span></div>
        <div class="wi-row"><span class="wi-key">Stem / Dhātu</span><span class="wi-val">${activeWord.root}</span></div>
        <div class="wi-row"><span class="wi-key">Grammar Tag</span><span class="wi-val"><span class="pill pill-soft">${activeWord.grammar}</span></span></div>
      </div>
    </div>
  `;
}

function hasRealSandhiSplit(surface = '', split = '') {
  if (!split) return false;
  const norm = (s) => String(s).replace(/\s*\+\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return norm(split) !== norm(surface);
}

function renderGlossaryCardInnerHtml(w, showIast, pronStyle) {
  const p = (dev, iast = '') => formatPronunciation(dev, pronStyle, iast);
  const pron = p(w.surface, w.iast);
  const showSplit = hasRealSandhiSplit(w.surface, w.split);
  const splitText = showSplit ? (showIast ? p(w.split) : w.split) : '';
  return `
    <span class="wg-head">
      <span class="wg-pron ${showIast ? '' : 'devanagari-inline'}">${showIast ? pron : w.surface}</span>
      <span class="wg-ico" aria-hidden="true">${ICONS.volume}</span>
    </span>
    ${showIast ? `<span class="wg-dev devanagari-inline">${w.surface}</span>` : ''}
    ${showSplit ? `<span class="wg-split-row"><span class="wg-split-tag">Split</span><span class="wg-split-val ${showIast ? '' : 'devanagari-inline'}">${splitText}</span></span>` : ''}
    <span class="wg-meaning">${w.meaning}</span>
  `;
}

function renderSingleGlossaryRowsHtml(shloka, showIast, pronStyle) {
  return shloka.words.map((w, idx) => `
      <button type="button" class="wg-row ${idx === selectedWordIdx ? 'active' : ''}" data-word-idx="${idx}">
        ${renderGlossaryCardInnerHtml(w, showIast, pronStyle)}
      </button>
    `).join('');
}

function renderMasterShlokaBtn(isMastered, xpReward) {
  if (isMastered) {
    return `
      <button class="master-pill-btn is-mastered" id="master-shloka-btn" type="button" aria-pressed="true" title="Click to unmark as mastered">
        <span class="mpb-ico" aria-hidden="true">${ICONS.check}</span>
        <span>Mastered</span>
      </button>
    `;
  }
  return `
    <button class="master-pill-btn" id="master-shloka-btn" type="button" aria-pressed="false" title="Mark this shloka as mastered">
      <span class="mpb-ico" aria-hidden="true"><svg class="ui-ico ui-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/></svg></span>
      <span>Mark Mastered</span>
      <span class="mpb-xp">+${xpReward} XP</span>
    </button>
  `;
}

function renderSingleShlokaReader(shloka, isMastered, showIast, pronStyle, chantStyle = 'anushtubh') {
  if (selectedWordIdx >= shloka.words.length) selectedWordIdx = 0;

  return `
    <article class="card shloka-card">
      <div class="shloka-card-header">
        <div>
          <div class="shloka-source-tag">${shloka.source} · ${shloka.meter}</div>
          <h2 class="shloka-title">${shloka.title}</h2>
        </div>
        <div class="shloka-header-actions">
          ${renderMasterShlokaBtn(isMastered, shloka.xpReward)}
        </div>
      </div>

      <div class="zen-single-bar">
        <div class="subtab-bar segmented-tabs" id="single-subtab-bar" role="tablist">
          <span class="subtab-slider" aria-hidden="true"></span>
          <button class="subtab-btn ${viewMode === 'verse' ? 'active' : ''}" role="tab" aria-selected="${viewMode === 'verse'}" data-mode="verse">Verse &amp; Meaning</button>
          <button class="subtab-btn ${viewMode === 'split' ? 'active' : ''}" role="tab" aria-selected="${viewMode === 'split'}" data-mode="split">Sandhi Split</button>
          <button class="subtab-btn ${viewMode === 'anvaya' ? 'active' : ''}" role="tab" aria-selected="${viewMode === 'anvaya'}" data-mode="anvaya">Prose Order</button>
        </div>
        ${renderPronOnlySwitch(pronStyle)}
      </div>

      <div class="mode-panel" id="shloka-mode-panel">
        ${renderSingleShlokaModeBody(shloka, showIast, pronStyle)}
      </div>

      <!-- Prominent Verse Meaning Right Below the Verse -->
      <div class="translation-box meaning-prominent">
        <div class="tb-heading">Verse Meaning</div>
        <p class="tb-text">${shloka.translation}</p>
        <div class="puranic-insight">
          <strong>Study Note:</strong> ${shloka.puranicNote}
        </div>
      </div>

      <!-- Interactive Word Dissector -->
      <div class="interactive-words-section" id="single-words-section">
        ${renderSingleWordDissectorHtml(shloka, showIast, pronStyle)}
      </div>

      <!-- Complete Word-by-Word Meaning Table (At a Glance) -->
      <div class="word-glossary-section">
        <div class="step-label">Complete Word-by-Word Meanings</div>
        <div class="word-glossary-grid" id="single-glossary-grid">
          ${renderSingleGlossaryRowsHtml(shloka, showIast, pronStyle)}
        </div>
      </div>

      ${renderUnifiedAudioBar(shloka, {
        verseNum: 1,
        verseLabel: '',
        trackKey: `${shloka.id}:1`,
        chantStyle,
        isSingle: true,
        isAllMode: false
      })}
    </article>
  `;
}

// =========================================================================
// MULTI-VERSE STOTRA READER (e.g., Complete 31-Verse Āditya Hṛdayam)
// =========================================================================
function renderMultiVerseGlossaryHtml(verse, showIast, pronStyle) {
  return verse.words.map(w => `
      <button type="button" class="wg-row" data-speak-direct="${w.surface}">
        ${renderGlossaryCardInnerHtml(w, showIast, pronStyle)}
      </button>
    `).join('');
}

function formatUpNextHtml(stotra, nextVerse, showIast, pronStyle) {
  const shortTitle = stotra.title.split('—')[0].trim();
  if (!nextVerse) {
    return `<span class="run-label">Closing Verse</span><span class="run-line">Final verse of ${shortTitle}</span>`;
  }
  const nLabel = nextVerse.label || String(nextVerse.num);
  const firstLineDev = (nextVerse.lines || [])[0] || '';
  const firstLineIast = (nextVerse.iast || [])[0] || '';
  const lineText = showIast ? formatPronunciation(firstLineDev, pronStyle, firstLineIast) : firstLineDev;
  return `<span class="run-label">Up Next · Verse ${nLabel}</span><span class="run-line ${showIast ? '' : 'devanagari-inline'}">${lineText}</span>`;
}

function renderMultiVerseModeBody(stotra, showIast, pronStyle, state) {
  if (stotraVerseNum < 1 || stotraVerseNum > stotra.verses.length) stotraVerseNum = 1;
  const verse = stotra.verses[stotraVerseNum - 1];
  const prevVerse = stotraVerseNum > 1 ? stotra.verses[stotraVerseNum - 2] : null;
  const nextVerse = stotraVerseNum < stotra.verses.length ? stotra.verses[stotraVerseNum] : null;
  const activeSecIdx = Math.max(0, stotra.sections.findIndex(sec => stotraVerseNum >= sec.range[0] && stotraVerseNum <= sec.range[1]));
  const activeSection = stotra.sections[activeSecIdx] || stotra.sections[0];
  const vLabel = verse.label || String(verse.num);
  const p = (dev, iast = '') => formatPronunciation(dev, pronStyle, iast);
  const chantedKeys = new Set((state?.dailyChants?.keys) || []);
  const chantStyle = state?.settings?.chantStyle || 'anushtubh';
  const chantedCountBySec = {};
  stotra.sections.forEach(sec => {
    chantedCountBySec[sec.id] = stotra.verses.filter(v =>
      v.num >= sec.range[0] && v.num <= sec.range[1] && chantedKeys.has(`${stotra.id}:${v.num}`)
    ).length;
  });

  if (stotraViewMode === 'recite') {
    const secVerses = stotra.verses.length > 40
      ? stotra.verses.filter(v => v.num >= activeSection.range[0] && v.num <= activeSection.range[1])
      : stotra.verses;
    const posInSec = Math.max(1, secVerses.findIndex(v => v.num === stotraVerseNum) + 1);
    const pct = Math.round((stotraVerseNum / Math.max(1, stotra.verses.length)) * 100);
    const nextReciteNum = getNextReciteVerseNum(stotra, stotraVerseNum);
    const nextReciteVerse = nextReciteNum ? stotra.verses[nextReciteNum - 1] : null;
    const isRecitingNow = getActiveAudioTrackKey() === `${stotra.id}:recite` && isSanskritPlaying();

    return `
      <div class="zen-nav-row recite-nav-row">
        <div class="zen-nav-left">
          ${renderSectionPicker({
            sections: stotra.sections,
            activeSecIdx,
            chantedCountBySec
          })}
        </div>
        <div class="recite-nav-right">
          ${renderPronOnlySwitch(pronStyle)}
          <button type="button" class="recite-meaning-toggle ${reciteShowMeaning ? 'active' : ''}" id="recite-meaning-toggle" aria-pressed="${reciteShowMeaning}" title="Toggle verse meaning">Meaning</button>
        </div>
      </div>

      <div class="recite-stage ${isRecitingNow ? 'is-reciting' : ''}" id="recite-stage">
        <div class="recite-progress-track" aria-hidden="true">
          <div class="recite-progress-fill" id="recite-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="recite-stage-meta">
          <span class="recite-stage-sec" id="recite-stage-sec">${activeSection.title}</span>
          <span class="recite-auto-badge" id="recite-auto-badge">Hands-Free · ${stotraVerseNum} / ${stotra.verses.length}</span>
        </div>

        <div class="speaker-banner ${verse.speaker ? '' : 'is-empty'}" id="recite-speaker-banner" aria-hidden="${!verse.speaker}">${verse.speaker || '&nbsp;'}</div>

        <div class="verse-display recite-verse-card" id="active-verse-display">
          <div class="verse-display-inner" id="active-verse-inner">
            ${renderSyncedVerseHtml(verse.lines, pronStyle, showIast, false)}
          </div>
          <div class="verse-picker-wrap verse-corner-picker" id="verse-picker-wrap">
            <button type="button" class="vp-step-btn" id="zen-prev-verse" ${!prevVerse ? 'disabled' : ''} aria-label="Previous verse" title="Previous verse (←)">‹</button>
            <button type="button" class="vp-trigger" id="verse-picker-btn" aria-expanded="false" aria-haspopup="dialog" title="Jump to any verse in this section">
              <span class="vp-label">Verse <strong>${vLabel}</strong></span>
              <span class="vp-pos">${posInSec}/${secVerses.length}</span>
              <span class="vp-chev" aria-hidden="true">${ICONS.chevronDown}</span>
            </button>
            <button type="button" class="vp-step-btn" id="zen-next-verse" ${!nextVerse ? 'disabled' : ''} aria-label="Next verse" title="Next verse (→)">›</button>
            <div class="verse-picker-popover" id="verse-picker-popover" role="dialog" aria-label="Select verse number" hidden>
              <div class="vp-pop-head">
                <span class="vp-pop-title">${activeSection.title}</span>
                <span class="vp-pop-count">${secVerses.length} verses</span>
              </div>
              <div class="verse-num-strip" aria-label="Select verse number">
                ${secVerses.map(v => {
                  const isChantedToday = chantedKeys.has(`${stotra.id}:${v.num}`);
                  return `<button class="vnum-btn ${v.num === stotraVerseNum ? 'active' : ''} ${isChantedToday ? 'chanted-today' : ''}" data-jump-verse="${v.num}" title="${isChantedToday ? 'Chanted today' : `Jump to Verse ${v.label || v.num}`}">${v.shortLabel || v.label || v.num}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="recite-meaning-box" id="recite-meaning-box" ${reciteShowMeaning ? '' : 'hidden'}>
          <div class="recite-meaning-label" id="recite-meaning-label">Meaning · Verse ${vLabel}</div>
          <p class="recite-meaning-text" id="recite-meaning-text">${verse.meaning}</p>
        </div>

        <button type="button" class="recite-up-next" id="recite-up-next" ${nextReciteNum ? `data-next-verse="${nextReciteNum}"` : 'disabled'}>
          ${formatUpNextHtml(stotra, nextReciteVerse, showIast, pronStyle)}
        </button>
      </div>

      ${renderUnifiedAudioBar(stotra, {
        verseNum: verse.num,
        verseLabel: vLabel,
        trackKey: `${stotra.id}:recite`,
        chantStyle,
        isSingle: false,
        isAllMode: false,
        state
      })}
    `;
  }

  if (stotraViewMode === 'study') {
    const secVerses = stotra.verses.length > 40
      ? stotra.verses.filter(v => v.num >= activeSection.range[0] && v.num <= activeSection.range[1])
      : stotra.verses;
    const posInSec = Math.max(1, secVerses.findIndex(v => v.num === stotraVerseNum) + 1);

    return `
      <!-- Zen Single-Row Navigator: Chapter Picker + Easy/IAST -->
      <div class="zen-nav-row">
        <div class="zen-nav-left">
          ${renderSectionPicker({
            sections: stotra.sections,
            activeSecIdx,
            chantedCountBySec
          })}
        </div>
        ${renderPronOnlySwitch(pronStyle)}
      </div>

      <!-- Active Verse Card -->
      <div class="stotra-study-stage">
        <div class="speaker-banner ${verse.speaker ? '' : 'is-empty'}" aria-hidden="${!verse.speaker}">${verse.speaker || '&nbsp;'}</div>

        <div class="verse-display" id="active-verse-display">
          <div class="verse-display-inner mode-panel" id="active-verse-inner">
            ${renderSyncedVerseHtml(verse.lines, pronStyle, showIast, false)}
          </div>
          <div class="verse-picker-wrap verse-corner-picker" id="verse-picker-wrap">
            <button type="button" class="vp-trigger" id="verse-picker-btn" aria-expanded="false" aria-haspopup="dialog" title="Jump to any verse in this section">
              <span class="vp-label">Verse <strong>${vLabel}</strong></span>
              <span class="vp-pos">${posInSec}/${secVerses.length}</span>
              <span class="vp-chev" aria-hidden="true">${ICONS.chevronDown}</span>
            </button>
            <div class="verse-picker-popover" id="verse-picker-popover" role="dialog" aria-label="Select verse number" hidden>
              <div class="vp-pop-head">
                <span class="vp-pop-title">${activeSection.title}</span>
                <span class="vp-pop-count">${secVerses.length} verses</span>
              </div>
              <div class="verse-num-strip" aria-label="Select verse number">
                ${secVerses.map(v => {
                  const isChantedToday = chantedKeys.has(`${stotra.id}:${v.num}`);
                  return `<button class="vnum-btn ${v.num === stotraVerseNum ? 'active' : ''} ${isChantedToday ? 'chanted-today' : ''}" data-jump-verse="${v.num}" title="${isChantedToday ? 'Chanted today' : `Jump to Verse ${v.label || v.num}`}">${v.shortLabel || v.label || v.num}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="stotra-pager">
          <button class="btn btn-ghost" id="prev-verse-btn" ${!prevVerse ? 'disabled' : ''}>← Verse ${prevVerse ? (prevVerse.label || prevVerse.num) : vLabel}</button>
          <span class="pager-pos">${stotraVerseNum} / ${stotra.verses.length}</span>
          <button class="btn btn-primary" id="next-verse-btn" ${!nextVerse ? 'disabled' : ''}>Verse ${nextVerse ? (nextVerse.label || nextVerse.num) : vLabel} →</button>
        </div>

        <div class="translation-box meaning-prominent">
          <div class="tb-heading">Meaning of Verse ${vLabel}</div>
          <p class="tb-text">${verse.meaning}</p>
          ${verse.note ? `<div class="puranic-insight"><strong>Sanskrit Note:</strong> ${verse.note}</div>` : ''}
        </div>

        <div class="word-glossary-section">
          <div class="step-label">Word-by-Word Meanings &amp; Sandhi Splits (Tap to Pronounce)</div>
          <div class="word-glossary-grid" id="stotra-glossary-grid">
            ${renderMultiVerseGlossaryHtml(verse, showIast, pronStyle)}
          </div>
        </div>
      </div>

      ${renderUnifiedAudioBar(stotra, {
        verseNum: verse.num,
        verseLabel: vLabel,
        trackKey: `${stotra.id}:${verse.num}`,
        chantStyle,
        isSingle: false,
        isAllMode: false,
        state
      })}
    `;
  }

  const isChapterScopedAll = stotra.verses.length > 250;
  const visibleSections = isChapterScopedAll ? [activeSection] : stotra.sections;

  return `
    <!-- Full Reading View with Meanings on Every Single Verse -->
    <div class="zen-nav-row">
      <div class="zen-nav-left">
        ${isChapterScopedAll ? renderSectionPicker({
          sections: stotra.sections,
          activeSecIdx,
          chantedCountBySec
        }) : `<span class="all-verses-summary">${stotra.sections.length} ${stotra.sections.length === 1 ? 'Section' : 'Sections'} · ${stotra.verses.length} Verses</span>`}
      </div>
      ${renderPronOnlySwitch(pronStyle)}
    </div>
    <div class="stotra-full-list" id="stotra-full-list" tabindex="0" aria-label="All ${stotra.verses.length} verses and meanings">
      ${visibleSections.map(sec => {
        const secVerses = stotra.verses.filter(v => v.num >= sec.range[0] && v.num <= sec.range[1]);
        return `
          <div class="stotra-sec-block">
            <h3 class="stotra-sec-heading">${sec.title} <span>(${sec.displayRange || `Verses ${sec.range[0]}–${sec.range[1]}`})</span></h3>
            <div class="stotra-verse-cards">
              ${secVerses.map(v => {
                const lbl = v.label || String(v.num);
                return `
                ${v.speaker ? `<div class="speaker-banner speaker-banner-list">${v.speaker}</div>` : ''}
                <div class="stotra-all-card" data-verse-num="${v.num}">
                  <div class="sac-head">
                    <span class="sac-num">Verse ${lbl}</span>
                    <div class="sac-actions">
                      ${(() => {
                        const trackKey = `${stotra.id}:${v.num}`;
                        const isOwner = getActiveAudioTrackKey() === trackKey;
                        return renderReciteDock({
                          reciteLabel: 'Recite',
                          trackKey,
                          isPlaying: isOwner && isSanskritPlaying(),
                          isPaused: isOwner && isSanskritPaused(),
                          compact: true,
                          speakDirect: v.lines.join(' '),
                          chantKey: String(v.num),
                          chantLabel: lbl,
                          ariaLabel: `Verse ${lbl} controls`
                        });
                      })()}
                      <button class="btn btn-ghost btn-sm" data-study-verse="${v.num}">Word Breakdown →</button>
                    </div>
                  </div>
                  <div class="sac-verse-lines">
                    ${renderSyncedVerseHtml(v.lines, pronStyle, showIast, true)}
                  </div>
                  <div class="sac-meaning">
                    <span class="sac-m-label">Meaning:</span> ${v.meaning}
                  </div>
                  <div class="sac-words-inline">
                    ${v.words.map(w => {
                      const pron = p(w.surface, w.iast);
                      return `<span class="sac-word-chip">${showIast ? `<strong>${pron}</strong> <span class="devanagari-inline sac-w-dev">${w.surface}</span>` : `<strong class="devanagari-inline">${w.surface}</strong>`}: ${w.meaning}</span>`;
                    }).join('')}
                  </div>
                </div>
              `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
    ${renderUnifiedAudioBar(stotra, {
      verseNum: stotraVerseNum,
      verseLabel: vLabel,
      trackKey: `${stotra.id}:${stotraVerseNum}`,
      chantStyle,
      isSingle: false,
      isAllMode: true,
      state
    })}
  `;
}

function renderMultiVerseReader(stotra, isMastered, showIast, pronStyle, state) {
  if (stotraVerseNum < 1 || stotraVerseNum > stotra.verses.length) stotraVerseNum = 1;
  const verse = stotra.verses[stotraVerseNum - 1];
  const vLabel = verse.label || String(verse.num);

  return `
    <article class="card shloka-card">
      <div class="shloka-card-header">
        <div>
          <div class="shloka-source-tag">${stotra.source}</div>
          <h2 class="shloka-title">${stotra.title} <span class="devanagari-inline stotra-title-dev">(${stotra.sanskritTitle})</span></h2>
        </div>
        <div class="shloka-header-actions">
          <div class="subtab-bar segmented-tabs segmented-sm" id="stotra-subtab-bar" role="tablist">
            <span class="subtab-slider" aria-hidden="true"></span>
            <button class="subtab-btn ${stotraViewMode === 'study' ? 'active' : ''}" role="tab" aria-selected="${stotraViewMode === 'study'}" data-stotra-mode="study">Study · ${vLabel} (${stotraVerseNum}/${stotra.verses.length})</button>
            <button class="subtab-btn ${stotraViewMode === 'all' ? 'active' : ''}" role="tab" aria-selected="${stotraViewMode === 'all'}" data-stotra-mode="all">All ${stotra.verses.length} Verses</button>
            <button class="subtab-btn ${stotraViewMode === 'recite' ? 'active' : ''}" role="tab" aria-selected="${stotraViewMode === 'recite'}" data-stotra-mode="recite" title="Hands-free continuous recitation — auto-advances verses with zero scrolling">Continuous</button>
          </div>
          ${renderMasterShlokaBtn(isMastered, stotra.xpReward)}
        </div>
      </div>

      <div class="mode-panel" id="stotra-mode-panel">
        ${renderMultiVerseModeBody(stotra, showIast, pronStyle, state)}
      </div>
    </article>
  `;
}

function playVerseAudio(scopeRoot, shloka, state, { text, verseNum = 0, triggerEl, trackKey, syncContainer, slow = false }) {
  const master = getLocalMaster(shloka);
  if (isLocalMasterActive(shloka, state) && master && verseNum) {
    const win = getMasterVerseWindow(master, verseNum);
    updateMasterStripClock(shloka, win.startSec);
    speakLocalMasterVerse(master, verseNum, state.settings.sound, {
      slow,
      triggerEl,
      trackKey,
      syncContainer,
      fallbackText: text,
      onTimeTick: (raw) => updateMasterStripClock(shloka, raw)
    });
    return;
  }
  speakSanskrit(text, state.settings.sound, {
    slow,
    triggerEl,
    trackKey,
    syncContainer,
    isMantra: true
  });
}

function bindPanelAudioAndDirectSpeak(root, shloka, state, actions) {
  root.querySelectorAll('[data-pause-audio]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = togglePauseSanskritAudio(btn.closest('.recite-dock'));
      if (stotraViewMode === 'recite') {
        const stage = document.getElementById('recite-stage');
        if (res === 'paused') {
          stage?.classList.remove('is-reciting');
          releaseWakeLock();
        } else if (res === 'resumed') {
          stage?.classList.add('is-reciting');
          acquireWakeLock();
        }
      }
    });
  });
  root.querySelectorAll('[data-stop-audio]').forEach(btn => {
    btn.addEventListener('click', () => {
      cancelContinuousRecite();
      document.getElementById('recite-stage')?.classList.remove('is-reciting');
      stopSanskritAudio(btn.closest('.recite-dock'));
    });
  });
  root.querySelectorAll('[data-speak-direct]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dock = btn.closest('.recite-dock');
      if (dock && togglePauseSanskritAudio(dock) !== 'idle') return;
      const card = btn.closest('.stotra-all-card');
      const verseNum = card ? Number(card.dataset.verseNum) : Number(btn.dataset.chantKey || 0);
      if (card) {
        playVerseAudio(root, shloka, state, {
          text: btn.dataset.speakDirect,
          verseNum,
          triggerEl: btn,
          trackKey: dock?.dataset?.trackKey || null,
          syncContainer: card
        });
      } else {
        speakSanskrit(btn.dataset.speakDirect, state.settings.sound, {
          triggerEl: btn,
          trackKey: dock?.dataset?.trackKey || null
        });
      }
      if (btn.dataset.chantKey && actions.recordShlokaChant) {
        actions.recordShlokaChant({
          shlokaId: shloka.id,
          verseKey: btn.dataset.chantKey,
          verseLabel: btn.dataset.chantLabel || btn.dataset.chantKey,
          title: shloka.title
        });
      }
    });
  });

  root.querySelector('#ytm-play-btn')?.addEventListener('click', () => {
    const studyRecite = root.querySelector('#recite-stotra-verse') || document.getElementById('recite-stotra-verse');
    if (studyRecite) {
      studyRecite.click();
      return;
    }
    if (togglePauseSanskritAudio() === 'idle') {
      (root.querySelector('.stotra-all-card [data-recite-toggle]') || document.querySelector('.stotra-all-card [data-recite-toggle]'))?.click();
    }
  });

  if (isLocalMasterActive(shloka, state)) {
    const master = getLocalMaster(shloka);
    if (master?.src) preloadLocalMaster(master.src);
  }
}

function bindMultiVersePanelEvents(panel, container, shloka, state, actions) {
  detachPopoverListeners();
  bindPanelAudioAndDirectSpeak(panel, shloka, state, actions);
  restoreAndTrackAllListScroll(panel, shloka.id);

  // Section Picker & Verse Picker Popovers
  const pickerBtn = panel.querySelector('#section-picker-btn');
  const popover = panel.querySelector('#section-popover');
  const vPickerBtn = panel.querySelector('#verse-picker-btn');
  const vPopover = panel.querySelector('#verse-picker-popover');

  const closeSectionPopover = () => {
    if (!popover || !pickerBtn) return;
    popover.classList.remove('open');
    popover.hidden = true;
    pickerBtn.setAttribute('aria-expanded', 'false');
  };
  const closeVersePopover = () => {
    if (!vPopover || !vPickerBtn) return;
    vPopover.classList.remove('open');
    vPopover.hidden = true;
    vPickerBtn.setAttribute('aria-expanded', 'false');
    panel.querySelector('#active-verse-display')?.classList.remove('has-open-popover');
  };

  if (pickerBtn && popover) {
    pickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (popover.hidden) {
        closeVersePopover();
        popover.hidden = false;
        requestAnimationFrame(() => popover.classList.add('open'));
        pickerBtn.setAttribute('aria-expanded', 'true');
        popover.querySelector('.sp-option.active')?.scrollIntoView({ block: 'nearest' });
      } else {
        closeSectionPopover();
      }
    });
  }

  if (vPickerBtn && vPopover) {
    vPickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (vPopover.hidden) {
        closeSectionPopover();
        vPopover.hidden = false;
        requestAnimationFrame(() => vPopover.classList.add('open'));
        vPickerBtn.setAttribute('aria-expanded', 'true');
        panel.querySelector('#active-verse-display')?.classList.add('has-open-popover');
        vPopover.querySelector('.vnum-btn.active')?.scrollIntoView({ block: 'nearest' });
      } else {
        closeVersePopover();
      }
    });
  }

  if ((pickerBtn && popover) || (vPickerBtn && vPopover)) {
    const onDocClick = (e) => {
      if (popover && !popover.hidden && !popover.contains(e.target) && !pickerBtn?.contains(e.target)) {
        closeSectionPopover();
      }
      if (vPopover && !vPopover.hidden && !vPopover.contains(e.target) && !vPickerBtn?.contains(e.target)) {
        closeVersePopover();
      }
    };
    const onDocKey = (e) => {
      if (e.key === 'Escape') {
        closeSectionPopover();
        closeVersePopover();
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKey);
    cleanupPopoverListeners = () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKey);
    };
  }

  const logVerseChant = (v) => {
    if (!v) return;
    actions.recordShlokaChant?.({
      shlokaId: shloka.id,
      verseKey: String(v.num),
      verseLabel: v.label || String(v.num),
      title: shloka.title
    });
    const vBtn = panel.querySelector(`.vnum-btn[data-jump-verse="${v.num}"]`);
    if (vBtn) vBtn.classList.add('chanted-today');
  };

  const updateReciteStageInPlace = (nextVerseNum) => {
    const nextVerse = shloka.verses[nextVerseNum - 1];
    if (!nextVerse) return;
    stotraVerseNum = nextVerseNum;
    saveShlokaPosition();

    const showIast = state.settings.showIast;
    const pronStyle = state.settings.pronStyle || 'easy';
    const vLabel = nextVerse.label || String(nextVerse.num);
    const total = shloka.verses.length;
    const activeSecIdx = Math.max(0, shloka.sections.findIndex(sec => stotraVerseNum >= sec.range[0] && stotraVerseNum <= sec.range[1]));
    const activeSection = shloka.sections[activeSecIdx] || shloka.sections[0];
    const secVerses = total > 40
      ? shloka.verses.filter(v => v.num >= activeSection.range[0] && v.num <= activeSection.range[1])
      : shloka.verses;
    const posInSec = Math.max(1, secVerses.findIndex(v => v.num === stotraVerseNum) + 1);

    const inner = panel.querySelector('#active-verse-inner');
    if (inner) {
      inner.innerHTML = renderSyncedVerseHtml(nextVerse.lines, pronStyle, showIast, false);
      inner.classList.remove('recite-swap-in');
      void inner.offsetWidth;
      inner.classList.add('recite-swap-in');
    }

    const spk = panel.querySelector('#recite-speaker-banner');
    if (spk) {
      spk.textContent = nextVerse.speaker || '\u00A0';
      spk.classList.toggle('is-empty', !nextVerse.speaker);
      spk.setAttribute('aria-hidden', String(!nextVerse.speaker));
    }
    const mLbl = panel.querySelector('#recite-meaning-label');
    if (mLbl) mLbl.textContent = `Meaning · Verse ${vLabel}`;
    const mTxt = panel.querySelector('#recite-meaning-text');
    if (mTxt) mTxt.textContent = nextVerse.meaning;

    const fill = panel.querySelector('#recite-progress-fill');
    if (fill) fill.style.width = `${Math.round((stotraVerseNum / Math.max(1, total)) * 100)}%`;
    const badge = panel.querySelector('#recite-auto-badge');
    if (badge) badge.textContent = `Hands-Free · ${stotraVerseNum} / ${total}`;
    const secEl = panel.querySelector('#recite-stage-sec');
    if (secEl) secEl.textContent = activeSection.title;

    const vpLbl = panel.querySelector('.vp-label');
    if (vpLbl) vpLbl.innerHTML = `Verse <strong>${vLabel}</strong>`;
    const vpPos = panel.querySelector('.vp-pos');
    if (vpPos) vpPos.textContent = `${posInSec}/${secVerses.length}`;
    const prevBtn = panel.querySelector('#zen-prev-verse');
    if (prevBtn) prevBtn.disabled = stotraVerseNum <= 1;
    const nextBtn = panel.querySelector('#zen-next-verse');
    if (nextBtn) nextBtn.disabled = stotraVerseNum >= total;

    const studyTab = document.querySelector('#stotra-subtab-bar [data-stotra-mode="study"]');
    if (studyTab) studyTab.textContent = `Study · ${vLabel} (${stotraVerseNum}/${total})`;

    const shortTitle = shloka.title.split('—')[0].trim().replace(/^Śrīmad\s+/i, '').replace(/^Śrī\s+/i, '');
    const trackTitle = panel.querySelector('.ytm-track-title') || document.querySelector('.ytm-track-title');
    if (trackTitle) trackTitle.textContent = `${shortTitle} · ${vLabel}`;

    const nextAfterNum = getNextReciteVerseNum(shloka, stotraVerseNum);
    const nextAfterVerse = nextAfterNum ? shloka.verses[nextAfterNum - 1] : null;
    const upNextBtn = panel.querySelector('#recite-up-next');
    if (upNextBtn) {
      upNextBtn.innerHTML = formatUpNextHtml(shloka, nextAfterVerse, showIast, pronStyle);
      if (nextAfterNum) {
        upNextBtn.dataset.nextVerse = String(nextAfterNum);
        upNextBtn.disabled = false;
      } else {
        delete upNextBtn.dataset.nextVerse;
        upNextBtn.disabled = true;
      }
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('shloka-reader-change'));
    }
  };

  const startContinuousRecite = (triggerEl, { slow = false } = {}) => {
    cancelContinuousRecite();
    const myTok = ++continuousToken;
    acquireWakeLock();
    const stage = panel.querySelector('#recite-stage') || document.getElementById('recite-stage');
    stage?.classList.add('is-reciting');

    const master = getLocalMaster(shloka);
    if (isLocalMasterActive(shloka, state) && master) {
      const startVerse = shloka.verses[stotraVerseNum - 1];
      if (!startVerse) return;
      logVerseChant(startVerse);
      const win = getMasterVerseWindow(master, stotraVerseNum);
      updateMasterStripClock(shloka, win.startSec);

      speakLocalMasterVerse(master, stotraVerseNum, state.settings.sound, {
        slow,
        continuous: true,
        triggerEl,
        trackKey: `${shloka.id}:recite`,
        syncContainer: panel.querySelector('#active-verse-display'),
        fallbackText: startVerse.lines.join(' '),
        onTimeTick: (raw) => updateMasterStripClock(shloka, raw),
        onVerseBoundary: () => {
          if (myTok !== continuousToken || stotraViewMode !== 'recite') return null;
          const nextNum = getNextReciteVerseNum(shloka, stotraVerseNum);
          if (!nextNum) return null;
          const nextWin = getMasterVerseWindow(master, nextNum);
          const midOffset = Number.isFinite(nextWin.midSec) ? nextWin.midSec - nextWin.startSec : null;
          updateReciteStageInPlace(nextNum);
          logVerseChant(shloka.verses[nextNum - 1]);
          rebindActiveWordSync(panel.querySelector('#active-verse-display'), {
            startPad: 0,
            endPad: 0,
            visualLead: slow ? 0.06 : 0.09,
            midOffset
          });
          return { startSec: nextWin.startSec, endSec: nextWin.endSec };
        },
        onEnded: () => {
          if (myTok === continuousToken) {
            releaseWakeLock();
            (panel.querySelector('#recite-stage') || document.getElementById('recite-stage'))?.classList.remove('is-reciting');
          }
        }
      });
      return;
    }

    const curVerse = shloka.verses[stotraVerseNum - 1];
    if (!curVerse) return;
    logVerseChant(curVerse);
    speakSanskrit(curVerse.lines.join(' '), state.settings.sound, {
      slow,
      triggerEl,
      trackKey: `${shloka.id}:recite`,
      syncContainer: panel.querySelector('#active-verse-display'),
      isMantra: true,
      onEnded: () => {
        if (myTok !== continuousToken || stotraViewMode !== 'recite') return;
        const nextNum = getNextReciteVerseNum(shloka, stotraVerseNum);
        if (!nextNum) {
          cancelContinuousRecite();
          (panel.querySelector('#recite-stage') || document.getElementById('recite-stage'))?.classList.remove('is-reciting');
          return;
        }
        continuousTimer = setTimeout(() => {
          if (myTok !== continuousToken || stotraViewMode !== 'recite') return;
          updateReciteStageInPlace(nextNum);
          startContinuousRecite(panel.querySelector('#recite-stotra-verse') || triggerEl, { slow });
        }, 450);
      }
    });
  };

  panel.querySelector('#recite-meaning-toggle')?.addEventListener('click', (e) => {
    reciteShowMeaning = !reciteShowMeaning;
    const btn = e.currentTarget;
    btn.classList.toggle('active', reciteShowMeaning);
    btn.setAttribute('aria-pressed', String(reciteShowMeaning));
    const box = panel.querySelector('#recite-meaning-box');
    if (box) box.hidden = !reciteShowMeaning;
  });

  panel.querySelector('#recite-up-next')?.addEventListener('click', (e) => {
    const nextNum = Number(e.currentTarget.dataset.nextVerse);
    if (!nextNum) return;
    const wasPlaying = isSanskritPlaying();
    playChime('tap', state.settings.sound);
    updateReciteStageInPlace(nextNum);
    if (wasPlaying) {
      startContinuousRecite(panel.querySelector('#recite-stotra-verse'));
    } else {
      cancelContinuousRecite();
      stopSanskritAudio();
    }
  });

  const goPrevVerse = () => {
    if (stotraVerseNum > 1) {
      const wasPlaying = stotraViewMode === 'recite' && isSanskritPlaying();
      cancelContinuousRecite();
      stopSanskritAudio();
      stotraVerseNum -= 1;
      playChime('tap', state.settings.sound);
      renderShlokaView(container, state, actions);
      if (wasPlaying && stotraViewMode === 'recite') {
        const nextBtn = container.querySelector('#recite-stotra-verse');
        nextBtn?.click();
      }
    }
  };
  const goNextVerse = () => {
    if (stotraVerseNum < shloka.verses.length) {
      const wasPlaying = stotraViewMode === 'recite' && isSanskritPlaying();
      cancelContinuousRecite();
      stopSanskritAudio();
      stotraVerseNum += 1;
      playChime('tap', state.settings.sound);
      renderShlokaView(container, state, actions);
      if (wasPlaying && stotraViewMode === 'recite') {
        const nextBtn = container.querySelector('#recite-stotra-verse');
        nextBtn?.click();
      }
    }
  };

  panel.querySelectorAll('[data-jump-verse]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.jumpVerse);
      if (!target) return;
      const wasPlaying = stotraViewMode === 'recite' && isSanskritPlaying();
      cancelContinuousRecite();
      stopSanskritAudio();
      stotraVerseNum = target;
      if (stotraViewMode === 'all') saveStotraScrollPos(shloka.id, 0);
      playChime('tap', state.settings.sound);
      renderShlokaView(container, state, actions);
      if (wasPlaying && stotraViewMode === 'recite') {
        container.querySelector('#recite-stotra-verse')?.click();
      }
    });
  });

  panel.querySelectorAll('[data-study-verse]').forEach(btn => {
    btn.addEventListener('click', () => {
      captureCurrentAllListScroll(panel, shloka.id);
      cancelContinuousRecite();
      stopSanskritAudio();
      stotraVerseNum = Number(btn.dataset.studyVerse);
      stotraViewMode = 'study';
      playChime('tap', state.settings.sound);
      renderShlokaView(container, state, actions);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  panel.querySelector('#prev-verse-btn')?.addEventListener('click', goPrevVerse);
  panel.querySelector('#zen-prev-verse')?.addEventListener('click', goPrevVerse);
  panel.querySelector('#next-verse-btn')?.addEventListener('click', goNextVerse);
  panel.querySelector('#zen-next-verse')?.addEventListener('click', goNextVerse);

  const activeVerse = shloka.verses[stotraVerseNum - 1];
  const logActiveVerseChant = () => logVerseChant(activeVerse);

  panel.querySelector('#recite-stotra-verse')?.addEventListener('click', (e) => {
    const dock = e.currentTarget.closest('.recite-dock');
    if (dock) {
      const toggleRes = togglePauseSanskritAudio(dock);
      if (toggleRes !== 'idle') {
        if (stotraViewMode === 'recite') {
          const stage = panel.querySelector('#recite-stage') || document.getElementById('recite-stage');
          if (toggleRes === 'paused') {
            stage?.classList.remove('is-reciting');
            releaseWakeLock();
          } else {
            stage?.classList.add('is-reciting');
            acquireWakeLock();
          }
        }
        return;
      }
    }
    if (stotraViewMode === 'recite') {
      startContinuousRecite(e.currentTarget, { slow: false });
      return;
    }
    if (activeVerse) {
      playVerseAudio(panel, shloka, state, {
        text: activeVerse.lines.join(' '),
        verseNum: activeVerse.num,
        triggerEl: e.currentTarget,
        trackKey: `${shloka.id}:${activeVerse.num}`,
        syncContainer: panel.querySelector('#active-verse-display')
      });
      logActiveVerseChant();
    }
  });
  panel.querySelector('#recite-stotra-slow')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (btn.classList.contains('is-speaking') || btn.classList.contains('is-paused')) {
      const toggleRes = togglePauseSanskritAudio(btn.closest('.recite-dock'));
      if (stotraViewMode === 'recite') {
        const stage = panel.querySelector('#recite-stage') || document.getElementById('recite-stage');
        if (toggleRes === 'paused') {
          stage?.classList.remove('is-reciting');
          releaseWakeLock();
        } else if (toggleRes === 'resumed') {
          stage?.classList.add('is-reciting');
          acquireWakeLock();
        }
      }
      return;
    }
    if (stotraViewMode === 'recite') {
      startContinuousRecite(btn, { slow: true });
      return;
    }
    if (activeVerse) {
      playVerseAudio(panel, shloka, state, {
        text: activeVerse.lines.join(' '),
        verseNum: activeVerse.num,
        slow: true,
        triggerEl: btn,
        trackKey: `${shloka.id}:${activeVerse.num}`,
        syncContainer: panel.querySelector('#active-verse-display')
      });
      logActiveVerseChant();
    }
  });
}

function swapInnerVersePreservingHeight(verseBox, verseInner, buildHtml, dir) {
  if (!verseInner) return;
  if (verseBox) verseBox.style.minHeight = `${verseBox.offsetHeight}px`;
  swapPanelSmoothly(
    verseInner,
    buildHtml,
    () => {
      if (verseBox) requestAnimationFrame(() => { verseBox.style.minHeight = ''; });
    },
    dir
  );
}

function bindSingleWordEvents(readerMain, container, shloka, state, actions) {
  readerMain.querySelectorAll('.word-chip-bar [data-word-idx], .word-glossary-grid [data-word-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedWordIdx = Number(btn.dataset.wordIdx);
      const w = shloka.words[selectedWordIdx];
      speakSanskrit(w.surface, state.settings.sound);
      renderShlokaView(container, state, actions);
    });
  });

  readerMain.querySelector('#speak-word-btn')?.addEventListener('click', (e) => {
    const w = shloka.words[selectedWordIdx];
    if (w) speakSanskrit(w.surface, state.settings.sound, { triggerEl: e.currentTarget });
  });
}

function bindShlokaPronSwitch(scopeEl, container, shloka, state, actions) {
  if (cleanupVoicePopover) {
    cleanupVoicePopover();
    cleanupVoicePopover = null;
  }

  const voiceBtn = scopeEl.querySelector('#shloka-chant-style') || document.getElementById('shloka-chant-style');
  const voicePopover = scopeEl.querySelector('#ytm-voice-popover') || document.getElementById('ytm-voice-popover');
  const voiceLabel = scopeEl.querySelector('#ytm-voice-label') || document.getElementById('ytm-voice-label');

  const closeVoicePopover = () => {
    if (!voicePopover || !voiceBtn) return;
    voicePopover.hidden = true;
    voiceBtn.setAttribute('aria-expanded', 'false');
  };

  if (voiceBtn && voicePopover) {
    voiceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (voicePopover.hidden) {
        voicePopover.hidden = false;
        voiceBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeVoicePopover();
      }
    });

    voicePopover.querySelectorAll('[data-chant-value]').forEach(optBtn => {
      optBtn.addEventListener('click', () => {
        const nextTone = optBtn.dataset.chantValue;
        const shortTxt = optBtn.dataset.chantShort || optBtn.textContent.trim();
        closeVoicePopover();
        if (!nextTone) return;

        voicePopover.querySelectorAll('[data-chant-value]').forEach(b => {
          const isAct = b === optBtn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        if (voiceLabel) voiceLabel.textContent = shortTxt;

        const master = getLocalMaster(shloka);
        const stripEl = scopeEl.querySelector('#yt-master-strip') || document.getElementById('yt-master-strip');
        const srcNameEl = stripEl?.querySelector('#ytm-source-name');
        const stateBadgeEl = stripEl?.querySelector('#ytm-state-badge');
        const timeBadgeEl = stripEl?.querySelector('#ytm-time-badge');

        if (master) {
          if (nextTone === 'local-master') {
            stopSanskritAudio();
            actions.updateSetting('masterAudioSource', 'local-master', { skipRender: true });
            if (stripEl) {
              stripEl.setAttribute('data-audio-source', 'local-master');
              stripEl.setAttribute('data-yt-state', 'ready');
            }
            if (srcNameEl) srcNameEl.textContent = master.artist;
            if (stateBadgeEl) stateBadgeEl.textContent = 'Ad-Free Local';
            const win = getMasterVerseWindow(master, stotraVerseNum);
            if (timeBadgeEl) timeBadgeEl.textContent = `${formatMasterTime(win.startSec)} / ${formatMasterTime(master.durationSec)}`;
            preloadLocalMaster(master.src);
            playChime('tap', state.settings.sound);
            return;
          }
          const wasMaster = (state.settings.masterAudioSource || 'local-master') === 'local-master';
          if (wasMaster) stopSanskritAudio();
          actions.updateSetting('masterAudioSource', 'offline', { skipRender: true });
          if (stripEl) {
            stripEl.setAttribute('data-audio-source', 'offline');
            stripEl.setAttribute('data-yt-state', 'offline');
          }
          if (srcNameEl) srcNameEl.textContent = 'Indian Scholar Neural TTS';
          if (stateBadgeEl) stateBadgeEl.textContent = 'Scholar TTS';
        }

        actions.updateSetting('chantStyle', nextTone, { skipRender: true });
        configureAudioPrefs({ chantStyle: nextTone });
        if (!isSanskritPlaying()) playChime('tap', state.settings.sound);
      });
    });

    const onDocClick = (e) => {
      if (!voicePopover.hidden && !voicePopover.contains(e.target) && !voiceBtn.contains(e.target)) {
        closeVoicePopover();
      }
    };
    const onDocKey = (e) => {
      if (e.key === 'Escape' && !voicePopover.hidden) closeVoicePopover();
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onDocKey);
    cleanupVoicePopover = () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKey);
    };
  }

  const pronSwitch = scopeEl.querySelector('#shloka-pron-switch');
  if (!pronSwitch) return;
  initSegmentedBar(pronSwitch);

  pronSwitch.querySelectorAll('[data-pron-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStyle = btn.dataset.pronStyle;
      const curStyle = state.settings.pronStyle || 'easy';
      if (nextStyle === curStyle) return;
      const dir = nextStyle === 'iast' ? 1 : -1;
      stopSanskritAudio();
      playChime('tap', state.settings.sound);
      actions.updateSetting('pronStyle', nextStyle, { skipRender: true });

      pronSwitch.querySelectorAll('[data-pron-style]').forEach(b => {
        const isAct = b.dataset.pronStyle === nextStyle;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(pronSwitch, true);

      const showIast = state.settings.showIast;
      if (!shloka.isMultiVerse) {
        const modePanel = scopeEl.querySelector('#shloka-mode-panel');
        const verseBox = scopeEl.querySelector('#active-verse-display');
        const verseInner = scopeEl.querySelector('#active-verse-inner');
        if (viewMode === 'verse' && verseInner) {
          swapInnerVersePreservingHeight(
            verseBox,
            verseInner,
            () => renderSyncedVerseHtml(shloka.verseLines, nextStyle, showIast, false),
            dir
          );
        } else if (modePanel) {
          swapPanelSmoothly(
            modePanel,
            () => renderSingleShlokaModeBody(shloka, showIast, nextStyle),
            () => {
              modePanel.querySelectorAll('[data-word-idx]').forEach(wBtn => {
                wBtn.addEventListener('click', () => {
                  selectedWordIdx = Number(wBtn.dataset.wordIdx);
                  const w = shloka.words[selectedWordIdx];
                  speakSanskrit(w.surface, state.settings.sound);
                  renderShlokaView(container, state, actions);
                });
              });
            },
            dir
          );
        }
        const wordsSec = scopeEl.querySelector('#single-words-section');
        if (wordsSec) wordsSec.innerHTML = renderSingleWordDissectorHtml(shloka, showIast, nextStyle);
        const glossGrid = scopeEl.querySelector('#single-glossary-grid');
        if (glossGrid) glossGrid.innerHTML = renderSingleGlossaryRowsHtml(shloka, showIast, nextStyle);
        bindSingleWordEvents(scopeEl, container, shloka, state, actions);
      } else if (stotraViewMode === 'study' || stotraViewMode === 'recite') {
        const activeVerse = shloka.verses[stotraVerseNum - 1];
        if (!activeVerse) return;
        const verseBox = scopeEl.querySelector('#active-verse-display');
        const verseInner = scopeEl.querySelector('#active-verse-inner');
        if (stotraViewMode === 'recite') {
          if (verseInner) verseInner.innerHTML = renderSyncedVerseHtml(activeVerse.lines, nextStyle, showIast, false);
          const upNextBtn = scopeEl.querySelector('#recite-up-next');
          if (upNextBtn) {
            const nextNum = Number(upNextBtn.dataset.nextVerse) || 0;
            const nextV = nextNum ? shloka.verses[nextNum - 1] : null;
            upNextBtn.innerHTML = formatUpNextHtml(shloka, nextV, showIast, nextStyle);
          }
          if (isSanskritPlaying() && isYtMasterActive(shloka, state)) {
            const activeYt = getActiveYtMaster(shloka, state);
            const omitLeadingOm = Array.isArray(activeYt?.omitLeadingOmVerses)
              && activeYt.omitLeadingOmVerses.includes(Number(activeVerse.num));
            rebindActiveWordSync(verseBox, { startPad: 0, endPad: 0, omitLeadingOm, visualLead: 0.10 });
          }
        } else {
          swapInnerVersePreservingHeight(
            verseBox,
            verseInner,
            () => renderSyncedVerseHtml(activeVerse.lines, nextStyle, showIast, false),
            dir
          );
          const glossGrid = scopeEl.querySelector('#stotra-glossary-grid');
          if (glossGrid) {
            glossGrid.innerHTML = renderMultiVerseGlossaryHtml(activeVerse, showIast, nextStyle);
            glossGrid.querySelectorAll('[data-speak-direct]').forEach(gBtn => {
              gBtn.addEventListener('click', () => {
                speakSanskrit(gBtn.dataset.speakDirect, state.settings.sound);
              });
            });
          }
        }
      } else {
        const p = (dev, iast = '') => formatPronunciation(dev, nextStyle, iast);
        const listEl = scopeEl.querySelector('#stotra-full-list');
        let anchorCard = null;
        let anchorPrevTop = 0;
        if (listEl) {
          const listTop = listEl.getBoundingClientRect().top;
          anchorCard = [...listEl.querySelectorAll('.stotra-all-card')]
            .find(c => c.getBoundingClientRect().bottom > listTop + 8) || null;
          if (anchorCard) {
            anchorPrevTop = anchorCard.getBoundingClientRect().top - listTop;
          }
        }
        scopeEl.querySelectorAll('.stotra-all-card').forEach(card => {
          const vNum = Number(card.dataset.verseNum);
          const v = shloka.verses.find(x => x.num === vNum);
          if (!v) return;
          const linesEl = card.querySelector('.sac-verse-lines');
          if (linesEl) linesEl.innerHTML = renderSyncedVerseHtml(v.lines, nextStyle, showIast, true);
          const wordsEl = card.querySelector('.sac-words-inline');
          if (wordsEl) {
            wordsEl.innerHTML = v.words.map(w => {
              const pron = p(w.surface, w.iast);
              return `<span class="sac-word-chip">${showIast ? `<strong>${pron}</strong> <span class="devanagari-inline sac-w-dev">${w.surface}</span>` : `<strong class="devanagari-inline">${w.surface}</strong>`}: ${w.meaning}</span>`;
            }).join('');
          }
        });
        if (listEl && anchorCard) {
          const listTop = listEl.getBoundingClientRect().top;
          const anchorNextTop = anchorCard.getBoundingClientRect().top - listTop;
          listEl.scrollTop += (anchorNextTop - anchorPrevTop);
          saveStotraScrollPos(shloka.id, listEl.scrollTop);
        }
      }
    });
  });
}

function bindShlokaReaderEvents(readerMain, container, shloka, isMastered, state, actions) {
  detachPopoverListeners();

  readerMain.querySelector('#master-shloka-btn')?.addEventListener('click', () => {
    if (!isMastered) {
      playChime('complete', state.settings.sound);
      actions.masterShloka(shloka.id, shloka.xpReward);
    } else {
      playChime('tap', state.settings.sound);
      actions.unmasterShloka(shloka.id, shloka.xpReward);
    }
  });

  // Initialize smooth sliding segmented indicator
  const segBar = readerMain.querySelector('#single-subtab-bar, #stotra-subtab-bar');
  if (segBar) initSegmentedBar(segBar);

  if (!shloka.isMultiVerse) {
    bindShlokaPronSwitch(readerMain, container, shloka, state, actions);
    bindSingleWordEvents(readerMain, container, shloka, state, actions);
    bindPanelAudioAndDirectSpeak(readerMain, shloka, state, actions);

    readerMain.querySelector('#recite-shloka-btn')?.addEventListener('click', (e) => {
      const dock = e.currentTarget.closest('.recite-dock');
      if (dock && togglePauseSanskritAudio(dock) !== 'idle') return;
      speakSanskrit(shloka.verseLines.join(' '), state.settings.sound, {
        triggerEl: e.currentTarget,
        trackKey: `${shloka.id}:1`,
        syncContainer: readerMain.querySelector('#active-verse-display'),
        isMantra: true
      });
      actions.recordShlokaChant?.({
        shlokaId: shloka.id,
        verseKey: '1',
        title: shloka.title.split('—')[0].trim()
      });
    });
    readerMain.querySelector('#recite-slow-btn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (btn.classList.contains('is-speaking') || btn.classList.contains('is-paused')) {
        togglePauseSanskritAudio(btn.closest('.recite-dock'));
        return;
      }
      speakSanskrit(shloka.verseLines.join(' '), state.settings.sound, {
        slow: true,
        triggerEl: btn,
        trackKey: `${shloka.id}:1`,
        syncContainer: readerMain.querySelector('#active-verse-display'),
        isMantra: true
      });
      actions.recordShlokaChant?.({
        shlokaId: shloka.id,
        verseKey: '1',
        title: shloka.title.split('—')[0].trim()
      });
    });

    const modePanel = readerMain.querySelector('#shloka-mode-panel');
    const bindSingleModePanelContent = () => {
      if (!modePanel) return;
      modePanel.querySelectorAll('[data-word-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedWordIdx = Number(btn.dataset.wordIdx);
          const w = shloka.words[selectedWordIdx];
          speakSanskrit(w.surface, state.settings.sound);
          renderShlokaView(container, state, actions);
        });
      });
    };
    bindSingleModePanelContent();

    const singleOrder = ['verse', 'split', 'anvaya'];
    readerMain.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.mode;
        if (nextMode === viewMode) return;
        const dir = singleOrder.indexOf(nextMode) >= singleOrder.indexOf(viewMode) ? 1 : -1;
        viewMode = nextMode;
        saveShlokaPosition();
        playChime('tap', state.settings.sound);

        // Smoothly glide sliding tab pill without rebuilding the tab bar
        readerMain.querySelectorAll('[data-mode]').forEach(b => {
          const isAct = b.dataset.mode === viewMode;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        positionSubtabSlider(readerMain.querySelector('#single-subtab-bar'), true);

        const showIast = state.settings.showIast;
        const pronStyle = state.settings.pronStyle || 'easy';
        swapPanelSmoothly(
          modePanel,
          () => renderSingleShlokaModeBody(shloka, showIast, pronStyle),
          () => bindSingleModePanelContent(),
          dir
        );
      });
    });
  } else {
    const modePanel = readerMain.querySelector('#stotra-mode-panel');
    if (modePanel) {
      bindMultiVersePanelEvents(modePanel, container, shloka, state, actions);
      bindShlokaPronSwitch(modePanel, container, shloka, state, actions);
    }

    const stotraOrder = ['study', 'all', 'recite'];
    readerMain.querySelectorAll('[data-stotra-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.stotraMode;
        if (nextMode === stotraViewMode) return;
        if (stotraViewMode === 'all') captureCurrentAllListScroll(modePanel, shloka.id);
        const dir = stotraOrder.indexOf(nextMode) >= stotraOrder.indexOf(stotraViewMode) ? 1 : -1;
        cancelContinuousRecite();
        stopSanskritAudio();
        stotraViewMode = nextMode;
        saveShlokaPosition();
        playChime('tap', state.settings.sound);

        // Smoothly glide sliding tab pill without rebuilding the tab bar
        readerMain.querySelectorAll('[data-stotra-mode]').forEach(b => {
          const isAct = b.dataset.stotraMode === stotraViewMode;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        positionSubtabSlider(readerMain.querySelector('#stotra-subtab-bar'), true);

        const showIast = state.settings.showIast;
        const pronStyle = state.settings.pronStyle || 'easy';
        swapPanelSmoothly(
          modePanel,
          () => renderMultiVerseModeBody(shloka, showIast, pronStyle, state),
          () => {
            bindMultiVersePanelEvents(modePanel, container, shloka, state, actions);
            bindShlokaPronSwitch(modePanel, container, shloka, state, actions);
          },
          dir
        );
      });
    });
  }
}

function bindShlokaEvents(container, shloka, isMastered, state, actions) {
  const readerMain = container.querySelector('#shloka-reader-main');

  container.querySelector('.shelf-tab.active')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });

  container.querySelectorAll('[data-shloka-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      captureCurrentAllListScroll(readerMain, shloka.id);
      cancelContinuousRecite();
      stopSanskritAudio();
      selectedShlokaId = btn.dataset.shlokaId;
      selectedWordIdx = 0;
      stotraVerseNum = 1;
      playChime('tap', state.settings.sound);
      renderShlokaView(container, state, actions);
    });
  });

  if (readerMain) bindShlokaReaderEvents(readerMain, container, shloka, isMastered, state, actions);
}
