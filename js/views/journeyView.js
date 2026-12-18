// Multi-Architecture Journey View:
// 1. 'trail'   — Gurukula Trail (Stepped Winding Path + Right Sticky Sādhanā Rail) [DEFAULT]
// 2. 'grantha' — Grantha Split-Desk (Classical Wide-Margin Folios + Companion Drawer)
// 3. 'sutra'   — Sūtra Focus Studio (Today's 10-Min Sādhanā + Floating Bottom Dock)
// 4. 'mandala' — Maṇḍala Bento Hub (Zero-Scroll 4×2 Module Command Matrix)

import { CURRICULUM } from '../data/curriculum.js';
import { SHLOKAS } from '../data/shlokas.js';
import { getRankForXp } from '../data/badges.js';
import { speakSanskrit, playChime } from '../audio.js';
import { ICONS, progressRingSvg } from '../icons.js';

const LESSON_GLYPHS = {
  'm1-l1': 'अ', 'm1-l2': 'ऋ', 'm1-l3': 'का',
  'm2-l1': 'क', 'm2-l2': 'द', 'm2-l3': 'र',
  'm3-l1': 'र्म', 'm3-l2': 'क्ष',
  'm4-l1': 'रामौ', 'm4-l2': 'भवति',
  'm5-l1': 'शिवाय', 'm5-l2': 'वने',
  'm6-l1': 'उवाच', 'm6-l2': 'यदा',
  'm7-l1': 'ए', 'm7-l2': 'ः', 'm7-l3': 'समास',
  'm8-l1': 'अन्वय', 'm8-l2': 'पुराण'
};

const MOD_SAMPLE_DEV = {
  1: 'अ आ', 2: 'क च ट', 3: 'क्ष ज्ञ', 4: 'भवति',
  5: 'रामस्य', 6: 'उवाच', 7: 'महेश्वर', 8: 'श्लोकः'
};

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

let mandalaSelectedModId = 'mod-1';
let sutraShowAllModules = false;

export function renderJourneyView(container, state, actions) {
  const layout = state.settings.layout || 'trail';
  const ctx = computeJourneyContext(state);

  if (layout === 'trail') {
    renderGurukulaTrail(container, state, actions, ctx);
  } else if (layout === 'grantha') {
    renderGranthaFolio(container, state, actions, ctx);
  } else if (layout === 'sutra') {
    renderSutraStudio(container, state, actions, ctx);
  } else if (layout === 'mandala') {
    renderMandalaBento(container, state, actions, ctx);
  } else {
    renderGurukulaTrail(container, state, actions, ctx);
  }
}

function computeJourneyContext(state) {
  const { current: rank, next: nextRank } = getRankForXp(state.xp);
  const completedCount = Object.keys(state.completedLessons).length;
  const totalLessons = CURRICULUM.reduce((acc, m) => acc + m.lessons.length, 0);
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const dailyPct = Math.min(100, Math.round((state.dailyXp / state.dailyGoal) * 100));

  let nextLesson = null;
  let nextModule = null;
  let previousDone = true;
  const unlockedMap = {};

  for (const mod of CURRICULUM) {
    for (const les of mod.lessons) {
      const done = Boolean(state.completedLessons[les.id]);
      if (!done && !nextLesson) {
        nextLesson = les;
        nextModule = mod;
      }
      unlockedMap[les.id] = state.settings.unlockAll || previousDone || done;
      previousDone = done;
    }
  }

  // Pick a featured Purāṇa/Shloka teaser matched to progress
  const teaserIdx = Math.min(SHLOKAS.length - 1, Math.floor(completedCount / 3));
  const teaserShloka = SHLOKAS[teaserIdx] || SHLOKAS[0];

  const nextXpSpan = nextRank ? `${state.xp} / ${nextRank.minXp} XP to ${nextRank.iast}` : 'Highest Rank Achieved!';

  return {
    rank, nextRank, completedCount, totalLessons, overallPct,
    dailyPct, nextLesson, nextModule, unlockedMap, teaserShloka, nextXpSpan
  };
}

