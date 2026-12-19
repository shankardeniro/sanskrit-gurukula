// Extracted Reusable UI Component Helpers (js/ui/components.js)
// Powers sliding segmented tabs, smooth panel crossfades, chapter pickers, and recitation docks
// across both the main Sanskrit Gurukula app and the standalone design-system.html catalog.

import { ICONS } from './vedicIcons.js';

export const MOTION_PRESETS = [
  {
    id: 'yantra',
    label: 'Yantra Glide',
    sanskrit: 'यन्त्र-प्रवाहः',
    tagline: 'Calm smooth pill glide + gentle vertical fade',
    curveLabel: 'cubic-bezier(0.22, 1, 0.36, 1) · 280ms',
    ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    tabMs: 280,
    panelMs: 260,
    exitMs: 115,
    panelStyle: 'lift'
  },
  {
    id: 'spring',
    label: 'Spring Bounce',
    sanskrit: 'स्पन्द-लहरी',
    tagline: 'Tactile springy pill with subtle overshoot & micro-scale',
    curveLabel: 'cubic-bezier(0.34, 1.56, 0.64, 1) · 380ms',
    ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    tabMs: 380,
    panelMs: 320,
    exitMs: 110,
    panelStyle: 'scale'
  },
  {
    id: 'slide',
    label: 'Directional Slide',
    sanskrit: 'दिशा-सञ्चारः',
    tagline: 'Crisp pill slide + directional sweep (Default · 150ms)',
    curveLabel: 'cubic-bezier(0.4, 0, 0.2, 1) · 150ms',
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    tabMs: 150,
    panelMs: 150,
    exitMs: 65,
    panelStyle: 'slide'
  },
  {
    id: 'fade',
    label: 'Temple Ink Fade',
    sanskrit: 'मसी-लयः',
    tagline: 'Quiet calligraphic crossfade with zero sliding motion',
    curveLabel: 'cubic-bezier(0.4, 0, 0.2, 1) · 220ms',
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    tabMs: 220,
    panelMs: 240,
    exitMs: 110,
    panelStyle: 'fade'
  },
  {
    id: 'snappy',
    label: 'Snappy / Reduced',
    sanskrit: 'क्षिप्र-स्पर्शः',
    tagline: 'Ultra-fast crisp switch (120ms) for zero visual distraction',
    curveLabel: 'cubic-bezier(0.2, 0, 0, 1) · 120ms',
    ease: 'cubic-bezier(0.2, 0, 0, 1)',
    tabMs: 120,
    panelMs: 120,
    exitMs: 50,
    panelStyle: 'lift'
  }
];

const MOTION_VAR_KEYS = [
  '--motion-ease',
  '--motion-tab-duration',
  '--motion-panel-duration',
  '--motion-exit-duration',
  '--motion-panel-enter-x',
  '--motion-panel-enter-y',
  '--motion-panel-exit-x',
  '--motion-panel-exit-y',
  '--motion-panel-scale'
];

