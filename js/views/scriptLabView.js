// Interactive Script Lab (Varṇamālā + Mātrā Synthesizer + Tracing Canvas)
import { VOWELS, SPECIAL_MARKS, CONSONANT_GROUPS, CONJUNCTS, combineSyllable } from '../data/scriptData.js';
import { speakSanskrit, playChime } from '../audio.js';
import { ICONS } from '../icons.js';
import { initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';

const SCRIPT_TABS = ['vowels', 'consonants', 'matra', 'conjuncts'];

let activeTab = 'vowels';
let traceChar = 'अ';
let synthConsonant = 'क';
let synthMatra = 'ा';

export function renderScriptLabView(container, state) {
  const showIast = state.settings.showIast;

  container.innerHTML = `
    <section class="view-header">
      <div>
        <div class="view-eyebrow"><span class="devanagari-inline">वर्णमाला</span><span class="eyebrow-sep">/</span><span>Varṇamālā</span></div>
        <h1 class="view-title">Interactive Devanagari Script Lab</h1>
        <p class="view-sub">Tap any character to hear it spoken and load it into the Tracing Pad. Explore how Sanskrit maps sounds scientifically from throat to lips.</p>
      </div>
    </section>

    <div class="script-lab-layout">
      <div class="script-lab-main">
        <div class="subtab-bar segmented-tabs" id="script-subtab-bar" role="tablist">
          <span class="subtab-slider" aria-hidden="true"></span>
          <button class="subtab-btn ${activeTab === 'vowels' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'vowels'}" data-tab="vowels">Vowels &amp; Marks</button>
          <button class="subtab-btn ${activeTab === 'consonants' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'consonants'}" data-tab="consonants">Consonant Grid</button>
          <button class="subtab-btn ${activeTab === 'matra' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'matra'}" data-tab="matra">Mātrā Synthesizer</button>
          <button class="subtab-btn ${activeTab === 'conjuncts' ? 'active' : ''}" role="tab" aria-selected="${activeTab === 'conjuncts'}" data-tab="conjuncts">Shloka Conjuncts</button>
        </div>

        <div class="card script-panel mode-panel" id="script-mode-panel">
          ${renderActiveTab(showIast)}
        </div>
      </div>

      <section class="trace-section card" aria-label="Interactive Tracing Pad">
        <div class="trace-canvas-col">
          <div class="trace-canvas-wrap">
            <div class="trace-guide-glyph" aria-hidden="true">${traceChar}</div>
            <canvas id="trace-canvas" width="280" height="280"></canvas>
          </div>
        </div>

        <div class="trace-info-col">
          <div class="trace-header">
            <div>
              <div class="step-label trace-eyebrow">${ICONS.pen} <span>Interactive Tracing Pad</span></div>
              <h3 class="trace-title">Practice Writing: <span class="devanagari-inline">${traceChar}</span></h3>
            </div>
            <button class="btn btn-ghost btn-sm" id="trace-speak-btn">${ICONS.volume} <span>Hear</span></button>
          </div>
          <p class="trace-tip">Draw with your mouse or trackpad over the faint guide glyph. Remember: Devanagari letters hang from the top bar (Śirorekhā)!</p>

          <div class="trace-controls">
            <div class="trace-quick-picks" aria-label="Quick character picks">
              ${['अ', 'आ', 'क', 'ग', 'द', 'ध', 'र', 'म', 'ॐ'].map(ch => `
                <button class="quick-glyph-btn ${traceChar === ch ? 'active' : ''}" data-pick-trace="${ch}">${ch}</button>
              `).join('')}
            </div>
            <div class="trace-action-row">
              <button class="btn btn-ghost btn-sm" id="trace-clear-btn">Clear Pad</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  bindScriptEvents(container, state);
  initTracingCanvas(container);
}

function renderActiveTab(showIast) {
  if (activeTab === 'vowels') {
    return `
      <h3 class="panel-heading">Vowels (स्वराः — Svara)</h3>
      <p class="panel-sub">Click any vowel to pronounce it and trace it. Notice Short vs Long pairs and their attachable Mātrā signs.</p>
      <div class="glyph-grid">
        ${VOWELS.map(v => `
          <button class="glyph-card ${traceChar === v.char ? 'active-glyph' : ''}" data-glyph="${v.char}" data-speak="${v.char}">
            <div class="glyph-top">
              <span class="glyph-char">${v.char}</span>
              ${v.matra ? `<span class="glyph-matra" title="Mātrā sign">क${v.matra}</span>` : `<span class="glyph-matra muted">inherent</span>`}
            </div>
            ${showIast ? `<div class="glyph-iast">${v.iast}</div>` : ''}
            <div class="glyph-sound">${v.sound}</div>
            <div class="glyph-meta">${v.place}</div>
            <div class="glyph-ex">${v.example.word} — ${v.example.meaning}</div>
          </button>
        `).join('')}
      </div>

      <h3 class="panel-heading" style="margin-top:24px;">Essential Marks (अनुस्वार, विसर्ग, विराम)</h3>
      <div class="marks-grid">
        ${SPECIAL_MARKS.map(m => `
          <div class="mark-card" data-glyph="${m.char}" data-speak="${m.char}">
            <div class="mark-char">${m.char}</div>
            <div>
              <div class="mark-name">${m.name} ${showIast ? `(${m.iast})` : ''}</div>
              <div class="mark-sound">${m.sound}</div>
              <p class="mark-desc">${m.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (activeTab === 'consonants') {
    return `
      <h3 class="panel-heading">The Scientific Consonant Grid (व्यञ्जनानि)</h3>
      <p class="panel-sub">Arranged anatomically from back of throat → palate → roof → teeth → lips. Every plain consonant includes a built-in short "a".</p>
      <div class="varga-list">
        ${CONSONANT_GROUPS.map(grp => `
          <div class="varga-row">
            <div class="varga-info">
              <div class="varga-title">${grp.title}</div>
              <div class="varga-sanskrit">${grp.sanskritName}</div>
              <div class="varga-tip">${grp.mouthTip}</div>
            </div>
            <div class="varga-cells">
              ${grp.letters.map(l => `
                <button class="varga-cell ${traceChar === l.char ? 'active-glyph' : ''}" data-glyph="${l.char}" data-speak="${l.char}" title="${l.sound}">
                  <span class="vc-char">${l.char}</span>
                  ${showIast ? `<span class="vc-iast">${l.iast}</span>` : ''}
                  <span class="vc-type">${l.type}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (activeTab === 'matra') {
    const sampleConsonants = ['क', 'ग', 'च', 'ज', 'त', 'द', 'ध', 'न', 'प', 'भ', 'म', 'य', 'र', 'व', 'श', 'स', 'ह'];
    const combined = combineSyllable(synthConsonant, synthMatra);
    const vowelObj = VOWELS.find(v => v.matra === synthMatra) || VOWELS[0];

    return `
      <h3 class="panel-heading">Live Mātrā Combiner (अक्षर-निर्माणम्)</h3>
      <p class="panel-sub">Pick any consonant + any vowel sign to see and hear how Devanagari builds syllables instantly!</p>

      <div class="synth-stage">
        <div class="synth-eq">
          <span class="synth-box">${synthConsonant}</span>
          <span class="synth-op">+</span>
          <span class="synth-box">${vowelObj.char} (${synthMatra || '∅'})</span>
          <span class="synth-op">=</span>
          <span class="synth-result">${combined}</span>
        </div>
        <div class="synth-actions">
          <button class="btn btn-primary btn-sm" id="synth-speak-btn">🔊 Pronounce "${combined}"</button>
          <button class="btn btn-ghost btn-sm" id="synth-trace-btn">✍️ Trace "${combined}"</button>
        </div>
      </div>

      <div class="synth-picker-label">1. Choose Consonant:</div>
      <div class="synth-chips">
        ${sampleConsonants.map(c => `
          <button class="chip-btn ${synthConsonant === c ? 'active' : ''}" data-synth-c="${c}">${c}</button>
        `).join('')}
      </div>

      <div class="synth-picker-label">2. Attach Vowel Sign (Mātrā):</div>
      <div class="synth-chips">
        ${VOWELS.map(v => `
          <button class="chip-btn ${synthMatra === v.matra ? 'active' : ''}" data-synth-m="${v.matra}">
            ${v.char} <small>${v.iast}</small>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (activeTab === 'conjuncts') {
    return `
      <h3 class="panel-heading">Top Shloka Conjunct Ligatures (संयुक्ताक्षराणि)</h3>
      <p class="panel-sub">These 12 consonant clusters appear constantly across the Gītā, Stotras, and Purāṇas.</p>
      <div class="conjunct-grid">
        ${CONJUNCTS.map(cj => `
          <button class="conjunct-card ${traceChar === cj.char ? 'active-glyph' : ''}" data-glyph="${cj.char}" data-speak="${cj.char}">
            <div class="cj-char">${cj.char}</div>
            <div class="cj-parts">${cj.parts} ${showIast ? `= <strong>${cj.iast}</strong>` : ''}</div>
            <div class="cj-ex">${cj.example}</div>
          </button>
        `).join('')}
      </div>
    `;
  }

  return '';
}

function bindScriptPanelEvents(panel, container, state) {
  if (!panel) return;
  panel.querySelectorAll('[data-glyph]').forEach(el => {
    el.addEventListener('click', () => {
      traceChar = el.dataset.glyph;
      speakSanskrit(el.dataset.speak || traceChar, state.settings.sound);
      renderScriptLabView(container, state);
    });
  });

  panel.querySelectorAll('[data-synth-c]').forEach(btn => {
    btn.addEventListener('click', () => {
      synthConsonant = btn.dataset.synthC;
      const combined = combineSyllable(synthConsonant, synthMatra);
      speakSanskrit(combined, state.settings.sound);
      panel.innerHTML = renderActiveTab(state.settings.showIast);
      bindScriptPanelEvents(panel, container, state);
    });
  });

  panel.querySelectorAll('[data-synth-m]').forEach(btn => {
    btn.addEventListener('click', () => {
      synthMatra = btn.dataset.synthM;
      const combined = combineSyllable(synthConsonant, synthMatra);
      speakSanskrit(combined, state.settings.sound);
      panel.innerHTML = renderActiveTab(state.settings.showIast);
      bindScriptPanelEvents(panel, container, state);
    });
  });

  panel.querySelector('#synth-speak-btn')?.addEventListener('click', () => {
    speakSanskrit(combineSyllable(synthConsonant, synthMatra), state.settings.sound);
  });

  panel.querySelector('#synth-trace-btn')?.addEventListener('click', () => {
    traceChar = combineSyllable(synthConsonant, synthMatra);
    renderScriptLabView(container, state);
  });
}

function bindScriptEvents(container, state) {
  const segBar = container.querySelector('#script-subtab-bar');
  const panel = container.querySelector('#script-mode-panel');
  if (segBar) initSegmentedBar(segBar);
  bindScriptPanelEvents(panel, container, state);

  container.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextTab = btn.dataset.tab;
      if (nextTab === activeTab) return;
      const dir = SCRIPT_TABS.indexOf(nextTab) >= SCRIPT_TABS.indexOf(activeTab) ? 1 : -1;
      activeTab = nextTab;
      playChime('tap', state.settings.sound);

      container.querySelectorAll('[data-tab]').forEach(b => {
        const isAct = b.dataset.tab === activeTab;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(segBar, true);

      const showIast = state.settings.showIast;
      swapPanelSmoothly(
        panel,
        () => renderActiveTab(showIast),
        () => bindScriptPanelEvents(panel, container, state),
        dir
      );
    });
  });

  container.querySelectorAll('[data-pick-trace]').forEach(btn => {
    btn.addEventListener('click', () => {
      traceChar = btn.dataset.pickTrace;
      speakSanskrit(traceChar, state.settings.sound);
      renderScriptLabView(container, state);
    });
  });

  container.querySelector('#trace-speak-btn')?.addEventListener('click', () => {
    speakSanskrit(traceChar, state.settings.sound);
  });
}

function initTracingCanvas(container) {
  const canvas = container.querySelector('#trace-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  ctx.strokeStyle = accentColor || '#1B5E7A';

  let drawing = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const start = (e) => {
    drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    e.preventDefault();
  };

  const move = (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    e.preventDefault();
  };

  const end = () => { drawing = false; };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  container.querySelector('#trace-clear-btn')?.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
}
