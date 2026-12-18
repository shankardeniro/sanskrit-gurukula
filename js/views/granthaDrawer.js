// Always-Open Live Companion Reference Drawer (for Grantha Split-Desk layout)
import { VOWELS } from '../data/scriptData.js';
import { speakSanskrit, playChime } from '../audio.js';
import { formatPronunciation } from '../transliterate.js';
import { initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';

let drawerTab = 'script'; // 'script' | 'cases' | 'sandhi'
const DRAWER_TABS = ['script', 'cases', 'sandhi'];

const CASE_CHEATSHEET = [
  { num: '1', name: 'Prathamā', form: 'रामः (-अः)', role: 'Subject (who acts)' },
  { num: '2', name: 'Dvitīyā', form: 'रामम् (-अम्)', role: 'Direct object / "to"' },
  { num: '3', name: 'Tṛtīyā', form: 'रामेण (-एन)', role: 'By / with' },
  { num: '4', name: 'Caturthī', form: 'रामाय (-आय)', role: 'For / to (with नमः)' },
  { num: '5', name: 'Pañcamī', form: 'रामात् (-आत्)', role: 'From (origin)' },
  { num: '6', name: 'Ṣaṣṭhī', form: 'रामस्य (-अस्य)', role: 'Of / belonging to' },
  { num: '7', name: 'Saptamī', form: 'रामे (-ए)', role: 'In / on (location)' },
  { num: '8', name: 'Sambodhana', form: 'हे राम', role: 'Direct address ("O!")' },
];

const SANDHI_CHEATSHEET = [
  { rule: 'अ/आ + अ/आ → आ', name: 'Dīrgha', ex: 'हिम + आलयः = हिमालयः' },
  { rule: 'अ/आ + इ/ई → ए', name: 'Guṇa (e)', ex: 'महा + ईश्वरः = महेश्वरः' },
  { rule: 'अ/आ + उ/ऊ → ओ', name: 'Guṇa (o)', ex: 'नर + उत्तमः = नरोत्तमः' },
  { rule: 'इ + अ/आ → य', name: 'Yaṇ', ex: 'इति + आदि = इत्यादि' },
  { rule: 'ः + त → स्त', name: 'Visarga→स्', ex: 'नमः + ते = नमस्ते' },
  { rule: 'अः + voiced → ओ', name: 'Visarga→ओ', ex: 'नमः + नमः = नमो नमः' },
  { rule: 'इः/उः + voiced → र्', name: 'Visarga→र्', ex: 'गुरुः + ब्रह्मा = गुरुर्ब्रह्मा' },
];

function renderDrawerBodyHtml(pStyle) {
  if (drawerTab === 'script') {
    return `
      <p class="gd-note">Tap any vowel to hear its authentic pronunciation without leaving your lesson or shloka:</p>
      <div class="gd-vowel-grid">
        ${VOWELS.map(v => `
          <button class="gd-glyph-btn" data-gd-speak="${v.char}" title="${v.sound}">
            <span class="gd-dev">${v.char}</span>
            <span class="gd-iast">${v.iast}</span>
          </button>
        `).join('')}
        <button class="gd-glyph-btn" data-gd-speak="अं" title="Anusvāra"><span class="gd-dev">अं</span><span class="gd-iast">aṃ</span></button>
        <button class="gd-glyph-btn" data-gd-speak="अः" title="Visarga"><span class="gd-dev">अः</span><span class="gd-iast">aḥ</span></button>
      </div>
    `;
  }
  if (drawerTab === 'cases') {
    return `
      <p class="gd-note">Quick Vibhakti decoder for shlokas (tap to hear):</p>
      <div class="gd-list">
        ${CASE_CHEATSHEET.map(c => `
          <button class="gd-list-row" data-gd-speak="${c.form}">
            <span class="gd-num">${c.num}</span>
            <div class="gd-row-main">
              <div class="gd-row-top"><strong>${c.name}</strong> · ${formatPronunciation(c.form, pStyle)} <span class="devanagari-inline gd-dev-sm">${c.form}</span></div>
              <div class="gd-row-sub">${c.role}</div>
            </div>
          </button>
        `).join('')}
      </div>
    `;
  }
  return `
    <p class="gd-note">The 7 sound-joining rules that decode 85% of Purāṇa verses:</p>
    <div class="gd-list">
      ${SANDHI_CHEATSHEET.map(s => `
        <div class="gd-sandhi-row">
          <div class="gd-sandhi-rule"><strong>${s.name}</strong> · ${formatPronunciation(s.rule, pStyle)} <span class="devanagari-inline gd-dev-sm">(${s.rule})</span></div>
          <div class="gd-sandhi-ex">${formatPronunciation(s.ex, pStyle)} · <span class="devanagari-inline">${s.ex}</span></div>
        </div>
      `).join('')}
    </div>
  `;
}

function bindDrawerSpeakEvents(scopeEl, state) {
  scopeEl.querySelectorAll('[data-gd-speak]').forEach(btn => {
    btn.addEventListener('click', () => {
      speakSanskrit(btn.dataset.gdSpeak, state.settings.sound);
    });
  });
}

export function renderGranthaDrawer(container, state, { onClose = null } = {}) {
  if (!container) return;
  const isEditorial = typeof document !== 'undefined' && document.documentElement.getAttribute('data-ui') === 'editorial';
  if (!isEditorial && (state.settings.layout || 'trail') !== 'grantha') {
    container.innerHTML = '';
    return;
  }

  const pStyle = state.settings.pronStyle || 'easy';
  container.innerHTML = `
    <div class="gd-card card">
      <div class="gd-head">
        <div>
          <div class="gd-kicker"><span class="gd-live-dot" aria-hidden="true"></span>Companion Reference</div>
          <div class="gd-title">Live Gurukula Desk</div>
        </div>
        ${isEditorial ? '<button type="button" class="gd-close-btn" id="gd-close-btn" aria-label="Close Gurukula Desk" title="Close (Esc)">×</button>' : ''}
      </div>

      <div class="gd-tabs segmented-tabs segmented-sm" id="gd-subtab-bar" role="tablist">
        <span class="subtab-slider" aria-hidden="true"></span>
        <button class="gd-tab ${drawerTab === 'script' ? 'active' : ''}" role="tab" aria-selected="${drawerTab === 'script'}" data-gd-tab="script">Script Key</button>
        <button class="gd-tab ${drawerTab === 'cases' ? 'active' : ''}" role="tab" aria-selected="${drawerTab === 'cases'}" data-gd-tab="cases">8 Cases</button>
        <button class="gd-tab ${drawerTab === 'sandhi' ? 'active' : ''}" role="tab" aria-selected="${drawerTab === 'sandhi'}" data-gd-tab="sandhi">Sandhi</button>
      </div>

      <div class="gd-body mode-panel" id="gd-mode-panel">
        ${renderDrawerBodyHtml(pStyle)}
      </div>
    </div>
  `;

  const tabBar = container.querySelector('#gd-subtab-bar');
  const bodyEl = container.querySelector('#gd-mode-panel');
  initSegmentedBar(tabBar);
  bindDrawerSpeakEvents(bodyEl, state);

  container.querySelector('#gd-close-btn')?.addEventListener('click', () => {
    if (typeof onClose === 'function') {
      onClose();
    } else {
      container.classList.remove('open');
      document.getElementById('ed-desk-btn')?.classList.remove('active');
      const bd = document.getElementById('desk-backdrop');
      if (bd) bd.hidden = true;
    }
  });

  container.querySelectorAll('[data-gd-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextTab = btn.dataset.gdTab;
      if (nextTab === drawerTab) return;
      const dir = DRAWER_TABS.indexOf(nextTab) >= DRAWER_TABS.indexOf(drawerTab) ? 1 : -1;
      drawerTab = nextTab;
      playChime('tap', state.settings.sound);

      container.querySelectorAll('[data-gd-tab]').forEach(b => {
        const isAct = b.dataset.gdTab === drawerTab;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(tabBar, true);

      const curPStyle = state.settings.pronStyle || 'easy';
      swapPanelSmoothly(
        bodyEl,
        () => renderDrawerBodyHtml(curPStyle),
        () => bindDrawerSpeakEvents(bodyEl, state),
        dir
      );
    });
  });
}
