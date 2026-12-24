// Sanctuary Home View — Quick Links to All Stotras, Continue Reciting, Study Shlokas & Studio Tools
import { SHLOKAS } from '../data/shlokas.js';
import { CURRICULUM } from '../data/curriculum.js';
import { ICONS } from '../icons.js';
import { playChime } from '../audio.js';
import { openShlokaTarget, getShlokaRouteState } from './shlokaView.js';

let activeHomeFilter = 'all';

const SAHASRANAMA_IDS = new Set([
  'vishnu-sahasranamam',
  'shiva-sahasranamam',
  'lalita-sahasranamam'
]);

const HYMN_IDS = new Set([
  'aditya-hridayam',
  'narasimha-kavacham',
  'narayana-kavacham',
  'hanuman-chalisa',
  'sri-rudram'
]);

const DEITY_RELIEF_MAP = {
  'vishnu-sahasranamam': 'assets/deities/deity-vishnu.jpg',
  'shiva-sahasranamam': 'assets/deities/deity-shiva.jpg',
  'lalita-sahasranamam': 'assets/deities/deity-lalita.jpg',
  'bhagavad-gita': 'assets/deities/deity-krishna.jpg',
  'aditya-hridayam': 'assets/deities/deity-surya.jpg',
  'narasimha-kavacham': 'assets/deities/deity-narasimha.jpg',
  'narayana-kavacham': 'assets/deities/deity-narayana.jpg',
  'hanuman-chalisa': 'assets/deities/deity-hanuman.jpg',
  'sri-rudram': 'assets/deities/deity-rudra.jpg'
};

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return { sanskrit: 'सुप्रभातम्', label: 'Morning Sādhanā' };
  if (hour < 17) return { sanskrit: 'शुभमध्याह्नम्', label: 'Midday Study' };
  return { sanskrit: 'शुभसन्ध्या', label: 'Evening Sādhanā' };
}

function formatDurationShort(sec) {
  const total = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(total / 60);
  return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
}

function getShortTitle(s) {
  return (s.title || '').split('—')[0].trim();
}

function getShortArtist(s) {
  const raw = s.localMaster?.artist || '';
  if (!raw) return '';
  return raw.split('·')[0].trim();
}

function getCardSubtitle(s) {
  const vCount = s.verses?.length || 0;
  if (s.id === 'sri-rudram') return `${vCount} verses · 22 Anuvākas · ${getShortArtist(s)}`;
  if (s.id === 'bhagavad-gita') return `${vCount} verses · 18 Chapters`;
  if (s.id === 'lalita-sahasranamam') return `${vCount} verses · 1,000 Names`;
  if (s.localMaster) {
    const artist = getShortArtist(s);
    const dur = formatDurationShort(s.localMaster.durationSec);
    return `${vCount} verses · ${artist}${dur ? ` · ${dur}` : ''}`;
  }
  return `${vCount} verses`;
}

function filterStotras(stotras, filterKey) {
  if (filterKey === 'audio') return stotras.filter(s => Boolean(s.localMaster));
  if (filterKey === 'sahasranama') return stotras.filter(s => SAHASRANAMA_IDS.has(s.id));
  if (filterKey === 'hymns') return stotras.filter(s => HYMN_IDS.has(s.id));
  return stotras;
}