export function applyMotionPreference(motionId = 'slide', customOverrides = null) {
  const root = document.documentElement;
  const validIds = new Set(MOTION_PRESETS.map(m => m.id));
  const resolvedId = validIds.has(motionId) ? motionId : 'slide';
  root.setAttribute('data-motion', resolvedId);

  MOTION_VAR_KEYS.forEach(k => root.style.removeProperty(k));

  if (customOverrides && typeof customOverrides === 'object') {
    const {
      ease,
      tabMs,
      panelMs,
      exitMs,
      panelStyle
    } = customOverrides;

    if (ease) root.style.setProperty('--motion-ease', ease);
    if (Number.isFinite(Number(tabMs))) {
      const t = Math.max(60, Math.min(800, Number(tabMs)));
      root.style.setProperty('--motion-tab-duration', `${t}ms`);
    }
    if (Number.isFinite(Number(panelMs))) {
      const p = Math.max(60, Math.min(800, Number(panelMs)));
      root.style.setProperty('--motion-panel-duration', `${p}ms`);
    }
    if (Number.isFinite(Number(exitMs))) {
      const ex = Math.max(30, Math.min(320, Number(exitMs)));
      root.style.setProperty('--motion-exit-duration', `${ex}ms`);
    }
    if (panelStyle === 'slide') {
      root.style.setProperty('--motion-panel-enter-x', '18px');
      root.style.setProperty('--motion-panel-enter-y', '0px');
      root.style.setProperty('--motion-panel-exit-x', '-14px');
      root.style.setProperty('--motion-panel-exit-y', '0px');
      root.style.setProperty('--motion-panel-scale', '1');
    } else if (panelStyle === 'scale') {
      root.style.setProperty('--motion-panel-enter-x', '0px');
      root.style.setProperty('--motion-panel-enter-y', '6px');
      root.style.setProperty('--motion-panel-exit-x', '0px');
      root.style.setProperty('--motion-panel-exit-y', '3px');
      root.style.setProperty('--motion-panel-scale', '0.982');
    } else if (panelStyle === 'fade') {
      root.style.setProperty('--motion-panel-enter-x', '0px');
      root.style.setProperty('--motion-panel-enter-y', '0px');
      root.style.setProperty('--motion-panel-exit-x', '0px');
      root.style.setProperty('--motion-panel-exit-y', '0px');
      root.style.setProperty('--motion-panel-scale', '1');
    } else if (panelStyle === 'lift') {
      root.style.setProperty('--motion-panel-enter-x', '0px');
      root.style.setProperty('--motion-panel-enter-y', '7px');
      root.style.setProperty('--motion-panel-exit-x', '0px');
      root.style.setProperty('--motion-panel-exit-y', '4px');
      root.style.setProperty('--motion-panel-scale', '1');
    }
  }
}

export function renderOmLogoSvg(uid = 'om') {
  const gradId = `om-grad-${uid}`;
  const fluteGradId = `flute-grad-${uid}`;
  const maskId = `om-mask-${uid}`;
  return `<svg class="om-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${gradId}" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" style="stop-color: var(--accent);" />
        <stop offset="100%" style="stop-color: var(--accent-2, var(--gold));" />
      </linearGradient>
      <linearGradient id="${fluteGradId}" x1="4" y1="51" x2="60" y2="57" gradientUnits="userSpaceOnUse">
        <stop offset="0%" style="stop-color: var(--gold);" />
        <stop offset="55%" stop-color="#D9A742" />
        <stop offset="100%" style="stop-color: var(--accent);" />
      </linearGradient>
      <mask id="${maskId}" maskUnits="userSpaceOnUse" x="-8" y="-8" width="80" height="80">
        <rect class="om-mask-full" x="-8" y="-8" width="80" height="80" fill="white" />
        <g transform="translate(4.8 -1) scale(0.85)">
          <path class="om-mask-stroke om-m1" pathLength="1" d="M 13 24 C 17 16, 31 16, 31 24.5 C 31 30.5, 25 34.5, 19.5 34.5 C 28.5 34, 34.5 39.5, 33 47 C 31.5 54, 17 56.5, 10.5 48.5 C 8.5 45.5, 8 42, 9.5 39" stroke="white" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <path class="om-mask-stroke om-m2" pathLength="1" d="M 29 36 C 35 36, 39 29, 46.5 29 C 53.5 29, 57 35.5, 54.5 43 C 52.5 49.5, 44.5 51.5, 40 47.5" stroke="white" stroke-width="13.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <path class="om-mask-stroke om-m3" pathLength="1" d="M 32 16.5 C 36.5 21.5, 47.5 21.5, 52 16.5" stroke="white" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <circle class="om-mask-bindu om-m4" cx="42" cy="10.5" r="7.5" fill="white" />
        </g>
      </mask>
    </defs>
    <text class="om-text" x="32" y="42.5" text-anchor="middle" fill="url(#${gradId})" mask="url(#${maskId})">ॐ</text>
    <g class="om-flute" transform="rotate(-8 32 54)">
      <rect x="4" y="51.2" width="56" height="5.8" rx="2.9" fill="url(#${fluteGradId})" />
      <line x1="7" y1="52.6" x2="57" y2="52.6" stroke="rgba(255,252,244,0.45)" stroke-width="0.9" stroke-linecap="round" />
      <rect x="10.5" y="50.9" width="2.2" height="6.4" rx="0.9" fill="var(--accent)" />
      <rect x="20" y="50.9" width="1.8" height="6.4" rx="0.8" fill="var(--accent)" />
      <rect x="52.5" y="50.9" width="2.2" height="6.4" rx="0.9" fill="var(--accent)" />
      <circle cx="15.5" cy="54.1" r="1.35" fill="var(--bg, #F3EEE6)" />
      <circle cx="27" cy="54.1" r="1.15" fill="var(--bg, #F3EEE6)" />
      <circle cx="32" cy="54.1" r="1.15" fill="var(--bg, #F3EEE6)" />
      <circle cx="37" cy="54.1" r="1.15" fill="var(--bg, #F3EEE6)" />
      <circle cx="42" cy="54.1" r="1.15" fill="var(--bg, #F3EEE6)" />
      <circle cx="47" cy="54.1" r="1.15" fill="var(--bg, #F3EEE6)" />
    </g>
  </svg>`;
}

