// Learner Profile, Rank Ladder, Badges (Mudrās), and Settings View
import { RANKS, BADGES, getRankForXp } from '../data/badges.js';
import { CURRICULUM } from '../data/curriculum.js';
import { SHLOKAS } from '../data/shlokas.js';
import { VOICE_OPTIONS, CHANT_STYLE_OPTIONS, speakSanskrit } from '../audio.js';
import { ICONS } from '../icons.js';
import { MOTION_PRESETS, initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';
import { BACKDROP_CATEGORIES, BACKDROP_OPTIONS, getBackdropOption, applyBackdropPreference } from '../ui/backdrops.js';
import { getInitials, escapeHtml } from '../ui/profiles.js';

let activeBackdropCat = 'chola';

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
            ? `<img src="assets/bg/${opt.file}" alt="${opt.label}" loading="lazy" />`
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

export function renderProfileView(container, state, actions) {
  const profilesInfo = actions.getProfilesMeta();
  const activeProfile = profilesInfo.activeProfile;
  const { current: rank, next: nextRank } = getRankForXp(state.xp);
  const completedLessons = Object.keys(state.completedLessons).length;
  const totalLessons = CURRICULUM.reduce((a, m) => a + m.lessons.length, 0);
  const masteredShlokas = Object.keys(state.masteredShlokas).length;
  const totalVerses = SHLOKAS.reduce((a, s) => a + (s.isMultiVerse ? s.verses.length : 1), 0);
  const chantsToday = state.dailyChants?.count || 0;
  const studyMinsToday = Math.floor((state.todayStudySeconds || 0) / 60);
  const studyTimeLabel = studyMinsToday >= 1 ? `${studyMinsToday}m` : `${state.todayStudySeconds || 0}s`;
  const readinessPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));
  const rankPct = nextRank
    ? Math.min(100, Math.round(((state.xp - rank.minXp) / Math.max(1, nextRank.minXp - rank.minXp)) * 100))
    : 100;

  const activeBackdrop = getBackdropOption(state.settings.backdrop || 'chola-darasuram').id;
  const blurEnabled = state.settings.backdropBlurEnabled !== false;
  const blurPx = Number.isFinite(Number(state.settings.backdropBlurPx))
    ? Math.max(0, Math.min(24, Math.round(Number(state.settings.backdropBlurPx))))
    : 7;

  // Dual concentric SVG mastery gauge metrics
  const rOuter = 44;
  const cOuter = 2 * Math.PI * rOuter;
  const offOuter = cOuter * (1 - readinessPct / 100);
  const rInner = 34;
  const cInner = 2 * Math.PI * rInner;
  const offInner = cInner * (1 - dailyPct / 100);

  // 7-day rhythm visual dots (lights up last N days matching streak up to 7)
  const litDays = Math.min(7, Math.max(1, state.streak));
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0 .. Sun=6

  container.innerHTML = `
    <section class="view-header">
      <div>
        <div class="view-eyebrow"><span class="devanagari-inline">साधक-विवरणम्</span><span class="eyebrow-sep">/</span><span>${escapeHtml(activeProfile.name)} · Sādhaka Profile</span></div>
        <h1 class="view-title">${escapeHtml(activeProfile.name)} · ${rank.sanskrit}</h1>
        <p class="view-sub">${rank.iast} (${rank.title}): ${rank.desc}</p>
      </div>
    </section>

    <!-- Multi-Learner Profiles & Isolated Grading -->
    <section class="card profile-panel learners-section" id="learner-profiles-section" aria-label="Gurukula Learners and Separate Grading">
      <div class="ls-head">
        <div>
          <h2 class="panel-heading">Gurukula Learners · Separate Grading (${profilesInfo.profiles.length}/6)</h2>
          <p class="ls-sub">Each learner keeps independent XP, rank, lesson scores, shloka mastery, and flashcard progress.</p>
        </div>
        ${profilesInfo.profiles.length < 6
          ? `<button type="button" class="btn btn-ghost btn-sm" id="add-learner-btn">+ Add Learner</button>`
          : ''}
      </div>
      <div class="learners-grid" id="learners-grid">
        ${profilesInfo.profiles.map(p => {
          const isAct = p.id === profilesInfo.activeId;
          const pr = getRankForXp(p.summary.xp).current;
          return `
            <div class="learner-card ${isAct ? 'active' : ''}" data-learner-card="${p.id}">
              <div class="lc-top">
                <div class="lc-id-group">
                  <span class="learner-avatar" style="--avatar-bg:${p.color}">${getInitials(p.name)}</span>
                  <div class="lc-name-block" data-name-block="${p.id}">
                    <div class="lc-name-row">
                      <strong class="lc-name">${escapeHtml(p.name)}</strong>
                      ${isAct ? '<span class="lc-active-badge">Active</span>' : ''}
                    </div>
                    <div class="lc-rank">LVL ${pr.level} · ${pr.sanskrit} (${pr.iast})</div>
                  </div>
                </div>
                <div class="lc-actions">
                  ${!isAct ? `<button type="button" class="btn btn-primary btn-sm" data-switch-learner="${p.id}">Switch</button>` : ''}
                  <button type="button" class="btn btn-ghost btn-sm" data-rename-learner="${p.id}">Rename</button>
                  ${profilesInfo.profiles.length > 1
                    ? `<button type="button" class="btn btn-err-soft btn-sm" data-delete-learner="${p.id}" title="Remove ${escapeHtml(p.name)}">Remove</button>`
                    : ''}
                </div>
              </div>
              <div class="lc-stats-row">
                <span class="lc-stat"><strong>${p.summary.xp}</strong> XP</span>
                <span class="lc-stat"><strong>${p.summary.lessonsDone}</strong>/${totalLessons} Lessons</span>
                <span class="lc-stat"><strong>${p.summary.masteredShlokas}</strong>/${SHLOKAS.length} Texts</span>
                <span class="lc-stat"><strong>${p.summary.streak}d</strong> Streak</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <!-- Reimagined Editorial Sādhanā Telemetry Console -->
    <section class="sadhana-dash card" aria-label="Sādhaka Progress Overview">
      <div class="sd-hero-pane">
        <div class="sd-dial-wrap">
          <svg class="sd-dial" viewBox="0 0 108 108" aria-hidden="true">
            <circle class="sd-ring-bg" cx="54" cy="54" r="${rOuter}" />
            <circle class="sd-ring-outer" cx="54" cy="54" r="${rOuter}"
              stroke-dasharray="${cOuter.toFixed(1)}" stroke-dashoffset="${offOuter.toFixed(1)}" />
            <circle class="sd-ring-bg sd-ring-bg-in" cx="54" cy="54" r="${rInner}" />
            <circle class="sd-ring-inner" cx="54" cy="54" r="${rInner}"
              stroke-dasharray="${cInner.toFixed(1)}" stroke-dashoffset="${offInner.toFixed(1)}" />
          </svg>
          <div class="sd-dial-center">
            <span class="sd-dial-pct">${readinessPct}%</span>
            <span class="sd-dial-sub">Purāṇa Ready</span>
          </div>
        </div>

        <div class="sd-rank-summary">
          <div class="sd-eyebrow">CURRENT PADAVĪ · LEVEL ${rank.level}</div>
          <div class="sd-rank-name"><span class="devanagari-inline">${rank.sanskrit}</span> · ${rank.iast}</div>
          <div class="sd-rank-bar-wrap">
            <div class="progress-bar progress-sm"><div class="progress-fill" style="width:${rankPct}%"></div></div>
            <div class="sd-rank-foot">
              ${nextRank
                ? `<span><strong>${state.xp}</strong> / ${nextRank.minXp} XP</span><span>Next: ${nextRank.iast}</span>`
                : `<span><strong>${state.xp} XP</strong></span><span>Highest Padavī</span>`}
            </div>
          </div>
          <div class="sd-legend">
            <span><i class="sd-dot sd-dot-outer"></i>Curriculum (${readinessPct}%)</span>
            <span><i class="sd-dot sd-dot-inner"></i>Today (${state.dailyXp}/${state.dailyGoal} XP)</span>
          </div>
        </div>
      </div>

      <div class="sd-metrics-grid">
        <div class="sd-cell">
          <div class="sd-cell-top">
            <span class="sd-cell-label">Total Experience</span>
            <span class="sd-cell-ico sd-ico-accent">${ICONS.spark}</span>
          </div>
          <div class="sd-cell-val">${state.xp} <span class="sd-unit">XP</span></div>
          <div class="sd-cell-foot">${state.dailyXp} / ${state.dailyGoal} XP today · ${studyTimeLabel} played (+5 XP/min)</div>
        </div>

        <div class="sd-cell">
          <div class="sd-cell-top">
            <span class="sd-cell-label">Study Rhythm</span>
            <span class="sd-cell-ico sd-ico-warm">${ICONS.flame}</span>
          </div>
          <div class="sd-cell-val">${state.streak} <span class="sd-unit">Day${state.streak === 1 ? '' : 's'}</span></div>
          <div class="sd-rhythm-dots" aria-label="${litDays}-day streak">
            ${dayLabels.map((lbl, idx) => {
              const dist = (todayIdx - idx + 7) % 7;
              const active = dist < litDays;
              return `<span class="sd-rday ${active ? 'on' : ''} ${idx === todayIdx ? 'today' : ''}" title="${lbl}">${lbl}</span>`;
            }).join('')}
          </div>
        </div>

        <div class="sd-cell">
          <div class="sd-cell-top">
            <span class="sd-cell-label">Curriculum Path</span>
            <span class="sd-cell-ico sd-ico-sage">${ICONS.trail}</span>
          </div>
          <div class="sd-cell-val">${completedLessons} <span class="sd-unit">/ ${totalLessons} Lessons</span></div>
          <div class="sd-mod-ticks" aria-label="Module progress across 8 modules">
            ${CURRICULUM.map(m => {
              const done = m.lessons.filter(l => state.completedLessons[l.id]).length;
              const full = done === m.lessons.length;
              const part = done > 0 && !full;
              return `<span class="sd-tick ${full ? 'full' : (part ? 'part' : '')}" title="Module ${m.number}: ${done}/${m.lessons.length}"></span>`;
            }).join('')}
          </div>
        </div>

        <div class="sd-cell">
          <div class="sd-cell-top">
            <span class="sd-cell-label">Sacred Library</span>
            <span class="sd-cell-ico sd-ico-accent">${ICONS.book}</span>
          </div>
          <div class="sd-cell-val">${masteredShlokas} <span class="sd-unit">/ ${SHLOKAS.length} Texts</span></div>
          <div class="sd-cell-foot">${chantsToday} chanted today · ${state.totalChants || 0} total · ${totalVerses} verses ready</div>
        </div>
      </div>
    </section>

    <div class="profile-two-col">
      <section class="card profile-panel">
        <h2 class="panel-heading">Mudrā Badges (${state.badges.length}/${BADGES.length})</h2>
        <div class="badges-grid">
          ${BADGES.map(b => {
            const earned = state.badges.includes(b.id);
            return `
              <div class="badge-item ${earned ? 'earned' : 'locked'}">
                <div class="bi-icon">${b.icon}</div>
                <div class="bi-info">
                  <div class="bi-name">${b.name}</div>
                  <div class="bi-sanskrit">${b.sanskrit}</div>
                  <div class="bi-desc">${b.desc}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <div class="profile-right-stack">
        <section class="card profile-panel backdrop-studio" aria-label="Sanctuary Backdrop and Depth Blur">
          <div class="bs-head">
            <div>
              <h2 class="panel-heading">Sanctuary Backdrop &amp; Depth</h2>
              <p class="bs-sub">Choose Chola, Marble, or Hampi stone and tune background lens blur.</p>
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

        <section class="card profile-panel">
          <h2 class="panel-heading">Rank Ladder (Padavī)</h2>
          <div class="rank-ladder">
            ${RANKS.map(r => {
              const reached = state.xp >= r.minXp;
              const isCurrent = r.level === rank.level;
              return `
                <div class="rank-step ${reached ? 'reached' : ''} ${isCurrent ? 'current' : ''}">
                  <div class="rs-dot">${reached ? '✓' : r.level}</div>
                  <div class="rs-body">
                    <div class="rs-title"><strong>${r.sanskrit}</strong> · ${r.iast} (${r.title})</div>
                    <div class="rs-xp">${r.minXp} XP</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          ${nextRank ? `<p class="rank-next-note">Earn <strong>${nextRank.minXp - state.xp} more XP</strong> to ascend to ${nextRank.iast}!</p>` : ''}
        </section>

        <section class="card profile-panel">
          <h2 class="panel-heading">Learning Preferences</h2>
          <div class="settings-list">
            <label class="setting-row">
              <div>
                <div class="sr-title">Show IAST Transliteration Hints</div>
                <div class="sr-desc">Turn off as you get confident reading pure Devanagari!</div>
              </div>
              <input type="checkbox" id="set-iast" ${state.settings.showIast ? 'checked' : ''} />
            </label>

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

            <label class="setting-row">
              <div>
                <div class="sr-title">Zen Study Mode (Unlimited Hearts)</div>
                <div class="sr-desc">Learn peacefully without losing hearts on mistakes.</div>
              </div>
              <input type="checkbox" id="set-zen" ${state.settings.zenMode ? 'checked' : ''} />
            </label>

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

            <label class="setting-row">
              <div>
                <div class="sr-title">Free Explore (Unlock All 8 Modules)</div>
                <div class="sr-desc">Jump straight into Sandhi, Cases, or Purāṇa Shlokas anytime.</div>
              </div>
              <input type="checkbox" id="set-unlock" ${state.settings.unlockAll ? 'checked' : ''} />
            </label>
          </div>

          <div class="danger-zone">
            <a class="btn btn-ghost btn-sm" href="design-system.html" target="_blank" rel="noopener">Design System Catalog →</a>
            <button class="btn btn-ghost btn-sm" id="export-progress-btn">Export ${escapeHtml(activeProfile.name)} JSON</button>
            <button class="btn btn-err-soft btn-sm" id="reset-progress-btn">Reset ${escapeHtml(activeProfile.name)}'s Progress</button>
          </div>
        </section>
      </div>
    </div>
  `;

  container.querySelector('#add-learner-btn')?.addEventListener('click', () => {
    actions.addProfile();
  });

  container.querySelectorAll('[data-switch-learner]').forEach(btn => {
    btn.addEventListener('click', () => actions.switchProfile(btn.dataset.switchLearner));
  });

  container.querySelectorAll('[data-delete-learner]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.deleteLearner;
      const target = profilesInfo.profiles.find(p => p.id === id);
      if (target && confirm(`Remove "${target.name}" and delete their saved grading & progress?`)) {
        actions.deleteProfile(id);
      }
    });
  });

  container.querySelectorAll('[data-rename-learner]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.renameLearner;
      const target = profilesInfo.profiles.find(p => p.id === id);
      const block = container.querySelector(`[data-name-block="${id}"]`);
      if (!target || !block || block.querySelector('.lc-rename-form')) return;

      block.innerHTML = `
        <form class="lc-rename-form">
          <input type="text" class="lc-rename-input" value="${escapeHtml(target.name)}" maxlength="24" aria-label="Learner name" />
          <button type="submit" class="btn btn-primary btn-sm">Save</button>
          <button type="button" class="btn btn-ghost btn-sm lc-rename-cancel">Cancel</button>
        </form>
      `;
      const input = block.querySelector('.lc-rename-input');
      input?.focus();
      input?.select();
      block.querySelector('.lc-rename-cancel')?.addEventListener('click', () => renderProfileView(container, state, actions));
      block.querySelector('.lc-rename-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!actions.renameProfile(id, input?.value)) {
          renderProfileView(container, state, actions);
        }
      });
    });
  });

  const bgCatBar = container.querySelector('#bg-cat-bar');
  const bgGrid = container.querySelector('#bg-thumb-grid');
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

  const catBtns = Array.from(container.querySelectorAll('[data-bg-cat]'));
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

  const blurCheck = container.querySelector('#set-bg-blur-enabled');
  const blurSlider = container.querySelector('#set-bg-blur-px');
  const blurRow = container.querySelector('#bg-blur-slider-row');
  const blurReadout = container.querySelector('#bg-blur-readout');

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

  container.querySelector('#set-iast').addEventListener('change', e => actions.updateSetting('showIast', e.target.checked));
  container.querySelector('#set-sound').addEventListener('change', e => actions.updateSetting('sound', e.target.checked));
  container.querySelector('#set-voice').addEventListener('change', e => actions.updateSetting('voice', e.target.value));
  container.querySelector('#set-chant-style').addEventListener('change', e => actions.updateSetting('chantStyle', e.target.value));
  container.querySelector('#set-tanpura').addEventListener('change', e => actions.updateSetting('tanpura', e.target.checked));
  container.querySelector('#test-chant-btn').addEventListener('click', (e) => {
    const selectedVoice = container.querySelector('#set-voice')?.value || state.settings.voice;
    const selectedStyle = container.querySelector('#set-chant-style')?.value || state.settings.chantStyle || 'anushtubh';
    speakSanskrit('गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः । गुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ।', true, {
      voice: selectedVoice,
      slow: state.settings.slowAudio,
      chantStyle: selectedStyle,
      isMantra: true,
      triggerEl: e.currentTarget
    });
  });
  container.querySelector('#set-slow').addEventListener('change', e => actions.updateSetting('slowAudio', e.target.checked));
  container.querySelector('#test-voice-btn').addEventListener('click', (e) => {
    const selectedVoice = container.querySelector('#set-voice')?.value || state.settings.voice;
    speakSanskrit('संस्कृतम्। गुरुर्ब्रह्मा गुरुर्विष्णुः।', true, {
      voice: selectedVoice,
      slow: state.settings.slowAudio,
      triggerEl: e.currentTarget
    });
  });
  container.querySelector('#set-zen').addEventListener('change', e => actions.updateSetting('zenMode', e.target.checked));
  container.querySelector('#set-layout').addEventListener('change', e => {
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
  container.querySelector('#set-typography').addEventListener('change', e => {
    actions.updateSetting('typography', e.target.value);
  });
  container.querySelector('#set-motion').addEventListener('change', e => {
    if (e.target.value !== '__custom') {
      actions.updateSetting('motion', e.target.value);
    }
  });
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
  container.querySelector('#set-theme').addEventListener('change', e => applySelectedTheme(e.target.value));
  container.querySelectorAll('[data-theme-swatch]').forEach(btn => {
    btn.addEventListener('click', () => applySelectedTheme(btn.dataset.themeSwatch));
  });
  container.querySelector('#set-dark').addEventListener('change', e => actions.updateSetting('darkMode', e.target.checked));
  container.querySelector('#set-unlock').addEventListener('change', e => actions.updateSetting('unlockAll', e.target.checked));

  container.querySelector('#export-progress-btn').addEventListener('click', () => {
    const slug = activeProfile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'learner';
    const blob = new Blob([JSON.stringify({ profile: activeProfile, state }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sanskrit-gurukula-${slug}-progress.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  container.querySelector('#reset-progress-btn').addEventListener('click', () => {
    if (confirm(`Reset all XP, completed lessons, and badges for ${activeProfile.name}? Other learners are unaffected.`)) {
      actions.resetProgress();
    }
  });
}