export function renderHomeView(container, state, actions) {
  const stotras = SHLOKAS.filter(s => s.isMultiVerse);
  const singleShlokas = SHLOKAS.filter(s => !s.isMultiVerse);
  const greeting = getGreeting();

  const savedRoute = getShlokaRouteState('shlokas');
  const activeStotra = stotras.find(s => s.id === savedRoute.shlokaId) || stotras[0];
  const resumeVerseNum = Math.max(1, Math.min(activeStotra.verses.length, Number(savedRoute.verseNum) || 1));
  const resumeVerse = activeStotra.verses[resumeVerseNum - 1] || activeStotra.verses[0];
  const resumeLabel = resumeVerse?.label || String(resumeVerseNum);
  const resumeLine = resumeVerse?.lines?.[0] || activeStotra.verseLines?.[0] || '';

  const totalLessons = CURRICULUM.reduce((sum, m) => sum + (m.lessons?.length || 0), 0);
  const completedLessons = Object.keys(state.completedLessons || {}).length;
  const masteredCount = Object.keys(state.masteredShlokas || {}).length;
  const todayChants = state.dailyChants?.count || 0;
  const streak = state.streak || 0;

  const filters = [
    { key: 'all', label: `All (${stotras.length})` },
    { key: 'audio', label: `Audio Ready (${stotras.filter(s => s.localMaster).length})` },
    { key: 'sahasranama', label: `Sahasranāmams (${stotras.filter(s => SAHASRANAMA_IDS.has(s.id)).length})` },
    { key: 'hymns', label: `Kavacams & Hymns (${stotras.filter(s => HYMN_IDS.has(s.id)).length})` }
  ];

  const renderCardsHtml = (filterKey) => {
    const list = filterStotras(stotras, filterKey);
    return list.map(s => {
      const done = Boolean(state.masteredShlokas?.[s.id]);
      const isCurrent = s.id === activeStotra.id;
      const targetVerse = isCurrent ? resumeVerseNum : 1;
      const shortTitle = getShortTitle(s);
      const metaSub = getCardSubtitle(s);
      const reliefUrl = DEITY_RELIEF_MAP[s.id] || '';
      return `
        <div class="home-stotra-card${isCurrent ? ' is-current' : ''}" role="button" tabindex="0" data-open-stotra="${s.id}" data-target-verse="${targetVerse}" aria-label="Open ${shortTitle}, ${metaSub}">
          ${reliefUrl ? `<div class="hsc-relief" aria-hidden="true" style="background-image:url('${reliefUrl}')"></div>` : ''}
          <div class="hsc-top">
            <span class="hsc-sanskrit devanagari-inline">${s.sanskritTitle || ''}</span>
            ${done ? `<div class="hsc-badges"><span class="hsc-done" title="Mastered">${ICONS.check}</span></div>` : ''}
          </div>
          <div class="hsc-body">
            <h3 class="hsc-title">${shortTitle}</h3>
            <p class="hsc-sub">${metaSub}</p>
          </div>
          <div class="hsc-foot">
            <span class="hsc-study-link">${isCurrent && targetVerse > 1 ? `Resume v${resumeLabel}` : 'Study'} ${ICONS.arrowRight}</span>
            <button type="button" class="home-recite-pill" data-recite-stotra="${s.id}" data-target-verse="${targetVerse}" aria-label="Hands-free recite ${shortTitle}">
              ${ICONS.play}
              <span>Recite</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
  };

  container.innerHTML = `
    <div class="home-shell">
      <section class="home-hero">
        <div class="home-greet-block">
          <div class="home-greet-skt devanagari-inline">${greeting.sanskrit}</div>
          <h1 class="home-heading">${greeting.label}</h1>
          <p class="home-lead">One-tap access to complete stotras, synchronized chants, and classical Sanskrit study.</p>
          <div class="home-telemetry-row" aria-label="Today's summary">
            <span class="home-stat-chip">${ICONS.volume}<span><strong>${todayChants}</strong> ${todayChants === 1 ? 'verse' : 'verses'} today</span></span>
            <span class="home-stat-chip">${ICONS.flame}<span><strong>${streak}d</strong> streak</span></span>
            <span class="home-stat-chip">${ICONS.check}<span><strong>${masteredCount}/${SHLOKAS.length}</strong> mastered</span></span>
          </div>
        </div>

        <div class="home-continue-card">
          ${DEITY_RELIEF_MAP[activeStotra.id] ? `<div class="hsc-relief hsc-relief-hero" aria-hidden="true" style="background-image:url('${DEITY_RELIEF_MAP[activeStotra.id]}')"></div>` : ''}
          <div class="hcc-eyebrow">
            <span>Continue Reciting</span>
            <span class="hcc-verse-tag">Verse ${resumeLabel} · ${resumeVerseNum}/${activeStotra.verses.length}</span>
          </div>
          <div class="hcc-titles">
            <div class="hcc-sanskrit devanagari-inline">${activeStotra.sanskritTitle || ''}</div>
            <h2 class="hcc-title">${getShortTitle(activeStotra)}</h2>
          </div>
          <div class="hcc-preview devanagari-inline">${resumeLine}</div>
          <div class="hcc-actions">
            <button type="button" class="btn btn-primary hcc-btn" data-continue-mode="study">
              ${ICONS.book}
              <span>Continue Study</span>
            </button>
            <button type="button" class="btn btn-soft hcc-btn" data-continue-mode="recite">
              ${ICONS.play}
              <span>Hands-Free Recite</span>
            </button>
          </div>
        </div>
      </section>

      <section class="home-section" aria-labelledby="home-stotras-heading">
        <div class="home-section-head">
          <div>
            <h2 class="home-section-title" id="home-stotras-heading">Stotras &amp; Scriptures</h2>
            <p class="home-section-sub">Open any stotra to study word-by-word or launch continuous hands-free recitation.</p>
          </div>
          <div class="home-filter-bar" role="tablist" aria-label="Filter stotras">
            ${filters.map(f => `
              <button type="button" class="home-filter-pill${activeHomeFilter === f.key ? ' active' : ''}" role="tab" aria-selected="${activeHomeFilter === f.key}" data-home-filter="${f.key}">${f.label}</button>
            `).join('')}
          </div>
        </div>
        <div class="home-stotra-grid" id="home-stotra-grid">
          ${renderCardsHtml(activeHomeFilter)}
        </div>
      </section>

      <section class="home-section" aria-labelledby="home-shlokas-heading">
        <div class="home-section-head">
          <div>
            <h2 class="home-section-title" id="home-shlokas-heading">Study Shlokas · ${singleShlokas.length} Classics</h2>
            <p class="home-section-sub">Foundational single-verse gems with Sandhi splits, Anvaya, and word breakdowns.</p>
          </div>
          <button type="button" class="home-text-link" data-home-nav="verses">Open All ${ICONS.arrowRight}</button>
        </div>
        <div class="home-shloka-chips">
          ${singleShlokas.map(s => {
            const done = Boolean(state.masteredShlokas?.[s.id]);
            const snippet = (s.verseLines?.[0] || '').trim();
            return `
              <button type="button" class="home-shloka-chip${done ? ' is-done' : ''}" data-open-single="${s.id}">
                <span class="hsc-chip-title">${getShortTitle(s)}</span>
                <span class="hsc-chip-skt devanagari-inline">${snippet}</span>
                ${done ? `<span class="hsc-chip-check">${ICONS.check}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <section class="home-section" aria-labelledby="home-tools-heading">
        <div class="home-section-head">
          <h2 class="home-section-title" id="home-tools-heading">Learning Studio</h2>
        </div>
        <div class="home-tools-grid">
          <button type="button" class="home-tool-card" data-home-nav="journey">
            <span class="htc-ico">${ICONS.trail}</span>
            <span class="htc-meta">
              <strong>Gurukula Trail</strong>
              <span>${completedLessons}/${totalLessons} lessons</span>
            </span>
          </button>
          <button type="button" class="home-tool-card" data-home-nav="script">
            <span class="htc-ico">${ICONS.script}</span>
            <span class="htc-meta">
              <strong>Script Lab</strong>
              <span>Vowels &amp; tracing</span>
            </span>
          </button>
          <button type="button" class="home-tool-card" data-home-nav="words">
            <span class="htc-ico">${ICONS.words}</span>
            <span class="htc-meta">
              <strong>Words &amp; Usage</strong>
              <span>Śabdakośa</span>
            </span>
          </button>
          <button type="button" class="home-tool-card" data-home-nav="review">
            <span class="htc-ico">${ICONS.cards}</span>
            <span class="htc-meta">
              <strong>Abhyāsa Recall</strong>
              <span>Spaced flashcards</span>
            </span>
          </button>
        </div>
      </section>
    </div>
  `;

  const bindCardEvents = () => {
    container.querySelectorAll('[data-open-stotra]').forEach(card => {
      const go = () => {
        const id = card.dataset.openStotra;
        const vNum = Number(card.dataset.targetVerse) || 1;
        playChime('tap', state.settings.sound);
        openShlokaTarget(id, vNum, 'study');
        actions.navigate('shlokas');
      };
      card.addEventListener('click', go);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          go();
        }
      });
    });

    container.querySelectorAll('[data-recite-stotra]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.reciteStotra;
        const vNum = Number(btn.dataset.targetVerse) || 1;
        playChime('tap', state.settings.sound);
        openShlokaTarget(id, vNum, 'recite');
        actions.navigate('shlokas');
      });
    });
  };

  bindCardEvents();

  container.querySelectorAll('[data-continue-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.continueMode || 'study';
      playChime('tap', state.settings.sound);
      openShlokaTarget(activeStotra.id, resumeVerseNum, mode);
      actions.navigate('shlokas');
    });
  });

  container.querySelectorAll('[data-home-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.homeFilter || 'all';
      if (next === activeHomeFilter) return;
      activeHomeFilter = next;
      playChime('tap', state.settings.sound);
      container.querySelectorAll('[data-home-filter]').forEach(p => {
        const isAct = p.dataset.homeFilter === activeHomeFilter;
        p.classList.toggle('active', isAct);
        p.setAttribute('aria-selected', String(isAct));
      });
      const grid = container.querySelector('#home-stotra-grid');
      if (grid) {
        grid.innerHTML = renderCardsHtml(activeHomeFilter);
        bindCardEvents();
      }
    });
  });

  container.querySelectorAll('[data-open-single]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openSingle;
      playChime('tap', state.settings.sound);
      openShlokaTarget(id, 1, 'study');
      actions.navigate('verses');
    });
  });

  container.querySelectorAll('[data-home-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.homeNav;
      if (!target) return;
      playChime('tap', state.settings.sound);
      actions.navigate(target);
    });
  });
}