export const LOGO_MOTION_PRESETS = [
  {
    id: 'draw',
    label: 'Lekhana Draw',
    sanskrit: 'लेखन-उदयः',
    tagline: 'Calligraphic stroke-by-stroke drawing reveal of ॐ on arrival (Default)'
  },
  {
    id: 'nada',
    label: 'Nāda Ripple',
    sanskrit: 'नाद-तरङ्गः',
    tagline: 'Calm at rest; concentric temple-gold ring & subtle lift on hover or reciting audio'
  },
  {
    id: 'dipa',
    label: 'Dīpa Brass Shimmer',
    sanskrit: 'दीप-द्युतिः',
    tagline: 'Slow warm Burnt Copper → Temple Gold light glide across the ॐ glyph'
  },
  {
    id: 'prana',
    label: 'Prāṇa Breath',
    sanskrit: 'प्राण-स्पन्दः',
    tagline: 'Ultra-slow meditative 5.5s breathing scale with soft warm inhale glow'
  },
  {
    id: 'audio',
    label: 'Audio-Synced Pulse Only',
    sanskrit: 'स्वर-लयः',
    tagline: 'Completely still at rest; breathes gently only on hover or during recitation'
  },
  {
    id: 'none',
    label: 'Still (Off)',
    sanskrit: 'स्थिरः',
    tagline: 'Static Om emblem with no motion'
  }
];

export function applyLogoMotionPreference(logoMotionId = 'draw') {
  const validIds = new Set(LOGO_MOTION_PRESETS.map(l => l.id));
  const resolved = validIds.has(logoMotionId) ? logoMotionId : 'draw';
  document.documentElement.setAttribute('data-logo-motion', resolved);
}

export function replayLogoDraw(selectorOrEls = '.brand-emblem .om-svg, .ds-crest .om-svg') {
  const els = typeof selectorOrEls === 'string'
    ? [...document.querySelectorAll(selectorOrEls)]
    : (selectorOrEls && typeof selectorOrEls[Symbol.iterator] === 'function' ? [...selectorOrEls] : [selectorOrEls].filter(Boolean));
  if (!els.length) return;
  els.forEach(el => {
    el.classList.add('logo-draw-reset');
    void el.getBoundingClientRect();
  });
  requestAnimationFrame(() => {
    els.forEach(el => el.classList.remove('logo-draw-reset'));
  });
}

const panelSwapTimers = new WeakMap();

export function positionSubtabSlider(bar, animate = true) {
  if (!bar) return;
  const slider = bar.querySelector('.subtab-slider, .vg-seg-slider');
  const activeBtn = bar.querySelector('.subtab-btn.active, .nav-btn.active, .pss-btn.active, .gd-tab.active, .chip-btn.active');
  if (!slider || !activeBtn) return;

  const left = activeBtn.offsetLeft;
  const top = activeBtn.offsetTop;
  const width = activeBtn.offsetWidth;
  const height = activeBtn.offsetHeight;
  if (!width || !height) return;

  const isFadeMode = document.documentElement.getAttribute('data-motion') === 'fade';
  if (!animate || isFadeMode) slider.classList.add('no-anim');
  if (animate && !isFadeMode) slider.classList.remove('no-anim');

  slider.style.width = `${width}px`;
  slider.style.height = `${height}px`;
  slider.style.transform = `translate3d(${left}px, ${top}px, 0)`;

  if (animate && isFadeMode) {
    slider.style.opacity = '0.25';
    slider.getBoundingClientRect();
    requestAnimationFrame(() => {
      slider.classList.remove('no-anim');
      slider.style.opacity = '1';
    });
    return;
  }

  slider.style.opacity = '1';
  if (!animate) {
    slider.getBoundingClientRect();
    requestAnimationFrame(() => slider.classList.remove('no-anim'));
  }
}

