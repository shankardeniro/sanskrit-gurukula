// Dedicated Studio Preferences View — Tabbed Categories for Zero-Scroll Navigation
import { VOICE_OPTIONS, CHANT_STYLE_OPTIONS, speakSanskrit } from '../audio.js';
import { MOTION_PRESETS, initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';
import { BACKDROP_CATEGORIES, BACKDROP_OPTIONS, getBackdropOption, applyBackdropPreference } from '../ui/backdrops.js';
import { escapeHtml } from '../ui/profiles.js';

const PREFS_TABS = [
  { id: 'appearance', label: 'Appearance' },
  { id: 'backdrop', label: 'Backdrop' },
  { id: 'audio', label: 'Audio' },
  { id: 'reading', label: 'Reading' }
];

let activePrefsTab = 'appearance';
let activeBackdropCat = 'chola';

export function getActivePrefsTab() {
  return activePrefsTab;
}

export function setActivePrefsTab(tabId) {
  if (PREFS_TABS.some(t => t.id === tabId)) {
    activePrefsTab = tabId;
  }
}

function renderBackdropGridHtml(activeId) {
  const list = activeBackdropCat === 'all'
    ? BACKDROP_OPTIONS
    : BACKDROP_OPTIONS.filter(o => o.collection === activeBackdropCat || o.collection === 'minimal');
  return list.map(opt => {
    const isAct = opt.id === activeId;
    return `
      <button type="button" class="bg-thumb-card ${isAct ? 'active' : ''}" data-backdrop-id="${opt.id}" aria-pressed="${isAct}">
        <div class="bg-thumb-media">
          ${opt.file
            ? `<img src="assets/bg/mobile/${opt.file}${opt.v ? `?v=${opt.v}` : ''}" alt="${opt.label}" loading="lazy" />`
            : `<div class="bg-thumb-wash"></div>`}
        </div>
        <div class="bg-thumb-foot">
          <span>${opt.label}</span>
          ${isAct ? '<span class="bg-thumb-dot" aria-hidden="true"></span>' : ''}
        </div>
      </button>
    `;
  }).join('');
}

function renderAppearanceTabHtml(state) {
  return `
    <div class="prefs-two-col">
      <div class="prefs-col">
        <section class="card profile-panel" aria-label="Color Theme and Night Mode">
          <h2 class="panel-heading">Color Theme &amp; Night Mode</h2>
          <div class="settings-list">
            <div class="setting-row setting-col">
              <div>
                <div class="sr-title">Color Theme</div>
                <div class="sr-desc">Switch the palette of Sanskrit Gurukula anytime.</div>
              </div>
              <div class="theme-swatch-grid" id="theme-swatch-grid" role="group" aria-label="Quick theme swatches">
                ${[
                  { id: 'tamrapatra', name: 'Tāmrapatra', bg: '#1E140D', accent: '#D6A85C', ink: '#DFCBA9' },
                  { id: 'akasa', name: 'Ākāśa Day', bg: '#F3EEE6', accent: '#C9522B', ink: '#1A1612' },
                  { id: 'akasa-dark', name: 'Night Sādhanā', bg: '#110F0D', accent: '#E27752', ink: '#F4EFE7' },
                  { id: 'kashi', name: 'Kāśī Sandstone', bg: '#F6EDE2', accent: '#1B5E7A', ink: '#261C15' },
                  { id: 'parchment', name: 'Tālapatra', bg: '#FAF6EE', accent: '#C84B31', ink: '#1F2430' },
                  { id: 'ashrama', name: 'Vana Āśrama', bg: '#F3F7F2', accent: '#1E5F46', ink: '#1A2B22' },
                  { id: 'sharada', name: 'Śārada', bg: '#F8F8F8', accent: '#D94E28', ink: '#141417' }
                ].map(t => {
                  const isAct = t.id === 'akasa-dark'
                    ? Boolean(state.settings.darkMode)
                    : (!state.settings.darkMode && (state.settings.theme || 'akasa') === t.id);
                  return `
                    <button type="button" class="theme-swatch-btn ${isAct ? 'active' : ''}" data-theme-swatch="${t.id}" aria-pressed="${isAct}">
                      <span class="tsw-preview" style="background:${t.bg}">
                        <span class="tsw-dots">
                          <span class="tsw-dot" style="background:${t.accent}"></span>
                          <span class="tsw-dot" style="background:${t.ink}"></span>
                        </span>
                        <span class="tsw-om" style="color:${t.ink}">ॐ</span>
                      </span>
                      <span class="tsw-name">${t.name}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <select class="voice-select" id="set-theme">
                <option value="akasa" ${(state.settings.theme || 'akasa') === 'akasa' && !state.settings.darkMode ? 'selected' : ''}>Ākāśa &amp; Yantra (Luminous Minimal — Default)</option>
                <option value="tamrapatra" ${state.settings.theme === 'tamrapatra' && !state.settings.darkMode ? 'selected' : ''}>Tāmrapatra Manuscript (Antique Bronze &amp; Gold)</option>
                <option value="kashi" ${state.settings.theme === 'kashi' && !state.settings.darkMode ? 'selected' : ''}>Kāśī Sandstone (Royal Peacock &amp; Terracotta)</option>
                <option value="parchment" ${state.settings.theme === 'parchment' && !state.settings.darkMode ? 'selected' : ''}>Tālapatra Parchment (Warm Manuscript)</option>
                <option value="ashrama" ${state.settings.theme === 'ashrama' && !state.settings.darkMode ? 'selected' : ''}>Vana Āśrama (Forest Sage &amp; Sandalwood)</option>
                <option value="sharada" ${state.settings.theme === 'sharada' && !state.settings.darkMode ? 'selected' : ''}>Śārada Minimal (Clean Editorial)</option>
                <option value="akasa-dark" ${state.settings.darkMode ? 'selected' : ''}>Ākāśa Night Sādhanā (Obsidian &amp; Gold)</option>
              </select>
            </div>

            <label class="setting-row">
              <div>
                <div class="sr-title">Night Study Mode (Ākāśa Night Sādhanā)</div>
                <div class="sr-desc">Quick toggle for low-light evening shloka reading.</div>
              </div>
              <input type="checkbox" id="set-dark" ${state.settings.darkMode ? 'checked' : ''} />
            </label>
          </div>
        </section>
      </div>

      <div class="prefs-col">
        <section class="card profile-panel" aria-label="Layout, Typography and Motion">
          <h2 class="panel-heading">Layout, Typography &amp; Motion</h2>
          <div class="settings-list">
            <div class="setting-row setting-col">
              <div>
                <div class="sr-title">Information Architecture (Layout)</div>
                <div class="sr-desc">Choose how lessons, navigation, and references are organized.</div>
              </div>
              <select class="voice-select" id="set-layout">
                <option value="trail" ${(state.settings.layout || 'trail') === 'trail' ? 'selected' : ''}>1. Gurukula Trail (Sidebar + Winding Path + Quest Rail)</option>
                <option value="grantha" ${state.settings.layout === 'grantha' ? 'selected' : ''}>2. Grantha Split-Desk (Reading Folio + Live Reference Drawer)</option>
                <option value="sutra" ${state.settings.layout === 'sutra' ? 'selected' : ''}>3. Sūtra Focus Studio (Today’s Sādhanā + Floating Bottom Dock)</option>
                <option value="mandala" ${state.settings.layout === 'mandala' ? 'selected' : ''}>4. Maṇḍala Bento Hub (4×2 All-Modules Command Matrix)</option>
              </select>
            </div>

            <div class="setting-row setting-col">
              <div>
                <div class="sr-title">Typography System</div>
                <div class="sr-desc">Mix &amp; match heading style, Devanāgarī script face, and IAST display.</div>
              </div>
              <select class="voice-select" id="set-typography">
                <option value="humanist" ${(state.settings.typography || 'humanist') === 'humanist' ? 'selected' : ''}>Humanist Sans (Plus Jakarta + Noto Sans Devanagari)</option>
                <option value="editorial" ${state.settings.typography === 'editorial' ? 'selected' : ''}>Book Serif · Grantha (Newsreader + Tiro Devanagari Sanskrit)</option>
                <option value="contrast" ${state.settings.typography === 'contrast' ? 'selected' : ''}>High-Contrast Editorial + Monospace IAST (Playfair + JetBrains Mono)</option>
                <option value="swiss" ${state.settings.typography === 'swiss' ? 'selected' : ''}>Swiss Structured (Inter + Tabular Metrics + Mono IAST)</option>
              </select>
            </div>

            <div class="setting-row setting-col">
              <div class="sr-top-line">
                <div>
                  <div class="sr-title">Motion &amp; Tab Animation</div>
                  <div class="sr-desc">Choose how segmented tabs and verse panels animate across the app.</div>
                </div>
                <a class="btn btn-ghost btn-sm" href="design-system.html#motion-playground" target="_blank" rel="noopener">Open Motion Playground →</a>
              </div>
              <select class="voice-select" id="set-motion">
                ${MOTION_PRESETS.map(m => {
                  const isSel = !state.settings.motionCustom && (state.settings.motion || 'slide') === m.id;
                  return `<option value="${m.id}" ${isSel ? 'selected' : ''}>${m.label} — ${m.tagline}</option>`;
                }).join('')}
                ${state.settings.motionCustom ? `<option value="__custom" selected>Custom (Design System Playground)</option>` : ''}
              </select>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderBackdropTabHtml(state) {
  const activeBackdrop = getBackdropOption(state.settings.backdrop || 'chola-darasuram').id;
  const blurEnabled = state.settings.backdropBlurEnabled !== false;
  const blurPx = Number.isFinite(Number(state.settings.backdropBlurPx))
    ? Math.max(0, Math.min(24, Math.round(Number(state.settings.backdropBlurPx))))
    : 7;

  return `
    <section class="card profile-panel backdrop-studio" aria-label="Sanctuary Backdrop and Depth Blur">
      <div class="bs-head">
        <div>
          <h2 class="panel-heading">Sanctuary Backdrop &amp; Depth</h2>
          <p class="bs-sub">Choose Chola, Marble, Hampi, Diya, or Manuscript art and tune background lens blur.</p>
        </div>
      </div>

      <div class="bg-cat-bar segmented-tabs segmented-sm" id="bg-cat-bar" role="tablist" aria-label="Backdrop collection">
        <span class="subtab-slider" aria-hidden="true"></span>
        ${BACKDROP_CATEGORIES.map(c => `
          <button type="button" class="subtab-btn ${activeBackdropCat === c.id ? 'active' : ''}" role="tab" aria-selected="${activeBackdropCat === c.id}" data-bg-cat="${c.id}">${c.label}</button>
        `).join('')}
      </div>

      <div class="mode-panel bg-thumb-grid" id="bg-thumb-grid">
        ${renderBackdropGridHtml(activeBackdrop)}
      </div>

      <div class="bg-blur-controls">
        <label class="setting-row">
          <div>
            <div class="sr-title">Background Lens Blur</div>
            <div class="sr-desc">Soften stone details so foreground cards and verses lead cleanly.</div>
          </div>
          <input type="checkbox" id="set-bg-blur-enabled" ${blurEnabled ? 'checked' : ''} />
        </label>

        <div class="bg-blur-slider-row ${blurEnabled ? '' : 'is-disabled'}" id="bg-blur-slider-row">
          <div class="bg-blur-slider-head">
            <label class="sr-title" for="set-bg-blur-px">Blur Depth</label>
            <span class="bg-blur-readout" id="bg-blur-readout">${blurEnabled ? `${blurPx}px` : 'Off'}</span>
          </div>
          <input type="range" class="bg-blur-slider" id="set-bg-blur-px" min="0" max="24" step="1" value="${blurPx}" ${blurEnabled ? '' : 'disabled'} />
          <div class="bg-blur-scale">
            <span>0px Crisp</span>
            <span>7px Balanced</span>
            <span>24px Dreamy</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAudioTabHtml(state) {
  return `
    <section class="card profile-panel" aria-label="Audio and Recitation Preferences">
      <h2 class="panel-heading">Audio &amp; Recitation</h2>
      <div class="settings-list">
        <label class="setting-row">
          <div>
            <div class="sr-title">Audio Chimes &amp; Authentic Sanskrit Voice</div>
            <div class="sr-desc">Play temple-bell feedback and Neural Indian Sanskrit recitation.</div>
          </div>
          <input type="checkbox" id="set-sound" ${state.settings.sound ? 'checked' : ''} />
        </label>

        <div class="setting-row setting-col">
          <div class="sr-top-line">
            <div>
              <div class="sr-title">Recitation Voice (Indian Scholar Neural TTS)</div>
              <div class="sr-desc">Preserves pure Sanskrit endings with zero schwa-deletion.</div>
            </div>
            <button class="btn btn-ghost btn-sm" id="test-voice-btn" type="button">🔊 Preview</button>
          </div>
          <select class="voice-select" id="set-voice">
            ${VOICE_OPTIONS.map(v => `
              <option value="${v.id}" ${state.settings.voice === v.id ? 'selected' : ''}>${v.label}</option>
            `).join('')}
          </select>
        </div>

        <div class="setting-row setting-col">
          <div class="sr-top-line">
            <div>
              <div class="sr-title">Recitation Style (True Sanskrit Chanting)</div>
              <div class="sr-desc">Transforms vocal pitch contour and vowel cadence into authentic Sanskrit chanting — zero echo or background music.</div>
            </div>
            <button class="btn btn-ghost btn-sm" id="test-chant-btn" type="button">ॐ Preview Chant</button>
          </div>
          <select class="voice-select" id="set-chant-style">
            ${CHANT_STYLE_OPTIONS.map(opt => `
              <option value="${opt.id}" ${(state.settings.chantStyle || 'anushtubh') === opt.id ? 'selected' : ''}>${opt.label}</option>
            `).join('')}
          </select>
        </div>

        <label class="setting-row">
          <div>
            <div class="sr-title">Optional Tanpura Śruti Drone</div>
            <div class="sr-desc">Add a whisper-soft harmonic Sa–Pa drone tuned to the chanted tonic (off by default for pure voice).</div>
          </div>
          <input type="checkbox" id="set-tanpura" ${state.settings.tanpura ? 'checked' : ''} />
        </label>

        <label class="setting-row">
          <div>
            <div class="sr-title">🐢 Extra-Slow Learner Pronunciation</div>
            <div class="sr-desc">Speak slowly and clearly syllable-by-syllable.</div>
          </div>
          <input type="checkbox" id="set-slow" ${state.settings.slowAudio ? 'checked' : ''} />
        </label>
      </div>
    </section>
  `;
}

function renderReadingTabHtml(state, activeProfile) {
  return `
    <div class="prefs-two-col">
      <div class="prefs-col">
        <section class="card profile-panel" aria-label="Reading, Accessibility and Study Options">
          <h2 class="panel-heading">Reading, Accessibility &amp; Study</h2>
          <div class="settings-list">
            <label class="setting-row">
              <div>
                <div class="sr-title">Show Transliteration Hints</div>
                <div class="sr-desc">Turn off as you get confident reading pure Devanagari!</div>
              </div>
              <input type="checkbox" id="set-iast" ${state.settings.showIast ? 'checked' : ''} />
            </label>

            <div class="setting-row setting-col">
              <div>
                <div class="sr-title">Transliteration Style</div>
                <div class="sr-desc">Choose plain phonetic English (Easy English) or academic diacritics (Scholarly IAST) across Shlokas, Words, and Drawer.</div>
              </div>
              <div class="pron-style-switch segmented-tabs segmented-sm" id="pref-pron-switch" role="tablist" aria-label="Transliteration display style">
                <span class="subtab-slider" aria-hidden="true"></span>
                <button type="button" class="subtab-btn ${(state.settings.pronStyle || 'easy') === 'easy' ? 'active' : ''}" role="tab" aria-selected="${(state.settings.pronStyle || 'easy') === 'easy'}" data-pron-style="easy">Easy English</button>
                <button type="button" class="subtab-btn ${(state.settings.pronStyle || 'easy') === 'iast' ? 'active' : ''}" role="tab" aria-selected="${(state.settings.pronStyle || 'easy') === 'iast'}" data-pron-style="iast">Scholarly IAST</button>
              </div>
            </div>

            <label class="setting-row">
              <div>
                <div class="sr-title">Zen Study Mode (Unlimited Hearts)</div>
                <div class="sr-desc">Learn peacefully without losing hearts on mistakes.</div>
              </div>
              <input type="checkbox" id="set-zen" ${state.settings.zenMode ? 'checked' : ''} />
            </label>

            <label class="setting-row">
              <div>
                <div class="sr-title">Free Explore (Unlock All 8 Modules)</div>
                <div class="sr-desc">Jump straight into Sandhi, Cases, or Purāṇa Shlokas anytime.</div>
              </div>
              <input type="checkbox" id="set-unlock" ${state.settings.unlockAll ? 'checked' : ''} />
            </label>
          </div>
        </section>
      </div>

      <div class="prefs-col">
        <section class="card profile-panel" aria-label="Data and Design Catalog">
          <h2 class="panel-heading">Data &amp; Design Catalog</h2>
          <div class="danger-zone">
            <a class="btn btn-ghost btn-sm" href="design-system.html" target="_blank" rel="noopener">Design System Catalog →</a>
            <button class="btn btn-ghost btn-sm" id="export-progress-btn">Export ${escapeHtml(activeProfile.name)} JSON</button>
            <button class="btn btn-err-soft btn-sm" id="reset-progress-btn">Reset ${escapeHtml(activeProfile.name)}'s Progress</button>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderActivePrefsTabHtml(state, activeProfile) {
  if (activePrefsTab === 'backdrop') return renderBackdropTabHtml(state);
  if (activePrefsTab === 'audio') return renderAudioTabHtml(state);
  if (activePrefsTab === 'reading') return renderReadingTabHtml(state, activeProfile);
  return renderAppearanceTabHtml(state);
}

function bindActivePrefsTab(panel, state, actions, activeProfile) {
  // Appearance tab
  const applySelectedTheme = (val) => {
    if (val === 'indigo' || val === 'akasa-dark') {
      state.settings.lastDarkTheme = 'akasa-dark';
      actions.updateSetting('darkMode', true);
    } else if (val === 'tamrapatra') {
      state.settings.darkMode = false;
      state.settings.lastDarkTheme = 'tamrapatra';
      actions.updateSetting('theme', 'tamrapatra');
    } else {
      state.settings.darkMode = false;
      actions.updateSetting('theme', val);
    }
  };
  panel.querySelector('#set-theme')?.addEventListener('change', e => applySelectedTheme(e.target.value));
  panel.querySelectorAll('[data-theme-swatch]').forEach(btn => {
    btn.addEventListener('click', () => applySelectedTheme(btn.dataset.themeSwatch));
  });
  panel.querySelector('#set-dark')?.addEventListener('change', e => actions.updateSetting('darkMode', e.target.checked));
  panel.querySelector('#set-layout')?.addEventListener('change', e => {
    const val = e.target.value;
    const pairedType = {
      trail: 'humanist',
      grantha: 'editorial',
      sutra: 'contrast',
      mandala: 'swiss'
    }[val];
    if (pairedType) state.settings.typography = pairedType;
    actions.updateSetting('layout', val);
  });
  panel.querySelector('#set-typography')?.addEventListener('change', e => {
    actions.updateSetting('typography', e.target.value);
  });
  panel.querySelector('#set-motion')?.addEventListener('change', e => {
    if (e.target.value !== '__custom') {
      actions.updateSetting('motion', e.target.value);
    }
  });

  // Backdrop tab
  const bgCatBar = panel.querySelector('#bg-cat-bar');
  const bgGrid = panel.querySelector('#bg-thumb-grid');
  if (bgCatBar) initSegmentedBar(bgCatBar);

  const bindBackdropThumbClicks = () => {
    if (!bgGrid) return;
    bgGrid.querySelectorAll('[data-backdrop-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.backdropId;
        state.settings.backdrop = nextId;
        applyBackdropPreference({
          backdrop: nextId,
          backdropBlurEnabled: state.settings.backdropBlurEnabled !== false,
          backdropBlurPx: state.settings.backdropBlurPx ?? 7
        });
        actions.updateSetting('backdrop', nextId, { skipRender: true });
        bgGrid.querySelectorAll('[data-backdrop-id]').forEach(b => {
          const isAct = b.dataset.backdropId === nextId;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
          const foot = b.querySelector('.bg-thumb-foot');
          const oldDot = foot?.querySelector('.bg-thumb-dot');
          if (isAct && foot && !oldDot) {
            foot.insertAdjacentHTML('beforeend', '<span class="bg-thumb-dot" aria-hidden="true"></span>');
          } else if (!isAct && oldDot) {
            oldDot.remove();
          }
        });
      });
    });
  };
  bindBackdropThumbClicks();

  const catBtns = Array.from(panel.querySelectorAll('[data-bg-cat]'));
  catBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const nextCat = btn.dataset.bgCat;
      if (nextCat === activeBackdropCat) return;
      const prevIdx = catBtns.findIndex(b => b.dataset.bgCat === activeBackdropCat);
      const dir = idx >= prevIdx ? 1 : -1;
      activeBackdropCat = nextCat;
      catBtns.forEach(b => {
        const isAct = b.dataset.bgCat === activeBackdropCat;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(bgCatBar, true);
      if (bgGrid) {
        swapPanelSmoothly(
          bgGrid,
          () => renderBackdropGridHtml(state.settings.backdrop || 'chola-darasuram'),
          bindBackdropThumbClicks,
          dir
        );
      }
    });
  });

  const blurCheck = panel.querySelector('#set-bg-blur-enabled');
  const blurSlider = panel.querySelector('#set-bg-blur-px');
  const blurRow = panel.querySelector('#bg-blur-slider-row');
  const blurReadout = panel.querySelector('#bg-blur-readout');

  const syncBlurLive = (enabled, px, persist = false) => {
    if (blurRow) blurRow.classList.toggle('is-disabled', !enabled);
    if (blurSlider) blurSlider.disabled = !enabled;
    if (blurReadout) blurReadout.textContent = enabled ? `${px}px` : 'Off';
    applyBackdropPreference({
      backdrop: state.settings.backdrop || 'chola-darasuram',
      backdropBlurEnabled: enabled,
      backdropBlurPx: px
    });
    if (persist) {
      state.settings.backdropBlurEnabled = enabled;
      state.settings.backdropBlurPx = px;
      actions.updateSetting('backdropBlurPx', px, { skipRender: true });
    }
  };

  blurCheck?.addEventListener('change', (e) => {
    const enabled = e.target.checked;
    const px = Number(blurSlider?.value ?? state.settings.backdropBlurPx ?? 7);
    state.settings.backdropBlurEnabled = enabled;
    syncBlurLive(enabled, px, false);
    actions.updateSetting('backdropBlurEnabled', enabled, { skipRender: true });
  });
  blurSlider?.addEventListener('input', (e) => {
    const px = Number(e.target.value);
    syncBlurLive(blurCheck ? blurCheck.checked : true, px, false);
  });
  blurSlider?.addEventListener('change', (e) => {
    const px = Number(e.target.value);
    syncBlurLive(blurCheck ? blurCheck.checked : true, px, true);
  });

  // Audio tab
  panel.querySelector('#set-sound')?.addEventListener('change', e => actions.updateSetting('sound', e.target.checked));
  panel.querySelector('#set-voice')?.addEventListener('change', e => actions.updateSetting('voice', e.target.value));
  panel.querySelector('#set-chant-style')?.addEventListener('change', e => actions.updateSetting('chantStyle', e.target.value));
  panel.querySelector('#set-tanpura')?.addEventListener('change', e => actions.updateSetting('tanpura', e.target.checked));
  panel.querySelector('#set-slow')?.addEventListener('change', e => actions.updateSetting('slowAudio', e.target.checked));
  panel.querySelector('#test-chant-btn')?.addEventListener('click', (e) => {
    const selectedVoice = panel.querySelector('#set-voice')?.value || state.settings.voice;
    const selectedStyle = panel.querySelector('#set-chant-style')?.value || state.settings.chantStyle || 'anushtubh';
    speakSanskrit('गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः । गुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ।', true, {
      voice: selectedVoice,
      slow: state.settings.slowAudio,
      chantStyle: selectedStyle,
      isMantra: true,
      triggerEl: e.currentTarget
    });
  });
  panel.querySelector('#test-voice-btn')?.addEventListener('click', (e) => {
    const selectedVoice = panel.querySelector('#set-voice')?.value || state.settings.voice;
    speakSanskrit('संस्कृतम्। गुरुर्ब्रह्मा गुरुर्विष्णुः।', true, {
      voice: selectedVoice,
      slow: state.settings.slowAudio,
      triggerEl: e.currentTarget
    });
  });

  // Reading & Data tab
  panel.querySelector('#set-iast')?.addEventListener('change', e => actions.updateSetting('showIast', e.target.checked));
  const pronBar = panel.querySelector('#pref-pron-switch');
  if (pronBar) {
    initSegmentedBar(pronBar);
    pronBar.querySelectorAll('[data-pron-style]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextStyle = btn.dataset.pronStyle;
        const curStyle = state.settings.pronStyle || 'easy';
        if (nextStyle === curStyle) return;
        actions.updateSetting('pronStyle', nextStyle, { skipRender: true });
        pronBar.querySelectorAll('[data-pron-style]').forEach(b => {
          const isAct = b.dataset.pronStyle === nextStyle;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', String(isAct));
        });
        positionSubtabSlider(pronBar, true);
      });
    });
  }
  panel.querySelector('#set-zen')?.addEventListener('change', e => actions.updateSetting('zenMode', e.target.checked));
  panel.querySelector('#set-unlock')?.addEventListener('change', e => actions.updateSetting('unlockAll', e.target.checked));

  panel.querySelector('#export-progress-btn')?.addEventListener('click', () => {
    const slug = activeProfile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'learner';
    const blob = new Blob([JSON.stringify({ profile: activeProfile, state }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sanskrit-gurukula-${slug}-progress.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  panel.querySelector('#reset-progress-btn')?.addEventListener('click', () => {
    if (confirm(`Reset all XP, completed lessons, and badges for ${activeProfile.name}? Other learners are unaffected.`)) {
      actions.resetProgress();
    }
  });
}

export function renderPreferencesView(container, state, actions) {
  const profilesInfo = actions.getProfilesMeta();
  const activeProfile = profilesInfo.activeProfile;

  container.innerHTML = `
    <section class="view-header">
      <div>
        <div class="view-eyebrow"><span class="devanagari-inline">व्यवस्था</span><span class="eyebrow-sep">/</span><span>Studio Preferences</span></div>
        <h1 class="view-title">Preferences</h1>
        <p class="view-sub">Jump directly to themes, sanctuary backdrops, audio, or reading settings.</p>
      </div>
      <div class="view-header-actions">
        <button type="button" class="btn btn-ghost btn-sm" id="open-profile-btn">← Sādhaka Profile</button>
      </div>
    </section>

    <div class="subtab-bar segmented-tabs" id="prefs-subtab-bar" role="tablist" aria-label="Preference categories">
      <span class="subtab-slider" aria-hidden="true"></span>
      ${PREFS_TABS.map(tab => `
        <button type="button" class="subtab-btn ${activePrefsTab === tab.id ? 'active' : ''}" role="tab" aria-selected="${activePrefsTab === tab.id}" data-prefs-tab="${tab.id}">${tab.label}</button>
      `).join('')}
    </div>

    <div class="mode-panel prefs-tab-panel" id="prefs-tab-panel">
      ${renderActivePrefsTabHtml(state, activeProfile)}
    </div>
  `;

  container.querySelector('#open-profile-btn')?.addEventListener('click', () => {
    actions.navigate('profile');
  });

  const prefsBar = container.querySelector('#prefs-subtab-bar');
  const prefsPanel = container.querySelector('#prefs-tab-panel');
  if (prefsBar) initSegmentedBar(prefsBar);
  if (prefsPanel) bindActivePrefsTab(prefsPanel, state, actions, activeProfile);

  const tabBtns = Array.from(container.querySelectorAll('[data-prefs-tab]'));
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.dataset.prefsTab;
      if (nextTab === activePrefsTab) return;
      const prevIdx = tabBtns.findIndex(b => b.dataset.prefsTab === activePrefsTab);
      const dir = idx >= prevIdx ? 1 : -1;
      activePrefsTab = nextTab;
      tabBtns.forEach(b => {
        const isAct = b.dataset.prefsTab === activePrefsTab;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(prefsBar, true);
      window.dispatchEvent(new CustomEvent('prefs-tab-change', { detail: { tab: activePrefsTab } }));
      if (prefsPanel) {
        swapPanelSmoothly(
          prefsPanel,
          () => renderActivePrefsTabHtml(state, activeProfile),
          () => bindActivePrefsTab(prefsPanel, state, actions, activeProfile),
          dir
        );
      }
    });
  });
}
