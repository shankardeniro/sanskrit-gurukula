// Śabdakośa — Sanskrit Words, Meanings & Real Usage Vertical
import { WORD_CATEGORIES, WORDS_LEXICON } from '../data/wordsData.js';
import { speakSanskrit, stopSanskritAudio, playChime } from '../audio.js';
import { ICONS } from '../icons.js';
import { formatPronunciation } from '../transliterate.js';
import { initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';

let activeCategory = 'all';
let searchQuery = '';

function getFilteredWords(pronStyle) {
  const q = searchQuery.trim().toLowerCase();
  return WORDS_LEXICON.filter(w => {
    if (activeCategory !== 'all' && w.category !== activeCategory) return false;
    if (!q) return true;
    const easyPron = formatPronunciation(w.dev, 'easy', w.iast).toLowerCase();
    const haystack = [
      w.dev,
      w.iast,
      easyPron,
      w.meaning,
      w.partOfSpeech,
      w.root,
      w.usage.dev,
      w.usage.iast,
      w.usage.translation,
      ...(w.related || [])
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}

function renderWordCardsHtml(words, showIast, pronStyle) {
  const p = (dev, iast = '') => formatPronunciation(dev, pronStyle, iast);

  if (!words.length) {
    return `
      <div class="words-empty card">
        <div class="we-title">No matching Sanskrit words found</div>
        <p class="we-sub">Try searching by English meaning (e.g., "peace", "sun", "truth"), pronunciation (e.g., "dharma", "namaste"), or clear the filter.</p>
        <button class="btn btn-ghost btn-sm" id="words-reset-filter">Show All Words</button>
      </div>
    `;
  }

  return `
    <div class="words-grid">
      ${words.map(w => {
        const wordPron = p(w.dev, w.iast);
        const usagePron = p(w.usage.dev, w.usage.iast);
        const catObj = WORD_CATEGORIES.find(c => c.id === w.category);
        return `
          <article class="card word-entry-card" data-word-id="${w.id}">
            <div class="wec-head">
              <div class="wec-term-group">
                ${showIast ? `<div class="wec-pron">${wordPron}</div>` : ''}
                <div class="wec-dev-row">
                  <span class="wec-dev devanagari-inline">${w.dev}</span>
                </div>
              </div>
              <button type="button" class="word-hear-btn recite-btn wec-hear-btn" data-speak-word="${w.dev}" title="Pronounce ${wordPron}" aria-label="Pronounce ${wordPron}">
                ${ICONS.volume}<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
              </button>
            </div>

            <div class="wec-meta">
              <span class="wec-meta-item">Dhātu <strong>${w.root}</strong></span>
              <span class="wec-meta-dot" aria-hidden="true">·</span>
              <span class="wec-meta-item">${w.partOfSpeech}</span>
              ${catObj ? `<span class="wec-meta-dot" aria-hidden="true">·</span><span class="wec-meta-item">${catObj.label}</span>` : ''}
            </div>

            <div class="wec-meaning">${w.meaning}</div>

            <div class="word-usage-box">
              <div class="wub-head">
                <span class="wub-label">Usage</span>
                <button type="button" class="word-ex-hear recite-btn wub-hear-btn" data-speak-usage="${w.usage.dev}" title="Hear example sentence" aria-label="Hear example sentence">
                  ${ICONS.volume}<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
                </button>
              </div>
              ${showIast ? `<div class="wub-pron">${usagePron}</div>` : ''}
              <div class="wub-dev devanagari-inline">${w.usage.dev}</div>
              <div class="wub-trans">“${w.usage.translation}”</div>
              ${w.usage.context ? `<div class="wub-note">${w.usage.context}</div>` : ''}
            </div>

            ${w.related && w.related.length ? `
              <div class="wec-related">
                <span class="wec-rel-label">Related</span>
                ${w.related.map(r => {
                  const rPron = p(r);
                  return `<button class="wec-rel-chip" data-speak-word="${r}" title="Tap to pronounce ${rPron}">
                    ${showIast ? `<span class="wrc-pron">${rPron}</span>` : ''}
                    <span class="devanagari-inline wrc-dev">${r}</span>
                  </button>`;
                }).join('')}
              </div>
            ` : ''}
          </article>
        `;
      }).join('')}
    </div>
  `;
}

export function renderWordsView(container, state, actions) {
  const showIast = state.settings.showIast;
  const pronStyle = state.settings.pronStyle || 'easy';
  const filtered = getFilteredWords(pronStyle);

  container.innerHTML = `
    <section class="view-header">
      <div>
        <div class="view-eyebrow"><span class="devanagari-inline">शब्दकोशः</span><span class="eyebrow-sep">/</span><span>Śabdakośa</span></div>
        <h1 class="view-title">Words, Meaning &amp; Usage</h1>
        <p class="view-sub">Explore essential everyday, philosophical, and classical Sanskrit words with roots, real sentences, and authentic Indian pronunciation.</p>
      </div>
      <div class="pron-style-switch segmented-tabs segmented-sm" id="words-pron-switch" role="tablist" aria-label="Pronunciation display style">
        <span class="subtab-slider" aria-hidden="true"></span>
        <button class="subtab-btn ${pronStyle === 'easy' ? 'active' : ''}" role="tab" aria-selected="${pronStyle === 'easy'}" data-pron-style="easy" title="Simple phonetic English spelling">Easy English</button>
        <button class="subtab-btn ${pronStyle === 'iast' ? 'active' : ''}" role="tab" aria-selected="${pronStyle === 'iast'}" data-pron-style="iast" title="Academic IAST diacritics">Scholarly IAST</button>
      </div>
    </section>

    <section class="words-toolbar" id="words-toolbar" aria-label="Filter Sanskrit words">
      <div class="words-search-row">
        <div class="words-search-wrap">
          <span class="ws-icon" aria-hidden="true">${ICONS.search}</span>
          <input
            type="search"
            id="words-search-input"
            class="words-search-input"
            placeholder="Search by meaning (peace, sun, go), pronunciation (dharma), or Devanagari…"
            value="${searchQuery.replace(/"/g, '&quot;')}"
            autocomplete="off"
          />
        </div>
        <span class="words-count-badge" id="words-count-badge">${filtered.length} / ${WORDS_LEXICON.length} words</span>
      </div>

      <div class="words-cat-bar segmented-tabs segmented-sm" id="words-cat-bar" role="tablist" aria-label="Word categories">
        <span class="subtab-slider" aria-hidden="true"></span>
        ${WORD_CATEGORIES.map(cat => {
          const count = cat.id === 'all'
            ? WORDS_LEXICON.length
            : WORDS_LEXICON.filter(w => w.category === cat.id).length;
          return `
            <button class="subtab-btn ${activeCategory === cat.id ? 'active' : ''}" role="tab" aria-selected="${activeCategory === cat.id}" data-word-cat="${cat.id}">
              ${cat.label} <span class="wcb-count">${count}</span>
            </button>
          `;
        }).join('')}
      </div>
    </section>

    <div class="mode-panel" id="words-results-mount">
      ${renderWordCardsHtml(filtered, showIast, pronStyle)}
    </div>
  `;

  bindWordsEvents(container, state, actions);
}

function bindCardAudioEvents(mount, container, state, actions) {
  mount.querySelectorAll('[data-speak-word]').forEach(btn => {
    btn.addEventListener('click', () => {
      speakSanskrit(btn.dataset.speakWord, state.settings.sound, { triggerEl: btn });
    });
  });

  mount.querySelectorAll('[data-speak-usage]').forEach(btn => {
    btn.addEventListener('click', () => {
      speakSanskrit(btn.dataset.speakUsage, state.settings.sound, { triggerEl: btn });
    });
  });

  mount.querySelector('#words-reset-filter')?.addEventListener('click', () => {
    activeCategory = 'all';
    searchQuery = '';
    playChime('tap', state.settings.sound);
    renderWordsView(container, state, actions);
  });
}

function bindWordsEvents(container, state, actions) {
  const showIast = state.settings.showIast;
  const mount = container.querySelector('#words-results-mount');
  const countBadge = container.querySelector('#words-count-badge');
  const pronSwitch = container.querySelector('#words-pron-switch');
  if (pronSwitch) initSegmentedBar(pronSwitch);
  const catBar = container.querySelector('#words-cat-bar');
  if (catBar) initSegmentedBar(catBar);

  const refreshResults = (animate = false, dir = 1) => {
    const pStyle = state.settings.pronStyle || 'easy';
    const filtered = getFilteredWords(pStyle);
    if (countBadge) countBadge.textContent = `${filtered.length} / ${WORDS_LEXICON.length} words`;
    if (mount) {
      if (animate) {
        swapPanelSmoothly(
          mount,
          () => renderWordCardsHtml(filtered, showIast, pStyle),
          () => bindCardAudioEvents(mount, container, state, actions),
          dir
        );
      } else {
        mount.innerHTML = renderWordCardsHtml(filtered, showIast, pStyle);
        bindCardAudioEvents(mount, container, state, actions);
      }
    }
  };

  if (mount) bindCardAudioEvents(mount, container, state, actions);

  container.querySelectorAll('[data-pron-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStyle = btn.dataset.pronStyle;
      const curStyle = state.settings.pronStyle || 'easy';
      if (nextStyle === curStyle) return;
      const dir = nextStyle === 'iast' ? 1 : -1;
      playChime('tap', state.settings.sound);
      actions.updateSetting('pronStyle', nextStyle, { skipRender: true });
      container.querySelectorAll('[data-pron-style]').forEach(b => {
        const isAct = b.dataset.pronStyle === nextStyle;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(pronSwitch, true);
      refreshResults(true, dir);
    });
  });

  container.querySelectorAll('[data-word-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextCat = btn.dataset.wordCat;
      if (nextCat === activeCategory) return;
      const prevIdx = WORD_CATEGORIES.findIndex(c => c.id === activeCategory);
      const nextIdx = WORD_CATEGORIES.findIndex(c => c.id === nextCat);
      const dir = nextIdx >= prevIdx ? 1 : -1;
      stopSanskritAudio();
      activeCategory = nextCat;
      playChime('tap', state.settings.sound);
      container.querySelectorAll('[data-word-cat]').forEach(b => {
        const isAct = b.dataset.wordCat === activeCategory;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(catBar, true);
      refreshResults(true, dir);
    });
  });

  container.querySelector('#words-search-input')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    refreshResults();
  });
}