export function initSegmentedBar(bar) {
  if (!bar) return null;
  let lastW = bar.offsetWidth;
  positionSubtabSlider(bar, false);
  requestAnimationFrame(() => positionSubtabSlider(bar, false));
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      const nextW = bar.offsetWidth;
      if (nextW === lastW) return;
      lastW = nextW;
      positionSubtabSlider(bar, false);
    });
    ro.observe(bar);
    return ro;
  }
  return null;
}

function getPanelExitMs(panelEl) {
  try {
    const raw = getComputedStyle(panelEl).getPropertyValue('--motion-exit-duration').trim();
    if (raw.endsWith('ms')) {
      const n = parseFloat(raw);
      if (Number.isFinite(n)) return Math.max(0, Math.min(320, n));
    } else if (raw.endsWith('s')) {
      const n = parseFloat(raw) * 1000;
      if (Number.isFinite(n)) return Math.max(0, Math.min(320, n));
    }
  } catch {}
  return 115;
}

export function swapPanelSmoothly(panelEl, buildHtml, onReady, direction = 1) {
  if (!panelEl) return;
  const prevTimer = panelSwapTimers.get(panelEl);
  if (prevTimer) {
    clearTimeout(prevTimer);
    panelSwapTimers.delete(panelEl);
  }
  panelEl.style.setProperty('--swap-dir', String(direction < 0 ? -1 : 1));
  const exitMs = getPanelExitMs(panelEl);

  panelEl.classList.remove('panel-enter');
  panelEl.classList.add('panel-exit');
  const t = setTimeout(() => {
    panelSwapTimers.delete(panelEl);
    panelEl.innerHTML = buildHtml();
    panelEl.classList.remove('panel-exit');
    void panelEl.offsetWidth;
    panelEl.classList.add('panel-enter');
    panelEl.addEventListener('animationend', () => {
      panelEl.classList.remove('panel-enter');
    }, { once: true });
    if (onReady) onReady();
  }, exitMs);
  panelSwapTimers.set(panelEl, t);
}

