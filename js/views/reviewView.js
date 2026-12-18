// Spaced-Repetition Flashcard Lab (Abhyāsa)
import { CURRICULUM } from '../data/curriculum.js';
import { speakSanskrit, playChime } from '../audio.js';
import { initSegmentedBar, positionSubtabSlider, swapPanelSmoothly } from '../ui/components.js';

let selectedDeck = 'unlocked'; // 'unlocked' | 'all' | 'mod-1' ...
let cardIndex = 0;
let isFlipped = false;

function getDeckCards(state) {
  // Collect unlocked modules (Module 1 is always unlocked)
  const unlockedModIds = new Set(['mod-1']);
  CURRICULUM.forEach((mod, idx) => {
    const hasProgress = mod.lessons.some(l => state.completedLessons[l.id]);
    if (hasProgress) {
      unlockedModIds.add(mod.id);
      if (CURRICULUM[idx + 1]) unlockedModIds.add(CURRICULUM[idx + 1].id);
    }
  });

  const cards = [];
  CURRICULUM.forEach(mod => {
    const include =
      selectedDeck === 'all' ||
      selectedDeck === mod.id ||
      (selectedDeck === 'unlocked' && unlockedModIds.has(mod.id));
    if (include) {
      mod.flashcards.forEach((fc, idx) => {
        const key = `${mod.id}-fc-${idx}`;
        const level = state.flashcardMastery[key] || 0;
        cards.push({ ...fc, key, modNum: mod.number, modTitle: mod.title, level });
      });
    }
  });

  // Sort lower-mastery cards first for gentle spaced repetition!
  cards.sort((a, b) => a.level - b.level);

  if (cardIndex >= cards.length) cardIndex = 0;
  return {
    cards,
    current: cards[cardIndex],
    masteredCount: cards.filter(c => c.level >= 2).length
  };
}

function renderReviewArenaHtml(cards) {
  const current = cards[cardIndex];
  if (!current) {
    return `<div class="card empty-card">No flashcards in this deck yet.</div>`;
  }
  return `
    <div class="flashcard-arena">
      <div class="fc-progress-text">Card ${cardIndex + 1} of ${cards.length} · Module ${current.modNum}: ${current.modTitle}</div>

      <div class="flashcard-scene">
        <div class="flashcard ${isFlipped ? 'flipped' : ''}" id="active-flashcard" role="button" tabindex="0">
          <div class="fc-face fc-front card">
            <div class="fc-tag">${current.sub}</div>
            <div class="fc-devanagari">${current.front}</div>
            <div class="fc-front-actions">
              <button class="btn btn-ghost btn-sm" id="fc-speak-btn">🔊 Listen</button>
            </div>
            <div class="fc-tap-hint">Click card (or press Space) to reveal meaning</div>
          </div>

          <div class="fc-face fc-back card">
            <div class="fc-tag">Answer · ${current.sub}</div>
            <div class="fc-back-dev">${current.front}</div>
            <div class="fc-answer">${current.back}</div>
            <p class="fc-detail">${current.detail}</p>
          </div>
        </div>
      </div>

      <div class="fc-rating-row">
        ${!isFlipped
          ? `<button class="btn btn-primary btn-lg" id="fc-flip-btn">Reveal Answer</button>`
          : `
            <button class="btn btn-err-soft" data-rate="again">Again (Reset)</button>
            <button class="btn btn-ghost" data-rate="good">Good (+5 XP)</button>
            <button class="btn btn-sage" data-rate="easy">Mastered! (+8 XP)</button>
          `}
      </div>
    </div>
  `;
}

