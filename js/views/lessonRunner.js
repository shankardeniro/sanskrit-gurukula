// Interactive Lesson Runner supporting 6 gamified step types:
// teach, mcq, matra-builder, match, tile-builder, sandhi-split

import { findLesson } from '../data/curriculum.js';
import { combineSyllable } from '../data/scriptData.js';
import { playChime, speakSanskrit } from '../audio.js';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function startLessonSession(container, lessonId, state, actions) {
  const found = findLesson(lessonId);
  if (!found) {
    actions.navigate('journey');
    return;
  }

  const { module: mod, lesson } = found;
  const session = {
    stepIndex: 0,
    hearts: state.settings.zenMode ? 99 : 5,
    maxHearts: 5,
    correctCount: 0,
    totalGraded: lesson.steps.filter(s => s.type !== 'teach').length,
    combo: 0,
    maxCombo: 0,
    bonusXp: 0,
    answered: false,
    isCorrect: false,
    // Step-local interactive state
    selectedOption: null,
    selectedMatra: null,
    builtTiles: [],
    tilePool: [],
    matchLeftSelected: null,
    matchedPairs: new Set(),
    matchWrongFlash: null,
    matchShuffledRight: [],
    mcqOrder: [],
  };

  function initStepState() {
    const step = lesson.steps[session.stepIndex];
    session.answered = false;
    session.isCorrect = false;
    session.selectedOption = null;
    session.selectedMatra = null;
    session.builtTiles = [];
    session.matchLeftSelected = null;
    session.matchedPairs = new Set();
    session.matchWrongFlash = null;

    if (step.type === 'tile-builder') {
      session.tilePool = shuffle(step.tiles.map((text, idx) => ({ id: `${idx}-${text}`, text, used: false })));
    } else if (step.type === 'match') {
      session.matchShuffledRight = shuffle(step.pairs.map((p, idx) => ({ idx, text: p.right })));
    } else if (step.type === 'mcq' || step.type === 'sandhi-split') {
      // Preserve option indices while shuffling display order so correct answer isn't always first!
      session.mcqOrder = shuffle(step.options.map((opt, idx) => ({ opt, origIdx: idx })));
    }
  }

  initStepState();

  function render() {
    if (session.stepIndex >= lesson.steps.length) {
      renderCompleteScreen();
      return;
    }
    if (!state.settings.zenMode && session.hearts <= 0) {
      renderOutOfHearts();
      return;
    }

    const step = lesson.steps[session.stepIndex];
    const progressPct = Math.round((session.stepIndex / lesson.steps.length) * 100);
    const showIast = state.settings.showIast;

    container.innerHTML = `
      <div class="lesson-shell">
        <header class="lesson-topbar">
          <button class="icon-btn" id="lesson-exit-btn" title="Exit Lesson">✕</button>
          <div class="lesson-progress-wrap">
            <div class="lesson-breadcrumb">Module ${mod.number} · ${lesson.title}</div>
            <div class="progress-bar"><div class="progress-fill" style="width:${progressPct}%; background:${mod.color}"></div></div>
          </div>
          <div class="lesson-hud">
            ${session.combo >= 2 ? `<span class="combo-pill">🔥 ${session.combo}x</span>` : ''}
            <span class="hearts-pill" title="${state.settings.zenMode ? 'Zen Mode (Unlimited Hearts)' : 'Hearts remaining'}">
              ${state.settings.zenMode ? '🪷 Zen' : `❤️ ${session.hearts}`}
            </span>
          </div>
        </header>

        <main class="lesson-stage card">
          ${renderStepBody(step, showIast)}
        </main>

        ${session.answered ? `
          <div class="feedback-banner ${session.isCorrect ? 'feedback-ok' : 'feedback-err'}">
            <div class="feedback-text">
              <strong>${session.isCorrect ? '✨ Sādhu! (Well done!)' : '💡 Almost! Keep going —'}</strong>
              <p>${step.explain || (session.isCorrect ? 'Excellent recognition!' : 'Take a quick look and remember this pattern.')}</p>
            </div>
            <button class="btn ${session.isCorrect ? 'btn-sage' : 'btn-primary'}" id="next-step-btn">
              ${session.stepIndex + 1 === lesson.steps.length ? 'Finish Lesson →' : 'Continue →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    bindStepEvents(step);
  }

  function renderStepBody(step, showIast) {
    if (step.type === 'teach') {
      return `
        <div class="teach-step">
          <div class="pill pill-accent">${step.badge || 'Learn'}</div>
          <h2 class="teach-heading">${step.heading}</h2>
          <div class="teach-showcase">
            <div class="devanagari-hero">${step.sanskrit}</div>
            ${showIast ? `<div class="iast-hero">${step.iast}</div>` : ''}
            <div class="audio-btn-group">
              <button class="btn btn-sm btn-ghost speak-btn" data-speak="${step.sanskrit}">🔊 Listen</button>
              <button class="btn btn-sm btn-ghost speak-slow-btn" data-speak-slow="${step.sanskrit}" title="Hear extra slowly">🐢 Slow</button>
            </div>
          </div>
          <p class="teach-body">${step.body}</p>
          <div class="teach-cards-grid">
            ${step.cards.map(c => `
              <button class="teach-mini-card" data-speak="${c.dev}">
                <div class="teach-mini-dev">${c.dev}</div>
                ${showIast ? `<div class="teach-mini-iast">${c.iast}</div>` : ''}
                <div class="teach-mini-hint">${c.hint}</div>
              </button>
            `).join('')}
          </div>
          <div class="teach-footer">
            <button class="btn btn-primary btn-lg" id="teach-continue-btn">Got it, Let’s Practice →</button>
          </div>
        </div>
      `;
    }

    if (step.type === 'mcq') {
      return `
        <div class="quiz-step">
          <div class="step-label">Choose the Best Answer</div>
          <h2 class="quiz-prompt">${step.prompt}</h2>
          ${step.highlight ? `
            <div class="quiz-highlight-box">
              <span class="devanagari-lg">${step.highlight}</span>
              <button class="icon-btn speak-btn" data-speak="${step.speakText || step.highlight}" title="Pronounce">🔊</button>
            </div>
          ` : step.speakText ? `
            <div class="quiz-audio-row">
              <button class="btn btn-ghost btn-sm speak-btn" data-speak="${step.speakText}">🔊 Hear Pronunciation</button>
            </div>
          ` : ''}
          <div class="mcq-grid">
            ${session.mcqOrder.map(({ opt, origIdx }) => {
              let cls = 'mcq-option';
              if (session.answered) {
                if (origIdx === step.correct) cls += ' opt-correct';
                else if (origIdx === session.selectedOption) cls += ' opt-wrong';
              } else if (origIdx === session.selectedOption) {
                cls += ' opt-selected';
              }
              return `
                <button class="${cls}" data-orig-idx="${origIdx}" ${session.answered ? 'disabled' : ''}>
                  <span class="mcq-label">${opt.label}</span>
                  ${opt.sub ? `<span class="mcq-sub">${opt.sub}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (step.type === 'sandhi-split') {
      return `
        <div class="quiz-step">
          <div class="step-label">⚡ Sandhi Splitter</div>
          <h2 class="quiz-prompt">${step.prompt}</h2>
          <div class="sandhi-forge">
            <div class="sandhi-fused-word">${step.fusedWord}</div>
            ${showIast ? `<div class="sandhi-fused-iast">${step.fusedIast}</div>` : ''}
            <button class="btn btn-ghost btn-sm speak-btn" data-speak="${step.fusedWord}">🔊 Hear Fused Word</button>
          </div>
          <div class="mcq-grid">
            ${session.mcqOrder.map(({ opt, origIdx }) => {
              let cls = 'mcq-option sandhi-opt';
              if (session.answered) {
                if (origIdx === step.correct) cls += ' opt-correct';
                else if (origIdx === session.selectedOption) cls += ' opt-wrong';
              }
              return `
                <button class="${cls}" data-orig-idx="${origIdx}" ${session.answered ? 'disabled' : ''}>
                  <span class="mcq-label devanagari-md">${opt.label}</span>
                  ${opt.sub ? `<span class="mcq-sub">${opt.sub}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (step.type === 'matra-builder') {
      const previewChar = session.selectedMatra
        ? combineSyllable(step.baseConsonant, session.selectedMatra)
        : step.baseConsonant;

      return `
        <div class="quiz-step">
          <div class="step-label">🧩 Syllable (Mātrā) Builder</div>
          <h2 class="quiz-prompt">${step.prompt}</h2>
          <div class="matra-workshop">
            <div class="matra-slot">${step.baseConsonant}</div>
            <div class="matra-op">+</div>
            <div class="matra-slot slot-dashed">${session.selectedMatra || '?'}</div>
            <div class="matra-op">=</div>
            <div class="matra-result ${session.answered ? (session.isCorrect ? 'opt-correct' : 'opt-wrong') : ''}">
              ${previewChar}
            </div>
          </div>
          <div class="matra-choices">
            ${step.choices.map((c, idx) => `
              <button class="matra-btn ${session.selectedMatra === c.matra ? 'opt-selected' : ''}" data-matra-idx="${idx}" ${session.answered ? 'disabled' : ''}>
                <span class="matra-glyph">${c.label}</span>
              </button>
            `).join('')}
          </div>
          ${!session.answered ? `
            <div class="step-submit-row">
              <button class="btn btn-primary" id="check-matra-btn" ${!session.selectedMatra ? 'disabled' : ''}>Check Syllable</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (step.type === 'tile-builder') {
      return `
        <div class="quiz-step">
          <div class="step-label">🧱 Sentence / Anvaya Builder</div>
          <h2 class="quiz-prompt">${step.prompt}</h2>
          ${step.hint ? `<p class="quiz-hint">Hint: ${step.hint}</p>` : ''}

          <div class="tile-answer-tray ${session.answered ? (session.isCorrect ? 'opt-correct' : 'opt-wrong') : ''}">
            ${session.builtTiles.length === 0
              ? `<span class="tray-placeholder">Tap Sanskrit word tiles below in order...</span>`
              : session.builtTiles.map((t, i) => `
                  <button class="word-tile placed-tile" data-remove-idx="${i}" ${session.answered ? 'disabled' : ''}>${t.text}</button>
                `).join('')}
          </div>

          <div class="tile-pool">
            ${session.tilePool.map((t, i) => `
              <button class="word-tile ${t.used ? 'tile-used' : ''}" data-pool-idx="${i}" ${t.used || session.answered ? 'disabled' : ''}>
                ${t.text}
              </button>
            `).join('')}
          </div>

          ${!session.answered ? `
            <div class="step-submit-row">
              <button class="btn btn-ghost" id="clear-tiles-btn" ${session.builtTiles.length === 0 ? 'disabled' : ''}>Clear</button>
              <button class="btn btn-primary" id="check-tiles-btn" ${session.builtTiles.length !== step.answer.length ? 'disabled' : ''}>Check Order</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (step.type === 'match') {
      return `
        <div class="quiz-step">
          <div class="step-label">🔗 Match the Pairs</div>
          <h2 class="quiz-prompt">${step.prompt}</h2>
          <div class="match-columns">
            <div class="match-col">
              ${step.pairs.map((p, idx) => {
                const matched = session.matchedPairs.has(idx);
                const selected = session.matchLeftSelected === idx;
                return `
                  <button class="match-card devanagari-md ${matched ? 'matched' : ''} ${selected ? 'opt-selected' : ''}"
                    data-match-left="${idx}" ${matched ? 'disabled' : ''}>
                    ${p.left}
                  </button>
                `;
              }).join('')}
            </div>
            <div class="match-col">
              ${session.matchShuffledRight.map(item => {
                const matched = session.matchedPairs.has(item.idx);
                const wrongFlash = session.matchWrongFlash === item.idx;
                return `
                  <button class="match-card ${matched ? 'matched' : ''} ${wrongFlash ? 'opt-wrong' : ''}"
                    data-match-right="${item.idx}" ${matched ? 'disabled' : ''}>
                    ${item.text}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function gradeAnswer(isCorrect) {
    session.answered = true;
    session.isCorrect = isCorrect;
    if (isCorrect) {
      session.correctCount += 1;
      session.combo += 1;
      if (session.combo > session.maxCombo) session.maxCombo = session.combo;
      if (session.combo >= 3) session.bonusXp += 5;
      playChime('correct', state.settings.sound);
    } else {
      session.combo = 0;
      if (!state.settings.zenMode) session.hearts -= 1;
      playChime('wrong', state.settings.sound);
    }
    render();
  }

  function bindStepEvents(step) {
    container.querySelector('#lesson-exit-btn')?.addEventListener('click', () => {
      actions.navigate('journey');
    });

    container.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        speakSanskrit(btn.dataset.speak, state.settings.sound);
      });
    });

    container.querySelectorAll('[data-speak-slow]').forEach(btn => {
      btn.addEventListener('click', () => {
        speakSanskrit(btn.dataset.speakSlow, state.settings.sound, { slow: true });
      });
    });

    container.querySelector('#teach-continue-btn')?.addEventListener('click', () => {
      playChime('tap', state.settings.sound);
      session.stepIndex += 1;
      if (session.stepIndex < lesson.steps.length) initStepState();
      render();
    });

    container.querySelector('#next-step-btn')?.addEventListener('click', () => {
      playChime('tap', state.settings.sound);
      session.stepIndex += 1;
      if (session.stepIndex < lesson.steps.length) initStepState();
      render();
    });

    if ((step.type === 'mcq' || step.type === 'sandhi-split') && !session.answered) {
      container.querySelectorAll('.mcq-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const origIdx = Number(btn.dataset.origIdx);
          session.selectedOption = origIdx;
          gradeAnswer(origIdx === step.correct);
        });
      });
    }

    if (step.type === 'matra-builder' && !session.answered) {
      container.querySelectorAll('.matra-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const choice = step.choices[Number(btn.dataset.matraIdx)];
          session.selectedMatra = choice.matra;
          playChime('tap', state.settings.sound);
          const preview = combineSyllable(step.baseConsonant, choice.matra);
          speakSanskrit(preview, state.settings.sound);
          render();
        });
      });
      container.querySelector('#check-matra-btn')?.addEventListener('click', () => {
        const result = combineSyllable(step.baseConsonant, session.selectedMatra);
        gradeAnswer(result === step.targetResult);
      });
    }

    if (step.type === 'tile-builder' && !session.answered) {
      container.querySelectorAll('[data-pool-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.poolIdx);
          const tile = session.tilePool[idx];
          if (!tile.used) {
            tile.used = true;
            session.builtTiles.push({ poolIdx: idx, text: tile.text });
            playChime('tap', state.settings.sound);
            speakSanskrit(tile.text, state.settings.sound);
            render();
          }
        });
      });
      container.querySelectorAll('[data-remove-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.removeIdx);
          const removed = session.builtTiles.splice(idx, 1)[0];
          if (removed) session.tilePool[removed.poolIdx].used = false;
          playChime('tap', state.settings.sound);
          render();
        });
      });
      container.querySelector('#clear-tiles-btn')?.addEventListener('click', () => {
        session.builtTiles = [];
        session.tilePool.forEach(t => { t.used = false; });
        render();
      });
      container.querySelector('#check-tiles-btn')?.addEventListener('click', () => {
        const userSeq = session.builtTiles.map(t => t.text);
        const ok = userSeq.length === step.answer.length && userSeq.every((w, i) => w === step.answer[i]);
        gradeAnswer(ok);
      });
    }

    if (step.type === 'match' && !session.answered) {
      container.querySelectorAll('[data-match-left]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.matchLeft);
          session.matchLeftSelected = idx;
          session.matchWrongFlash = null;
          playChime('tap', state.settings.sound);
          speakSanskrit(step.pairs[idx].left, state.settings.sound);
          render();
        });
      });
      container.querySelectorAll('[data-match-right]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (session.matchLeftSelected === null) return;
          const rightIdx = Number(btn.dataset.matchRight);
          if (rightIdx === session.matchLeftSelected) {
            session.matchedPairs.add(rightIdx);
            session.matchLeftSelected = null;
            playChime('correct', state.settings.sound);
            if (session.matchedPairs.size === step.pairs.length) {
              gradeAnswer(true);
            } else {
              render();
            }
          } else {
            session.matchWrongFlash = rightIdx;
            session.combo = 0;
            if (!state.settings.zenMode) session.hearts -= 1;
            playChime('wrong', state.settings.sound);
            render();
            setTimeout(() => {
              session.matchWrongFlash = null;
              render();
            }, 600);
          }
        });
      });
    }
  }

  function renderOutOfHearts() {
    container.innerHTML = `
      <div class="lesson-complete card">
        <div class="complete-emoji">🪷</div>
        <h2>Take a Breath, Sādhaka!</h2>
        <p class="complete-sub">You ran out of hearts for this attempt — every master stumbles while learning a sacred language.</p>
        <div class="complete-actions">
          <button class="btn btn-primary btn-lg" id="retry-lesson-btn">Try Again (Full Hearts)</button>
          <button class="btn btn-ghost" id="enable-zen-btn">Switch to Zen Mode (Unlimited Hearts)</button>
          <button class="btn btn-ghost" id="back-journey-btn">Back to Journey</button>
        </div>
      </div>
    `;
    container.querySelector('#retry-lesson-btn').addEventListener('click', () => {
      startLessonSession(container, lessonId, state, actions);
    });
    container.querySelector('#enable-zen-btn').addEventListener('click', () => {
      actions.updateSetting('zenMode', true);
      startLessonSession(container, lessonId, state, actions);
    });
    container.querySelector('#back-journey-btn').addEventListener('click', () => {
      actions.navigate('journey');
    });
  }

  function renderCompleteScreen() {
    const accuracy = session.totalGraded > 0
      ? Math.round((session.correctCount / session.totalGraded) * 100)
      : 100;
    const stars = accuracy === 100 ? 3 : accuracy >= 75 ? 2 : 1;
    const totalXpEarned = lesson.xp + session.bonusXp;

    playChime('complete', state.settings.sound);
    const unlockedBadges = actions.completeLesson({
      lessonId: lesson.id,
      moduleId: mod.id,
      xp: totalXpEarned,
      accuracy,
      stars,
      maxCombo: session.maxCombo
    });

    container.innerHTML = `
      <div class="lesson-complete card">
        <div class="complete-emoji">🪔</div>
        <div class="pill pill-sage">Lesson Mastered!</div>
        <h2 class="complete-title">Śubham Astu!</h2>
        <p class="complete-sub">You completed <strong>${lesson.title}</strong></p>

        <div class="complete-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>

        <div class="complete-stats">
          <div class="c-stat">
            <span class="c-stat-val">+${totalXpEarned} XP</span>
            <span class="c-stat-lbl">Experience Earned</span>
          </div>
          <div class="c-stat">
            <span class="c-stat-val">${accuracy}%</span>
            <span class="c-stat-lbl">Accuracy</span>
          </div>
          <div class="c-stat">
            <span class="c-stat-val">${session.maxCombo}x</span>
            <span class="c-stat-lbl">Best Combo</span>
          </div>
        </div>

        ${unlockedBadges.length > 0 ? `
          <div class="unlocked-badges-box">
            <div class="ub-title">🎉 New Mudrā Badge Unlocked!</div>
            <div class="ub-list">
              ${unlockedBadges.map(b => `<span class="ub-pill">${b.icon} ${b.name} (${b.sanskrit})</span>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="complete-actions">
          <button class="btn btn-primary btn-lg" id="finish-to-journey">Continue Journey →</button>
          <button class="btn btn-ghost" id="replay-lesson">Practice Again</button>
        </div>
      </div>
    `;

    container.querySelector('#finish-to-journey').addEventListener('click', () => {
      actions.navigate('journey');
    });
    container.querySelector('#replay-lesson').addEventListener('click', () => {
      startLessonSession(container, lessonId, state, actions);
    });
  }

  render();
}