// =========================================================================
// 1. GURUKULA TRAIL (DEFAULT): Stepped Winding Node Trail + Right Quest Rail
// =========================================================================
function renderGurukulaTrail(container, state, actions, ctx) {
  const offsets = ['offset-left', 'offset-right', 'offset-center'];

  container.innerHTML = `
    <div class="trail-grid">
      <div class="trail-center">
        <div class="trail-intro-bar">
          <div>
            <div class="view-eyebrow"><span>Path to the Purāṇas</span><span class="eyebrow-sep">/</span><span>${ctx.rank.iast}</span></div>
            <h1 class="trail-page-title">Your Gurukula Trail</h1>
          </div>
          <label class="toggle-chip" title="Let me jump into any module immediately">
            <input type="checkbox" id="toggle-unlock-all" ${state.settings.unlockAll ? 'checked' : ''} />
            <span>Free Explore</span>
          </label>
        </div>

        <div class="trail-units">
          ${CURRICULUM.map(mod => {
            const modDone = mod.lessons.filter(l => state.completedLessons[l.id]).length;
            const modTotal = mod.lessons.length;
            const isComplete = modDone === modTotal;
            const unitNum = String(mod.number).padStart(2, '0');

            return `
              <section class="trail-unit">
                <div class="trail-unit-banner ${isComplete ? 'unit-done' : ''}">
                  <div class="tub-left">
                    <div class="tub-eyebrow">
                      <span class="tub-num">UNIT ${unitNum}</span>
                      <span class="tub-sep" aria-hidden="true">/</span>
                      <span class="devanagari-inline tub-sanskrit">${mod.sanskritTitle}</span>
                    </div>
                    <h2 class="tub-title">${mod.title}</h2>
                    <p class="tub-sub">${mod.subtitle}</p>
                  </div>
                  <div class="tub-right">
                    ${progressRingSvg(modDone, modTotal)}
                  </div>
                </div>

                <div class="winding-path">
                  ${mod.lessons.map((les, idx) => {
                    const rec = state.completedLessons[les.id];
                    const isDone = Boolean(rec);
                    const isUnlocked = ctx.unlockedMap[les.id];
                    const isCurrent = ctx.nextLesson && ctx.nextLesson.id === les.id;
                    const stars = rec ? rec.stars : 0;
                    const glyph = LESSON_GLYPHS[les.id] || `${mod.number}.${idx + 1}`;
                    const offsetCls = offsets[idx % offsets.length];

                    return `
                      <div class="trail-step-row ${offsetCls}">
                        <button
                          class="trail-stone-btn ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}"
                          data-lesson="${les.id}"
                          ${!isUnlocked ? 'disabled' : ''}
                        >
                          <span class="stone-circle">
                            <span class="stone-glyph ${isUnlocked && !isDone ? 'devanagari-inline' : ''}">${isDone ? ICONS.check : (!isUnlocked ? ICONS.lock : glyph)}</span>
                          </span>
                          <span class="stone-details">
                            <span class="stone-title-row">
                              <span class="stone-title">${les.title}</span>
                              ${isCurrent ? `<span class="stone-tag">Next</span>` : ''}
                            </span>
                            <span class="stone-meta">
                              <span>+${les.xp} XP · ${les.duration}</span>
                              ${isDone ? `<span class="star-row">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>` : ''}
                            </span>
                          </span>
                        </button>
                      </div>
                    `;
                  }).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      </div>

      <aside class="trail-right-rail">
        <div class="card rail-card">
          <div class="rail-card-top">
            <span class="rail-kicker">Daily Sādhanā</span>
            <span class="rail-val">${state.dailyXp} / ${state.dailyGoal} XP</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${ctx.dailyPct}%"></div></div>
          <div class="rail-foot">${ctx.dailyPct >= 100 ? 'Daily goal achieved' : `${state.dailyGoal - state.dailyXp} XP remaining today`}</div>

          <div class="rail-divider"></div>

          <div class="rail-card-top">
            <span class="rail-kicker">Purāṇa Readiness</span>
            <span class="rail-val">${ctx.overallPct}%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill progress-sage" style="width:${ctx.overallPct}%"></div></div>
          <div class="rail-foot">${ctx.completedCount} of ${ctx.totalLessons} lessons · ${ctx.nextXpSpan}</div>

          ${ctx.nextLesson ? `
            <button class="btn btn-primary rail-cta" id="continue-lesson-btn" data-lesson="${ctx.nextLesson.id}">
              <span>Continue Lesson</span>
              ${ICONS.arrowRight}
            </button>
          ` : ''}
        </div>

        <div class="card rail-card">
          <div class="rail-card-top">
            <span class="rail-kicker">Featured Purāṇa Shloka</span>
            <button class="icon-btn icon-btn-sm" id="rail-speak-shloka" title="Hear Sanskrit recitation">${ICONS.volume}</button>
          </div>
          ${state.settings.showIast ? `<div class="rail-shloka-dev" style="font-family:var(--font-serif);font-size:1.02rem;">${ctx.teaserShloka.iastLines[0]}</div>` : ''}
          <div class="rail-shloka-iast devanagari-inline">${ctx.teaserShloka.verseLines[0]}</div>
          <div class="rail-shloka-src">${ctx.teaserShloka.source}</div>
          <button class="btn btn-ghost btn-sm rail-cta" id="open-shlokas-btn">Decode in Reader →</button>
        </div>

        <div class="card rail-card">
          <div class="rail-card-top">
            <span class="rail-kicker">Quick Practice</span>
            <span class="rail-val">${state.flashcardsReviewed} reviewed</span>
          </div>
          <p class="rail-note">Reinforce Devanagari vowels, 8 Vibhakti cases, and Sandhi splits with 2-minute flashcards.</p>
          <div class="rail-btn-pair">
            <button class="btn btn-ghost btn-sm" id="rail-open-review">Abhyāsa Deck</button>
            <button class="btn btn-ghost btn-sm" id="quick-script-btn">Script Lab</button>
          </div>
        </div>
      </aside>
    </div>
  `;

  bindSharedJourneyEvents(container, state, actions, ctx);
}

// =========================================================================
// 2. GRANTHA SPLIT-DESK: Classical Literary Folios (paired with Live Drawer)
// =========================================================================
function renderGranthaFolio(container, state, actions, ctx) {
  container.innerHTML = `
    <section class="grantha-header-folio card">
      <div class="gf-kicker">ग्रन्थ-पाठशाला · Classical Study Folio · ${ctx.rank.sanskrit}</div>
      <h1 class="gf-title">From First Akṣara to the Purāṇas</h1>
      <p class="gf-sub">
        Study in classical book proportions while keeping the <strong>Live Companion Drawer</strong> open on your right for instant Script, Vibhakti Case, and Sandhi lookup.
      </p>
      <div class="gf-meta-bar">
        <span><strong>${ctx.completedCount}/${ctx.totalLessons}</strong> Lessons</span>
        <span>·</span>
        <span><strong>${state.dailyXp}/${state.dailyGoal} XP</strong> Today</span>
        <span>·</span>
        <span><strong>${ctx.overallPct}%</strong> Purāṇa Readiness</span>
      </div>
      <div class="gf-actions">
        ${ctx.nextLesson
          ? `<button class="btn btn-primary" id="continue-lesson-btn" data-lesson="${ctx.nextLesson.id}">Open Next Folio: ${ctx.nextLesson.title} →</button>`
          : `<button class="btn btn-primary" id="open-shlokas-btn">Enter Purāṇa Reader →</button>`}
        <label class="toggle-chip">
          <input type="checkbox" id="toggle-unlock-all" ${state.settings.unlockAll ? 'checked' : ''} />
          <span>Unlock All Folios</span>
        </label>
      </div>
    </section>

    <div class="grantha-folio-list">
      ${CURRICULUM.map((mod, mIdx) => {
        const modDone = mod.lessons.filter(l => state.completedLessons[l.id]).length;
        return `
          <article class="folio-chapter card">
            <div class="fc-head">
              <div class="fc-roman">FOLIO ${ROMAN[mIdx] || mod.number}</div>
              <div class="fc-head-main">
                <div class="fc-sanskrit devanagari-inline">${mod.sanskritTitle}</div>
                <h2 class="fc-title">${mod.title}</h2>
                <p class="fc-desc">${mod.subtitle}</p>
              </div>
              <div class="fc-tally">${modDone} / ${mod.lessons.length}</div>
            </div>
            <div class="fc-ornament" aria-hidden="true">॥</div>
            <div class="folio-lesson-rows">
              ${mod.lessons.map((les, idx) => {
                const rec = state.completedLessons[les.id];
                const isDone = Boolean(rec);
                const isUnlocked = ctx.unlockedMap[les.id];
                const isCurrent = ctx.nextLesson && ctx.nextLesson.id === les.id;
                return `
                  <button class="folio-lesson-btn ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}"
                    data-lesson="${les.id}" ${!isUnlocked ? 'disabled' : ''}>
                    <span class="fl-num">${ROMAN[mIdx]}.${idx + 1}</span>
                    <span class="fl-title">${les.title}</span>
                    <span class="fl-meta">${isDone ? '★'.repeat(rec.stars) : (!isUnlocked ? 'Locked' : `${les.duration} · +${les.xp} XP`)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  bindSharedJourneyEvents(container, state, actions, ctx);
}

// =========================================================================
// 3. SŪTRA FOCUS STUDIO: Distraction-Free "Today's 10-Min Sādhanā"
// =========================================================================
function renderSutraStudio(container, state, actions, ctx) {
  const activeMod = ctx.nextModule || CURRICULUM[0];
  const activeLes = ctx.nextLesson || CURRICULUM[0].lessons[0];
  const heroGlyph = LESSON_GLYPHS[activeLes.id] || 'ॐ';

  container.innerHTML = `
    <div class="sutra-column">
      <div class="sutra-status-strip">
        <span class="sutra-eyebrow">TODAY’S 10-MINUTE SĀDHANĀ</span>
        <span class="sutra-stats">🔥 ${state.streak}d · ✨ ${state.xp} XP · ${ctx.overallPct}% Purāṇa Ready</span>
      </div>

      <section class="sutra-hero-card card">
        <div class="sutra-step-kicker">MODULE ${activeMod.number} · ${activeMod.sanskritTitle}</div>
        <div class="sutra-hero-glyph devanagari-inline">${heroGlyph}</div>
        <h1 class="sutra-hero-title">${activeLes.title}</h1>
        <p class="sutra-hero-desc">${activeMod.subtitle}</p>
        <div class="sutra-hero-meta">${activeLes.duration} · +${activeLes.xp} XP · ${activeLes.steps.length} guided steps</div>
        <div class="sutra-hero-cta">
          <button class="btn btn-primary btn-lg" id="continue-lesson-btn" data-lesson="${activeLes.id}">
            Enter Focused Lesson →
          </button>
        </div>
      </section>

      <div class="sutra-pair-grid">
        <button class="sutra-mini-card card" id="open-shlokas-btn">
          <div class="smc-kicker">Verse of the Day</div>
          ${state.settings.showIast ? `<div class="smc-pron">${ctx.teaserShloka.iastLines[0]}</div>` : ''}
          <div class="smc-dev devanagari-inline">${ctx.teaserShloka.verseLines[0]}</div>
          <div class="smc-sub">${ctx.teaserShloka.source} →</div>
        </button>

        <button class="sutra-mini-card card" id="rail-open-review">
          <div class="smc-kicker">Quick Recall</div>
          <div class="smc-big">Abhyāsa Flashcards</div>
          <div class="smc-sub">${state.flashcardsReviewed} reviewed · Keep memory sharp →</div>
        </button>
      </div>

      <div class="sutra-expand-bar">
        <button class="btn btn-ghost btn-sm" id="sutra-toggle-all">
          ${sutraShowAllModules ? 'Hide Full 8-Module Curriculum ▲' : 'Browse All 8 Modules (19 Lessons) ▼'}
        </button>
        <label class="toggle-chip">
          <input type="checkbox" id="toggle-unlock-all" ${state.settings.unlockAll ? 'checked' : ''} />
          <span>Unlock All</span>
        </label>
      </div>

      ${sutraShowAllModules ? `
        <div class="sutra-all-list">
          ${CURRICULUM.map(mod => `
            <div class="card sutra-mod-box">
              <div class="smb-head">
                <strong>Module ${mod.number}: ${mod.title}</strong>
                <span class="devanagari-inline">${mod.sanskritTitle}</span>
              </div>
              <div class="lesson-nodes">
                ${mod.lessons.map((les, idx) => {
                  const rec = state.completedLessons[les.id];
                  const isUnlocked = ctx.unlockedMap[les.id];
                  return `
                    <button class="lesson-node ${rec ? 'done' : ''} ${!isUnlocked ? 'locked' : ''}" data-lesson="${les.id}" ${!isUnlocked ? 'disabled' : ''}>
                      <div class="lesson-node-left">
                        <div class="lesson-step-circle">${rec ? '✓' : (!isUnlocked ? '🔒' : `${mod.number}.${idx + 1}`)}</div>
                        <div class="lesson-node-title">${les.title}</div>
                      </div>
                      <span class="lesson-action-tag">${rec ? 'Replay' : (isUnlocked ? 'Start' : 'Locked')}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;

  container.querySelector('#sutra-toggle-all')?.addEventListener('click', () => {
    sutraShowAllModules = !sutraShowAllModules;
    playChime('tap', state.settings.sound);
    renderJourneyView(container, state, actions);
  });

  bindSharedJourneyEvents(container, state, actions, ctx);
}

// =========================================================================
// 4. MAṆḌALA BENTO HUB: Zero-Scroll 4×2 Command Matrix
// =========================================================================
function renderMandalaBento(container, state, actions, ctx) {
  const selectedMod = CURRICULUM.find(m => m.id === mandalaSelectedModId) || ctx.nextModule || CURRICULUM[0];
  mandalaSelectedModId = selectedMod.id;

  container.innerHTML = `
    <div class="bento-top-row">
      <div class="card bento-hero">
        <div class="bento-eyebrow">UP NEXT · MODULE ${ctx.nextModule ? ctx.nextModule.number : 8}</div>
        <h1 class="bento-hero-title">${ctx.nextLesson ? ctx.nextLesson.title : 'All Modules Mastered!'}</h1>
        <p class="bento-hero-sub">${ctx.nextModule ? ctx.nextModule.title : 'Explore classical verses in the Shloka Reader.'}</p>
        <div class="bento-hero-actions">
          ${ctx.nextLesson
            ? `<button class="btn btn-primary" id="continue-lesson-btn" data-lesson="${ctx.nextLesson.id}">Start Lesson (+${ctx.nextLesson.xp} XP) →</button>`
            : `<button class="btn btn-primary" id="open-shlokas-btn">Open Shloka Reader →</button>`}
          <button class="btn btn-ghost btn-sm" id="quick-script-btn">Script Lab</button>
        </div>
      </div>

      <div class="card bento-shloka">
        <div class="bento-tile-head">
          <span class="bento-eyebrow">SHLOKA LAB</span>
          <button class="icon-btn icon-btn-sm" id="rail-speak-shloka" title="Recite">🔊</button>
        </div>
        ${state.settings.showIast ? `<div class="bento-shloka-pron">${ctx.teaserShloka.iastLines[0]}</div>` : ''}
        <div class="bento-shloka-dev">${ctx.teaserShloka.verseLines[0]}</div>
        <div class="bento-shloka-src">${ctx.teaserShloka.source}</div>
        <button class="btn btn-ghost btn-sm" id="open-shlokas-btn-2">Inspect Words →</button>
      </div>

      <div class="card bento-metrics">
        <div class="bento-eyebrow">PURĀṆA TRACK</div>
        <div class="bento-big-pct">${ctx.overallPct}%</div>
        <div class="progress-bar progress-sm"><div class="progress-fill progress-sage" style="width:${ctx.overallPct}%"></div></div>
        <div class="bento-metric-foot">${state.dailyXp}/${state.dailyGoal} XP today · ${ctx.completedCount}/${ctx.totalLessons} lessons</div>
      </div>
    </div>

    <div class="bento-matrix-head">
      <div>
        <h2 class="section-heading">8-Module Curriculum Matrix</h2>
        <p class="section-sub">Select any module tile to view and launch its lessons below.</p>
      </div>
      <label class="toggle-chip">
        <input type="checkbox" id="toggle-unlock-all" ${state.settings.unlockAll ? 'checked' : ''} />
        <span>Free Explore (Unlock All)</span>
      </label>
    </div>

    <div class="bento-8-grid">
      ${CURRICULUM.map(mod => {
        const modDone = mod.lessons.filter(l => state.completedLessons[l.id]).length;
        const isSel = mod.id === selectedMod.id;
        return `
          <button class="bento-mod-tile card ${isSel ? 'selected' : ''}" data-select-mod="${mod.id}">
            <div class="bmt-top">
              <span class="bmt-num">M${mod.number}</span>
              <span class="bmt-dev devanagari-inline">${MOD_SAMPLE_DEV[mod.number] || mod.icon}</span>
            </div>
            <div class="bmt-name">${mod.title}</div>
            <div class="bmt-foot">
              <span>${modDone}/${mod.lessons.length} done</span>
              <span>${modDone === mod.lessons.length ? '✓' : '→'}</span>
            </div>
          </button>
        `;
      }).join('')}
    </div>

    <section class="card bento-selected-panel" style="--mod-color:${selectedMod.color}">
      <div class="bsp-head">
        <div>
          <div class="bento-eyebrow">MODULE ${selectedMod.number} · <span class="devanagari-inline">${selectedMod.sanskritTitle}</span></div>
          <h3 class="bsp-title">${selectedMod.title}</h3>
          <p class="bsp-sub">${selectedMod.subtitle}</p>
        </div>
      </div>
      <div class="lesson-nodes">
        ${selectedMod.lessons.map((les, idx) => {
          const rec = state.completedLessons[les.id];
          const isUnlocked = ctx.unlockedMap[les.id];
          const isCurrent = ctx.nextLesson && ctx.nextLesson.id === les.id;
          return `
            <button class="lesson-node ${rec ? 'done' : ''} ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}"
              data-lesson="${les.id}" ${!isUnlocked ? 'disabled' : ''}>
              <div class="lesson-node-left">
                <div class="lesson-step-circle">${rec ? '✓' : (!isUnlocked ? '🔒' : `${selectedMod.number}.${idx + 1}`)}</div>
                <div class="lesson-node-info">
                  <div class="lesson-node-title">${les.title}</div>
                  <div class="lesson-node-meta"><span>+${les.xp} XP</span><span>·</span><span>${les.duration}</span><span>·</span><span>${les.steps.length} steps</span></div>
                </div>
              </div>
              <div class="lesson-node-right">
                ${rec ? `<span class="star-row">${'★'.repeat(rec.stars)}${'☆'.repeat(3 - rec.stars)}</span>` : ''}
                <span class="lesson-action-tag ${isCurrent ? 'start-now' : ''}">${rec ? 'Replay' : (isCurrent ? 'Start →' : (isUnlocked ? 'Begin' : 'Locked'))}</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('[data-select-mod]').forEach(btn => {
    btn.addEventListener('click', () => {
      mandalaSelectedModId = btn.dataset.selectMod;
      playChime('tap', state.settings.sound);
      renderJourneyView(container, state, actions);
    });
  });

  container.querySelector('#open-shlokas-btn-2')?.addEventListener('click', () => actions.navigate('shlokas'));
  bindSharedJourneyEvents(container, state, actions, ctx);
}

function bindSharedJourneyEvents(container, state, actions, ctx) {
  container.querySelector('#continue-lesson-btn')?.addEventListener('click', (e) => {
    actions.startLesson(e.currentTarget.dataset.lesson);
  });
  container.querySelector('#open-shlokas-btn')?.addEventListener('click', () => actions.navigate('shlokas'));
  container.querySelector('#quick-script-btn')?.addEventListener('click', () => actions.navigate('script'));
  container.querySelector('#rail-open-review')?.addEventListener('click', () => actions.navigate('review'));
  container.querySelector('#rail-speak-shloka')?.addEventListener('click', () => {
    speakSanskrit(ctx.teaserShloka.verseLines[0], state.settings.sound);
  });
  container.querySelector('#toggle-unlock-all')?.addEventListener('change', (e) => {
    actions.updateSetting('unlockAll', e.target.checked);
  });
  container.querySelectorAll('[data-lesson]:not([disabled])').forEach(btn => {
    if (btn.id === 'continue-lesson-btn') return;
    btn.addEventListener('click', () => actions.startLesson(btn.dataset.lesson));
  });
}