export function renderReviewView(container, state, actions) {
  const { cards, masteredCount } = getDeckCards(state);

  container.innerHTML = `
    <section class="view-header">
      <div>
        <div class="view-eyebrow"><span class="devanagari-inline">अभ्यासः</span><span class="eyebrow-sep">/</span><span>Spaced Repetition</span></div>
        <h1 class="view-title">Flashcard Abhyāsa Lab</h1>
        <p class="view-sub">Lock Devanagari characters, Vibhakti cases, Sandhi rules, and Purāṇa vocabulary into long-term memory.</p>
      </div>
      <div class="review-counter-pill" id="review-counter-pill">
        <span>🎴 Reviewed: <strong>${state.flashcardsReviewed}</strong></span>
        <span>·</span>
        <span>Mastered in deck: <strong>${masteredCount}/${cards.length}</strong></span>
      </div>
    </section>

    <div class="deck-filter-bar segmented-tabs segmented-sm" id="review-deck-bar" role="tablist" aria-label="Flashcard deck filter">
      <span class="subtab-slider" aria-hidden="true"></span>
      <button class="subtab-btn ${selectedDeck === 'unlocked' ? 'active' : ''}" role="tab" aria-selected="${selectedDeck === 'unlocked'}" data-deck="unlocked">My Unlocked Deck</button>
      <button class="subtab-btn ${selectedDeck === 'all' ? 'active' : ''}" role="tab" aria-selected="${selectedDeck === 'all'}" data-deck="all">All Modules (${CURRICULUM.reduce((s, m) => s + m.flashcards.length, 0)})</button>
      ${CURRICULUM.map(m => `
        <button class="subtab-btn ${selectedDeck === m.id ? 'active' : ''}" role="tab" aria-selected="${selectedDeck === m.id}" data-deck="${m.id}">Mod ${m.number}: ${m.icon}</button>
      `).join('')}
    </div>

    <div class="mode-panel" id="review-arena-mount">
      ${renderReviewArenaHtml(cards)}
    </div>
  `;

  const deckBar = container.querySelector('#review-deck-bar');
  const mount = container.querySelector('#review-arena-mount');
  const counterPill = container.querySelector('#review-counter-pill');
  if (deckBar) initSegmentedBar(deckBar);

  const updateCounterPill = (deckCards, deckMastered) => {
    if (!counterPill) return;
    counterPill.innerHTML = `
      <span>🎴 Reviewed: <strong>${state.flashcardsReviewed}</strong></span>
      <span>·</span>
      <span>Mastered in deck: <strong>${deckMastered}/${deckCards.length}</strong></span>
    `;
  };

  const bindArenaEvents = () => {
    const deckData = getDeckCards(state);
    const current = deckData.current;
    if (!current) return;

    mount.querySelector('#fc-speak-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      speakSanskrit(current.front, state.settings.sound);
    });

    const flip = () => {
      isFlipped = !isFlipped;
      playChime('tap', state.settings.sound);
      const nextData = getDeckCards(state);
      mount.innerHTML = renderReviewArenaHtml(nextData.cards);
      bindArenaEvents();
    };

    mount.querySelector('#active-flashcard')?.addEventListener('click', flip);
    mount.querySelector('#fc-flip-btn')?.addEventListener('click', flip);

    mount.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rate = btn.dataset.rate;
        const delta = rate === 'again' ? 0 : rate === 'good' ? 1 : 2;
        const xpGain = rate === 'again' ? 0 : rate === 'good' ? 5 : 8;
        playChime(rate === 'again' ? 'tap' : 'correct', state.settings.sound);
        actions.rateFlashcard(current.key, delta, xpGain);
        isFlipped = false;
        cardIndex = (cardIndex + 1) % deckData.cards.length;
        const nextData = getDeckCards(state);
        updateCounterPill(nextData.cards, nextData.masteredCount);
        swapPanelSmoothly(
          mount,
          () => renderReviewArenaHtml(nextData.cards),
          bindArenaEvents,
          1
        );
      });
    });
  };

  if (mount) bindArenaEvents();

  const deckBtns = Array.from(container.querySelectorAll('[data-deck]'));
  deckBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const nextDeck = btn.dataset.deck;
      if (nextDeck === selectedDeck) return;
      const prevIdx = deckBtns.findIndex(b => b.dataset.deck === selectedDeck);
      const dir = idx >= prevIdx ? 1 : -1;
      selectedDeck = nextDeck;
      cardIndex = 0;
      isFlipped = false;
      playChime('tap', state.settings.sound);
      deckBtns.forEach(b => {
        const isAct = b.dataset.deck === selectedDeck;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      positionSubtabSlider(deckBar, true);
      const nextData = getDeckCards(state);
      updateCounterPill(nextData.cards, nextData.masteredCount);
      if (mount) {
        swapPanelSmoothly(
          mount,
          () => renderReviewArenaHtml(nextData.cards),
          bindArenaEvents,
          dir
        );
      }
    });
  });
}
