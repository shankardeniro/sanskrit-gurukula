// Learner Profile, Multi-Learner Grading, Rank Ladder & Mudrā Badges View
import { RANKS, BADGES, getRankForXp } from '../data/badges.js';
import { CURRICULUM } from '../data/curriculum.js';
import { SHLOKAS } from '../data/shlokas.js';
import { ICONS } from '../icons.js';
import { getInitials, escapeHtml } from '../ui/profiles.js';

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
      <div class="view-header-actions">
        <button type="button" class="btn btn-ghost btn-sm" id="open-preferences-btn">Preferences →</button>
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

    <!-- Editorial Sādhanā Telemetry Console -->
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
    </div>
  `;

  container.querySelector('#open-preferences-btn')?.addEventListener('click', () => {
    actions.navigate('preferences');
  });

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
}