export function renderReciteDock({
  reciteId = '',
  reciteLabel = 'Recite',
  slowId = '',
  pauseId = '',
  stopId = '',
  trackKey = '',
  isPlaying = false,
  isPaused = false,
  compact = false,
  iconOnly = false,
  speakDirect = '',
  chantKey = '',
  chantLabel = '',
  ariaLabel = 'Recitation controls'
} = {}) {
  const reciteAttr = [
    reciteId ? `id="${reciteId}"` : '',
    speakDirect ? `data-speak-direct="${speakDirect.replace(/"/g, '&quot;')}"` : '',
    chantKey ? `data-chant-key="${chantKey}"` : '',
    chantLabel ? `data-chant-label="${chantLabel}"` : ''
  ].filter(Boolean).join(' ');

  const pauseAttr = pauseId ? `id="${pauseId}"` : '';
  const stopAttr = stopId ? `id="${stopId}"` : '';
  const dockTrackAttr = trackKey ? `data-track-key="${trackKey.replace(/"/g, '&quot;')}"` : '';
  const safeLabel = String(reciteLabel || 'Recite').replace(/"/g, '&quot;');
  const stateClass = isPlaying ? 'is-speaking' : (isPaused ? 'is-paused' : '');
  const activeTitle = isPlaying ? 'Pause recitation' : (isPaused ? 'Resume recitation' : safeLabel);

  if (iconOnly) {
    return `
      <div class="recite-dock recite-dock-icons" ${dockTrackAttr} role="group" aria-label="${ariaLabel}">
        <button class="rd-btn rd-primary recite-btn ${stateClass}" ${reciteAttr} data-recite-toggle data-recite-label="${safeLabel}" data-icon-only="true" title="${activeTitle}" aria-label="${activeTitle}" aria-pressed="${isPlaying ? 'true' : 'false'}">${isPlaying ? ICONS.pause : ICONS.play}</button>
        ${slowId ? `<button class="rd-btn rd-slow recite-btn" id="${slowId}" data-recite-slow title="Recite slowly (0.7×)" aria-label="Recite slowly (0.7×)"><span class="rd-slow-txt">0.7×</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span></button>` : ''}
        <span class="rd-divider" aria-hidden="true"></span>
        <button class="rd-btn rd-icon-only stop-audio-btn ${(isPlaying || isPaused) ? 'audio-active' : ''}" ${stopAttr} data-stop-audio title="Stop recitation" aria-label="Stop recitation">${ICONS.stop}</button>
      </div>
    `;
  }

  return `
    <div class="recite-dock ${compact ? 'recite-dock-sm' : ''}" ${dockTrackAttr} role="group" aria-label="${ariaLabel}">
      <button class="rd-btn rd-primary recite-btn ${stateClass}" ${reciteAttr} data-recite-toggle data-recite-label="${safeLabel}" title="${activeTitle}" aria-label="${activeTitle}" aria-pressed="${isPlaying ? 'true' : 'false'}">${isPlaying ? `${ICONS.pause} <span>Pause</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>` : (isPaused ? `${ICONS.play} <span>Resume</span>` : `${ICONS.volume} <span>${reciteLabel}</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>`)}</button>
      ${slowId ? `<button class="rd-btn rd-slow recite-btn" id="${slowId}" data-recite-slow title="Recite slowly (0.7×)"><span>0.7× Slow</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span></button>` : ''}
      <span class="rd-divider" aria-hidden="true"></span>
      <button class="rd-btn rd-icon-only stop-audio-btn ${(isPlaying || isPaused) ? 'audio-active' : ''}" ${stopAttr} data-stop-audio title="Stop recitation" aria-label="Stop recitation">${ICONS.stop}</button>
    </div>
  `;
}

export function renderSectionPicker({
  sections = [],
  activeSecIdx = 0,
  chantedCountBySec = {}
} = {}) {
  if (!sections.length) return '';
  const activeSection = sections[activeSecIdx] || sections[0];
  const prevSection = activeSecIdx > 0 ? sections[activeSecIdx - 1] : null;
  const nextSection = activeSecIdx < sections.length - 1 ? sections[activeSecIdx + 1] : null;
  const activeSecRange = activeSection.displayRange || `${activeSection.range[0]}–${activeSection.range[1]}`;

  return `
    <div class="section-nav-bar" id="section-nav-bar">
      <div class="section-picker-wrap">
        <button class="section-picker-btn" id="section-picker-btn" type="button" aria-haspopup="listbox" aria-expanded="false">
          <span class="spb-index">${activeSecIdx + 1}/${sections.length}</span>
          <span class="spb-title">${activeSection.title}</span>
          <span class="spb-range">${activeSecRange}</span>
          <span class="spb-chev" aria-hidden="true">${ICONS.chevronDown}</span>
        </button>
        <div class="section-popover" id="section-popover" role="listbox" aria-label="Choose section" hidden>
          ${sections.map((sec) => {
            const isCur = sec.id === activeSection.id;
            const secRange = sec.displayRange || `${sec.range[0]}–${sec.range[1]}`;
            const chantedInSec = chantedCountBySec[sec.id] || 0;
            return `
              <button class="sp-option ${isCur ? 'active' : ''}" type="button" role="option" aria-selected="${isCur}" data-jump-verse="${sec.range[0]}">
                <span class="spo-main">
                  <span class="spo-dot" aria-hidden="true"></span>
                  <span class="spo-title">${sec.title}</span>
                </span>
                <span class="spo-meta">
                  ${chantedInSec > 0 ? `<span class="spo-chanted" title="${chantedInSec} chanted today">${chantedInSec}✓</span>` : ''}
                  <span class="spo-range">${secRange}</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
      <div class="section-stepper" role="group" aria-label="Previous or next section">
        <button class="sec-step-btn" id="prev-section-btn" type="button" title="${prevSection ? `Previous: ${prevSection.title}` : 'First section'}" ${!prevSection ? 'disabled' : ''} ${prevSection ? `data-jump-verse="${prevSection.range[0]}"` : ''} aria-label="Previous section">${ICONS.chevronLeft}</button>
        <button class="sec-step-btn" id="next-section-btn" type="button" title="${nextSection ? `Next: ${nextSection.title}` : 'Last section'}" ${!nextSection ? 'disabled' : ''} ${nextSection ? `data-jump-verse="${nextSection.range[0]}"` : ''} aria-label="Next section">${ICONS.chevronRight}</button>
      </div>
    </div>
  `;
}
