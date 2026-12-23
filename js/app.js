// Main Application Controller, Persistence & Gamification Engine
import { CURRICULUM } from './data/curriculum.js';
import { BADGES, getRankForXp } from './data/badges.js';
import { SHLOKAS } from './data/shlokas.js';
import { renderHomeView } from './views/homeView.js';
import { renderJourneyView } from './views/journeyView.js';
import { startLessonSession } from './views/lessonRunner.js';
import { renderScriptLabView } from './views/scriptLabView.js';
import { renderWordsView } from './views/wordsView.js';
import { renderShlokaView, renderStudyShlokasView, openShlokaTarget, getSelectedShlokaInfo, getShlokaRouteState, getViewForShlokaId } from './views/shlokaView.js';
import { renderReviewView } from './views/reviewView.js';
import { renderProfileView } from './views/profileView.js';
import { renderPreferencesView, getActivePrefsTab, setActivePrefsTab } from './views/preferencesView.js';
import { renderGranthaDrawer } from './views/granthaDrawer.js';
import { configureAudioPrefs, preloadAudioManifest, stopSanskritAudio, isSanskritPlaying, onAudioStateChange, playChime } from './audio.js';
import { ICONS } from './icons.js';
import { applyMotionPreference, applyLogoMotionPreference, replayLogoDraw, initSegmentedBar, positionSubtabSlider } from './ui/components.js';
import { applyBackdropPreference } from './ui/backdrops.js';
import {
  PROFILE_COLORS,
  loadProfilesMeta,
  saveProfilesMeta,
  getProfileStateKey,
  getProfileSummary,
  getInitials,
  escapeHtml
} from './ui/profiles.js';

const VISUAL_SETTING_KEYS = [
  'uiStyle', 'theme', 'layout', 'typography', 'motion', 'motionCustom',
  'logoMotion', 'backdrop', 'backdropBlurEnabled', 'backdropBlurPx', 'darkMode'
];

function extractVisualSettings(settingsObj = {}) {
  const out = {};
  for (const k of VISUAL_SETTING_KEYS) {
    if (settingsObj[k] !== undefined) out[k] = settingsObj[k];
  }
  return out;
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function defaultState() {
  const today = todayKey();
  return {
    xp: 0,
    dailyXp: 0,
    dailyGoal: 50,
    streak: 1,
    lastStudyDate: today,
    dailyCheckInDate: null,
    dailyChantDates: [],
    dailyChants: { date: today, keys: [], count: 0 },
    totalChants: 0,
    todayStudySeconds: 0,
    totalStudySeconds: 0,
    timeXpMinutesAwardedToday: 0,
    completedLessons: {},
    masteredShlokas: {},
    flashcardMastery: {},
    flashcardsReviewed: 0,
    badges: [],
    designSystemVersion: 7,
    settings: {
      showIast: true,
      pronStyle: 'easy',
      sound: true,
      voice: 'scholar-male',
      chantStyle: 'anushtubh',
      tanpura: false,
      slowAudio: false,
      zenMode: false,
      uiStyle: 'editorial',
      theme: 'akasa',
      layout: 'trail',
      typography: 'humanist',
      motion: 'slide',
      motionCustom: null,
      logoMotion: 'draw',
      backdrop: 'chola-darasuram',
      backdropBlurEnabled: true,
      backdropBlurPx: 7,
      darkMode: false,
      unlockAll: false
    }
  };
}

function loadStateForProfile(profileId, seedVisuals = null) {
  try {
    const raw = localStorage.getItem(getProfileStateKey(profileId));
    if (!raw) {
      const fresh = defaultState();
      if (seedVisuals) fresh.settings = { ...fresh.settings, ...seedVisuals };
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const today = todayKey();
    const merged = {
      ...defaultState(),
      ...parsed,
      dailyChantDates: Array.isArray(parsed.dailyChantDates) ? parsed.dailyChantDates : [],
      dailyChants: parsed.dailyChants && parsed.dailyChants.date === today
        ? {
            date: today,
            keys: Array.isArray(parsed.dailyChants.keys) ? parsed.dailyChants.keys : [],
            count: Number(parsed.dailyChants.count) || 0
          }
        : { date: today, keys: [], count: 0 },
      settings: { ...defaultState().settings, ...(parsed.settings || {}) }
    };
    // Upgrade existing sessions to Ākāśa & Yantra Design System v2 (preserving all user progress)
    if (!parsed.designSystemVersion || parsed.designSystemVersion < 2) {
      merged.settings.theme = 'akasa';
      merged.designSystemVersion = 2;
    }
    // Upgrade motion default to Directional Slide (v3/v4: 150ms Classic Ease)
    if (!parsed.designSystemVersion || parsed.designSystemVersion < 4) {
      merged.settings.motion = 'slide';
      merged.settings.motionCustom = null;
      merged.designSystemVersion = 4;
    }
    // Upgrade logo motion default to Lekhana Draw (v5)
    if (!parsed.designSystemVersion || parsed.designSystemVersion < 5) {
      merged.settings.logoMotion = 'draw';
      merged.designSystemVersion = 5;
    }
    // Upgrade mantra recitation default to True Sanskrit Śloka Chant (v6)
    if (!parsed.designSystemVersion || parsed.designSystemVersion < 6) {
      merged.settings.chantStyle = 'anushtubh';
      merged.settings.tanpura = false;
      merged.designSystemVersion = 6;
    }
    // Upgrade shell to Editorial Spatial (v7) while preserving all user progress & audio settings
    if (!parsed.designSystemVersion || parsed.designSystemVersion < 7) {
      merged.settings.uiStyle = 'editorial';
      merged.designSystemVersion = 7;
    }
    // Handle daily rollover
    if (merged.lastStudyDate !== today) {
      const prev = new Date(merged.lastStudyDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      if (diffDays > 1) {
        merged.streak = 0; // Resets to 1 upon today's first chant/activity check-in
      }
      merged.dailyXp = 0;
      merged.todayStudySeconds = 0;
      merged.timeXpMinutesAwardedToday = 0;
      merged.dailyChants = { date: today, keys: [], count: 0 };
      merged.lastStudyDate = today;
    }
    return merged;
  } catch {
    return defaultState();
  }
}

let profilesMeta = loadProfilesMeta();
let state = loadStateForProfile(profilesMeta.activeId);
let currentView = 'home';
let activeLessonId = null;

const LAST_ROUTE_KEY = 'sanskrit_gurukula_last_route_v1';
const VALID_VIEWS = new Set(['home', 'journey', 'script', 'words', 'shlokas', 'verses', 'review', 'profile', 'preferences', 'lesson']);

function formatRouteHash() {
  if (currentView === 'lesson' && activeLessonId) {
    return `#lesson/${encodeURIComponent(activeLessonId)}`;
  }
  if (currentView === 'shlokas') {
    const r = getShlokaRouteState('shlokas');
    return `#shlokas/${encodeURIComponent(r.shlokaId)}/${r.verseNum}/${r.mode}`;
  }
  if (currentView === 'verses') {
    const r = getShlokaRouteState('verses');
    return `#verses/${encodeURIComponent(r.shlokaId)}`;
  }
  if (currentView === 'preferences') {
    return `#preferences/${getActivePrefsTab()}`;
  }
  const safeView = VALID_VIEWS.has(currentView) && currentView !== 'lesson' ? currentView : 'home';
  return `#${safeView}`;
}

function syncUrlRoute() {
  const hash = formatRouteHash();
  try {
    localStorage.setItem(LAST_ROUTE_KEY, hash);
    if (window.location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
  } catch {}
}

function restoreRouteFromHashOrStorage(rawHash = window.location.hash) {
  let candidate = String(rawHash || '').trim();
  if (!candidate || candidate === '#') {
    try {
      candidate = localStorage.getItem(LAST_ROUTE_KEY) || '';
    } catch {
      candidate = '';
    }
  }
  const clean = candidate.replace(/^#\/?/, '');
  if (!clean) return;
  const parts = clean.split('/').map(s => decodeURIComponent(s));
  const view = parts[0];
  if (!VALID_VIEWS.has(view)) return;

  if (view === 'lesson') {
    const lessonId = parts[1];
    const exists = lessonId && CURRICULUM.some(m => m.lessons.some(l => l.id === lessonId));
    if (exists) {
      currentView = 'lesson';
      activeLessonId = lessonId;
    } else {
      currentView = 'journey';
      activeLessonId = null;
    }
    return;
  }

  currentView = view;
  activeLessonId = null;
  if (view === 'shlokas' && parts[1]) {
    if (getViewForShlokaId(parts[1]) === 'verses') {
      currentView = 'verses';
      openShlokaTarget(parts[1], 1, 'study', { silent: true });
    } else {
      openShlokaTarget(parts[1], parts[2] || 1, parts[3] || 'study', { silent: true });
    }
  } else if (view === 'verses' && parts[1]) {
    openShlokaTarget(parts[1], 1, 'study', { silent: true });
  } else if (view === 'preferences' && parts[1]) {
    setActivePrefsTab(parts[1]);
  }
}

function getActiveProfile() {
  return profilesMeta.profiles.find(p => p.id === profilesMeta.activeId) || profilesMeta.profiles[0];
}

function saveState() {
  try {
    localStorage.setItem(getProfileStateKey(profilesMeta.activeId), JSON.stringify(state));
    saveProfilesMeta(profilesMeta);
  } catch {}
}

function applyTheme() {
  const activeTheme = state.settings.darkMode ? 'akasa-dark' : (state.settings.theme || 'akasa');
  const activeLayout = state.settings.layout || 'trail';
  const activeType = state.settings.typography || 'humanist';
  document.documentElement.setAttribute('data-theme', activeTheme);
  document.documentElement.setAttribute('data-ui', state.settings.uiStyle || 'editorial');
  document.documentElement.setAttribute('data-layout', activeLayout);
  document.documentElement.setAttribute('data-typography', activeType);
  applyMotionPreference(state.settings.motion || 'slide', state.settings.motionCustom || null);
  applyLogoMotionPreference(state.settings.logoMotion || 'draw');
  applyBackdropPreference({
    backdrop: state.settings.backdrop || 'chola-darasuram',
    backdropBlurEnabled: state.settings.backdropBlurEnabled !== false,
    backdropBlurPx: state.settings.backdropBlurPx ?? 7
  });
  configureAudioPrefs({
    voice: state.settings.voice,
    slow: state.settings.slowAudio,
    chantStyle: state.settings.chantStyle || 'anushtubh',
    tanpura: Boolean(state.settings.tanpura)
  });

  const isDarkSurface = Boolean(
    state.settings.darkMode ||
    activeTheme === 'tamrapatra' ||
    activeTheme === 'akasa-dark' ||
    activeTheme === 'dark' ||
    activeTheme === 'indigo'
  );
  const themeColor = activeTheme === 'tamrapatra'
    ? '#160F0A'
    : (state.settings.darkMode ? '#110F0D' : '#F3EEE6');
  document.getElementById('meta-theme-color')?.setAttribute('content', themeColor);
  try {
    window.webkit?.messageHandlers?.themeChanged?.postMessage({ dark: isDarkSurface, color: themeColor });
    window.AndroidBridge?.onThemeChanged?.(isDarkSurface, themeColor);
  } catch {}
}

function awardBadges({ accuracy = 0, maxCombo = 0 } = {}) {
  const newlyUnlocked = [];
  const grant = (id) => {
    if (!state.badges.includes(id)) {
      state.badges.push(id);
      const b = BADGES.find(x => x.id === id);
      if (b) newlyUnlocked.push(b);
    }
  };

  if (Object.keys(state.completedLessons).length >= 1) grant('first-lesson');
  if (accuracy === 100) grant('perfect-score');
  if (maxCombo >= 5) grant('combo-5');
  if (Object.keys(state.masteredShlokas).length >= 1) grant('shloka-scholar');
  if (state.flashcardsReviewed >= 15) grant('flashcard-devotee');

  // Module completion badges
  const isModDone = (modId) => {
    const mod = CURRICULUM.find(m => m.id === modId);
    return mod && mod.lessons.every(l => Boolean(state.completedLessons[l.id]));
  };

  if (isModDone('mod-1')) grant('vowel-master');
  if (isModDone('mod-2') && isModDone('mod-3')) grant('script-scribe');
  if (isModDone('mod-4')) grant('sentence-weaver');
  if (isModDone('mod-5')) grant('case-detective');
  if (isModDone('mod-6')) grant('story-listener');
  if (isModDone('mod-7')) grant('sandhi-breaker');
  if (isModDone('mod-8')) grant('purana-reader');

  return newlyUnlocked;
}

function ensureDailyRollover() {
  const today = todayKey();
  if (state.lastStudyDate !== today) {
    const prev = new Date(state.lastStudyDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays > 1) {
      state.streak = 0;
    }
    state.dailyXp = 0;
    state.todayStudySeconds = 0;
    state.timeXpMinutesAwardedToday = 0;
    state.dailyChants = { date: today, keys: [], count: 0 };
    state.lastStudyDate = today;
  }
  if (!state.dailyChants || state.dailyChants.date !== today) {
    state.dailyChants = { date: today, keys: [], count: 0 };
  }
  if (!Array.isArray(state.dailyChantDates)) {
    state.dailyChantDates = [];
  }
  return today;
}

// Counts today as logged in (updates daily streak + optional daily check-in bonus)
function markDailyLoggedIn({ grantCheckInBonus = false } = {}) {
  const today = ensureDailyRollover();
  if (state.dailyCheckInDate === today) {
    return { checkedInNow: false, bonusXp: 0 };
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = `${yesterdayDate.getFullYear()}-${String(yesterdayDate.getMonth() + 1).padStart(2, '0')}-${String(yesterdayDate.getDate()).padStart(2, '0')}`;

  if (state.dailyCheckInDate === yesterday || state.dailyChantDates.includes(yesterday)) {
    state.streak = Math.max(1, (state.streak || 0) + 1);
  } else {
    state.streak = Math.max(1, state.streak || 1);
  }

  state.dailyCheckInDate = today;
  if (!state.dailyChantDates.includes(today)) {
    state.dailyChantDates.push(today);
    if (state.dailyChantDates.length > 60) {
      state.dailyChantDates = state.dailyChantDates.slice(-60);
    }
  }

  let bonusXp = 0;
  if (grantCheckInBonus) {
    bonusXp = 15;
    state.xp += bonusXp;
    state.dailyXp += bonusXp;
  }
  return { checkedInNow: true, bonusXp };
}

function formatStudyTimeShort(totalSeconds) {
  const secs = Math.max(0, Math.floor(totalSeconds || 0));
  const mins = Math.floor(secs / 60);
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
  }
  if (mins >= 1) return `${mins}m`;
  return `${secs}s`;
}

function showToast(msg) {
  const toastEl = document.getElementById('toast-container');
  if (!toastEl) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  toastEl.appendChild(el);
  setTimeout(() => el.classList.add('show'), 20);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

const actions = {
  navigate(view) {
    stopSanskritAudio();
    const changed = currentView !== view || activeLessonId !== null;
    currentView = view;
    activeLessonId = null;
    renderApp({ animateNav: changed });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  startLesson(lessonId) {
    currentView = 'lesson';
    activeLessonId = lessonId;
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  completeLesson({ lessonId, xp, accuracy, stars, maxCombo }) {
    const prev = state.completedLessons[lessonId];
    const isFirstTime = !prev;
    const earnedXp = isFirstTime ? xp : Math.round(xp * 0.4); // Replay still grants practice XP

    state.xp += earnedXp;
    state.dailyXp += earnedXp;
    markDailyLoggedIn();
    state.completedLessons[lessonId] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      bestAccuracy: prev ? Math.max(prev.bestAccuracy, accuracy) : accuracy,
      completedAt: new Date().toISOString()
    };

    const unlocked = awardBadges({ accuracy, maxCombo });
    saveState();
    renderHeaderHud();
    return unlocked;
  },

  masterShloka(shlokaId, xpReward) {
    if (state.masteredShlokas[shlokaId]) return;
    state.masteredShlokas[shlokaId] = true;
    state.xp += xpReward;
    state.dailyXp += xpReward;
    markDailyLoggedIn();
    const unlocked = awardBadges();
    saveState();
    showToast(`✨ Shloka Mastered! +${xpReward} XP`);
    if (unlocked.length > 0) {
      showToast(`🎉 Unlocked Mudrā: ${unlocked[0].icon} ${unlocked[0].name}`);
    }
    renderApp();
  },

  unmasterShloka(shlokaId, xpReward = 0) {
    if (!state.masteredShlokas[shlokaId]) return;
    delete state.masteredShlokas[shlokaId];
    const delta = Number(xpReward) || 0;
    if (delta > 0) {
      state.xp = Math.max(0, (state.xp || 0) - delta);
      state.dailyXp = Math.max(0, (state.dailyXp || 0) - delta);
    }
    saveState();
    showToast(delta > 0 ? `Unmarked as mastered (−${delta} XP)` : 'Unmarked as mastered');
    renderApp();
  },

  recordShlokaChant({ shlokaId, verseKey, verseLabel = '', title = '' } = {}) {
    const today = ensureDailyRollover();
    const key = `${shlokaId || 'shloka'}:${verseKey || '1'}`;

    // Playing a shloka counts as logging in for today (+15 XP daily check-in bonus)
    const { checkedInNow, bonusXp } = markDailyLoggedIn({ grantCheckInBonus: true });

    let chantXp = 0;
    const isNewToday = !state.dailyChants.keys.includes(key);
    if (isNewToday) {
      state.dailyChants.keys.push(key);
      state.dailyChants.count = state.dailyChants.keys.length;
      chantXp = 5;
      state.xp += chantXp;
      state.dailyXp += chantXp;
    }
    state.totalChants = (state.totalChants || 0) + 1;
    saveState();
    renderHeaderHud();

    const totalEarned = bonusXp + chantXp;
    const labelText = verseLabel ? `Verse ${verseLabel}` : (title || 'Shloka');
    if (checkedInNow && chantXp > 0) {
      showToast(`Daily Chant Logged · +${totalEarned} XP (+${bonusXp} daily check-in, +${chantXp} ${labelText})`);
    } else if (checkedInNow) {
      showToast(`Daily Chant Logged · +${bonusXp} XP`);
    } else if (chantXp > 0) {
      showToast(`Chanted ${labelText} · +${chantXp} XP`);
    }
    return { checkedInNow, totalEarned, isNewToday, today };
  },

  rateFlashcard(cardKey, newLevelDelta, xpGain) {
    const currentLvl = state.flashcardMastery[cardKey] || 0;
    state.flashcardMastery[cardKey] = newLevelDelta === 0 ? 0 : Math.min(5, currentLvl + newLevelDelta);
    state.flashcardsReviewed += 1;
    state.xp += xpGain;
    state.dailyXp += xpGain;
    markDailyLoggedIn();
    const unlocked = awardBadges();
    saveState();
    renderHeaderHud();
    if (unlocked.length > 0) {
      showToast(`🎉 Unlocked Mudrā: ${unlocked[0].icon} ${unlocked[0].name}`);
    }
  },

  updateSetting(key, value, { skipRender = false } = {}) {
    state.settings[key] = value;
    if (key === 'motion') {
      state.settings.motionCustom = null;
    }
    saveState();
    applyTheme();
    if (!skipRender) {
      renderApp();
    } else if (key === 'pronStyle') {
      renderGranthaDrawer(document.getElementById('grantha-drawer'), state);
    }
  },

  getProfilesMeta() {
    return {
      activeId: profilesMeta.activeId,
      activeProfile: getActiveProfile(),
      profiles: profilesMeta.profiles.map(p => ({
        ...p,
        summary: getProfileSummary(p.id, p.id === profilesMeta.activeId ? state : null)
      }))
    };
  },

  switchProfile(profileId) {
    const target = profilesMeta.profiles.find(p => p.id === profileId);
    if (!target || target.id === profilesMeta.activeId) return;
    const seedVisuals = extractVisualSettings(state.settings);
    saveState();
    stopSanskritAudio();
    if (currentView === 'lesson') {
      activeLessonId = null;
      currentView = 'journey';
    }
    profilesMeta.activeId = target.id;
    saveProfilesMeta(profilesMeta);
    state = loadStateForProfile(target.id, seedVisuals);
    saveState();
    applyTheme();
    closeSidebarPlayerPopover();
    renderApp();
    const { current: rank } = getRankForXp(state.xp);
    showToast(`Switched to ${target.name} · ${state.xp} XP (${rank.iast})`);
  },

  renameProfile(profileId, newName) {
    const cleaned = String(newName || '').trim().slice(0, 24);
    if (!cleaned) return false;
    const target = profilesMeta.profiles.find(p => p.id === profileId);
    if (!target) return false;
    target.name = cleaned;
    saveProfilesMeta(profilesMeta);
    renderHeaderHud();
    if (currentView === 'profile') renderApp();
    showToast(`Renamed learner to ${cleaned}`);
    return true;
  },

  addProfile(name = '') {
    if (profilesMeta.profiles.length >= 6) return null;
    const usedColors = new Set(profilesMeta.profiles.map(p => p.color));
    const color = PROFILE_COLORS.find(c => !usedColors.has(c))
      || PROFILE_COLORS[profilesMeta.profiles.length % PROFILE_COLORS.length];
    const nextNum = profilesMeta.profiles.length + 1;
    const label = String(name || `Learner ${nextNum}`).trim().slice(0, 24) || `Learner ${nextNum}`;
    const newProfile = {
      id: `learner-${Date.now().toString(36)}`,
      name: label,
      color,
      createdAt: Date.now()
    };
    profilesMeta.profiles.push(newProfile);
    saveProfilesMeta(profilesMeta);
    actions.switchProfile(newProfile.id);
    return newProfile;
  },

  deleteProfile(profileId) {
    if (profilesMeta.profiles.length <= 1) return false;
    const idx = profilesMeta.profiles.findIndex(p => p.id === profileId);
    if (idx === -1) return false;
    const [removed] = profilesMeta.profiles.splice(idx, 1);
    try {
      localStorage.removeItem(getProfileStateKey(profileId));
    } catch {}
    if (profilesMeta.activeId === profileId) {
      const fallback = profilesMeta.profiles[0];
      profilesMeta.activeId = fallback.id;
      saveProfilesMeta(profilesMeta);
      state = loadStateForProfile(fallback.id, extractVisualSettings(state.settings));
      saveState();
      applyTheme();
    } else {
      saveProfilesMeta(profilesMeta);
    }
    closeSidebarPlayerPopover();
    renderApp();
    showToast(`Removed ${removed.name}`);
    return true;
  },

  resetProgress() {
    const active = getActiveProfile();
    const keepVisuals = extractVisualSettings(state.settings);
    state = defaultState();
    state.settings = { ...state.settings, ...keepVisuals };
    saveState();
    applyTheme();
    currentView = 'journey';
    showToast(`Reset progress for ${active.name}.`);
    renderApp();
  }
};

let sidebarPopoverEl = null;

function closeSidebarPlayerPopover() {
  if (sidebarPopoverEl) {
    sidebarPopoverEl.classList.remove('open');
    sidebarPopoverEl.hidden = true;
  }
  const btn = document.getElementById('sidebar-player-btn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function renderSidebarPlayerPopover(anchorBtn) {
  if (!sidebarPopoverEl) {
    sidebarPopoverEl = document.createElement('div');
    sidebarPopoverEl.className = 'sidebar-player-popover';
    sidebarPopoverEl.id = 'sidebar-player-popover';
    sidebarPopoverEl.setAttribute('role', 'dialog');
    sidebarPopoverEl.setAttribute('aria-label', 'Switch Learner');
    sidebarPopoverEl.hidden = true;
    document.body.appendChild(sidebarPopoverEl);

    document.addEventListener('click', (e) => {
      if (!sidebarPopoverEl || sidebarPopoverEl.hidden) return;
      const btn = document.getElementById('sidebar-player-btn');
      if (!sidebarPopoverEl.contains(e.target) && (!btn || !btn.contains(e.target))) {
        closeSidebarPlayerPopover();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebarPopoverEl && !sidebarPopoverEl.hidden) {
        closeSidebarPlayerPopover();
      }
    });
  }

  const meta = actions.getProfilesMeta();
  sidebarPopoverEl.innerHTML = `
    <div class="spp-head">
      <span class="spp-title">Switch Learner</span>
      <span class="spp-count">${meta.profiles.length}/6</span>
    </div>
    <div class="spp-list">
      ${meta.profiles.map(p => {
        const isAct = p.id === meta.activeId;
        const r = getRankForXp(p.summary.xp).current;
        return `
          <button type="button" class="spp-item ${isAct ? 'active' : ''}" data-switch-profile="${p.id}">
            <span class="learner-avatar" style="--avatar-bg:${p.color}">${getInitials(p.name)}</span>
            <span class="spp-info">
              <span class="spp-name-row">
                <span class="spp-name">${escapeHtml(p.name)}</span>
                ${isAct ? '<span class="spp-active-tag">Active</span>' : ''}
              </span>
              <span class="spp-meta">LVL ${r.level} · ${r.iast} · <strong>${p.summary.xp} XP</strong></span>
            </span>
          </button>
        `;
      }).join('')}
    </div>
    <div class="spp-foot">
      <button type="button" class="spp-manage-btn" id="spp-manage-btn">
        <span>Manage Learners &amp; Grading</span>
        <span class="spp-manage-arrow" aria-hidden="true">→</span>
      </button>
      <button type="button" class="spp-manage-btn" id="spp-prefs-btn">
        <span>Preferences</span>
        <span class="spp-manage-arrow" aria-hidden="true">→</span>
      </button>
    </div>
  `;

  sidebarPopoverEl.querySelectorAll('[data-switch-profile]').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.switchProfile(btn.dataset.switchProfile);
    });
  });
  sidebarPopoverEl.querySelector('#spp-manage-btn')?.addEventListener('click', () => {
    closeSidebarPlayerPopover();
    actions.navigate('profile');
  });
  sidebarPopoverEl.querySelector('#spp-prefs-btn')?.addEventListener('click', () => {
    closeSidebarPlayerPopover();
    actions.navigate('preferences');
  });

  if (anchorBtn) {
    const rect = anchorBtn.getBoundingClientRect();
    sidebarPopoverEl.style.left = `${Math.max(12, rect.left)}px`;
    sidebarPopoverEl.style.bottom = `${Math.max(12, window.innerHeight - rect.top + 8)}px`;
  }
}

function renderHeaderHud() {
  const { current: rank } = getRankForXp(state.xp);
  const activeProfile = getActiveProfile();
  const studyShort = formatStudyTimeShort(state.todayStudySeconds);
  const hud = document.getElementById('header-hud');
  if (hud) {
    hud.innerHTML = `
      <span class="hud-pill hud-streak" title="Current Study Streak (${state.dailyCheckInDate === todayKey() ? 'Logged in today' : 'Chant a shloka to log in today'})">${ICONS.flame} ${state.streak}</span>
      <span class="hud-pill hud-time ${isSanskritPlaying() ? 'is-counting' : ''}" id="hud-time-pill" title="Chanting &amp; listening time today (+5 XP every minute played)">${ICONS.clock} ${studyShort}</span>
      <span class="hud-pill hud-xp" id="hud-xp-pill" title="Total Experience Points (${state.dailyXp}/${state.dailyGoal} XP today)">${ICONS.spark} ${state.xp} XP</span>
      <button class="hud-pill hud-rank" id="hud-rank-btn" title="${escapeHtml(activeProfile.name)} · View Profile &amp; Badges">
        <span>${escapeHtml(activeProfile.name)} · ${rank.iast}</span>
      </button>
      <button class="icon-btn" id="theme-toggle-btn" title="Toggle Night Study Theme">
        ${state.settings.darkMode ? ICONS.sun : ICONS.moon}
      </button>
    `;
    hud.querySelector('#hud-rank-btn')?.addEventListener('click', () => actions.navigate('profile'));
    hud.querySelector('#theme-toggle-btn')?.addEventListener('click', () => {
      actions.updateSetting('darkMode', !state.settings.darkMode);
    });
  }

  const edHud = document.getElementById('ed-topbar-hud');
  if (edHud) {
    edHud.innerHTML = `
      <span class="hud-pill hud-streak" title="Current Study Streak (${state.dailyCheckInDate === todayKey() ? 'Logged in today' : 'Chant a shloka to log in today'})">${ICONS.flame} ${state.streak}d</span>
      <span class="hud-pill hud-time ${isSanskritPlaying() ? 'is-counting' : ''}" id="ts-time-pill" data-study-time-pill title="Chanting &amp; listening time today (+5 XP/min)">${ICONS.clock} ${studyShort}</span>
      <span class="hud-pill hud-xp" title="Total Experience Points (${state.dailyXp}/${state.dailyGoal} XP today)">${ICONS.spark} ${state.xp} XP</span>
    `;
  }

  // Persistent Left Sidebar Learner Switcher for Gurukula Trail layout
  const tsHud = document.getElementById('trail-sidebar-hud');
  if (tsHud) {
    const isPopOpen = Boolean(sidebarPopoverEl && !sidebarPopoverEl.hidden);
    tsHud.innerHTML = `
      <div class="ts-hud-row" id="ts-menu-hud" aria-label="Study telemetry">
        <span class="hud-pill hud-streak" title="Current Study Streak (${state.dailyCheckInDate === todayKey() ? 'Logged in today' : 'Chant a shloka to log in today'})">${ICONS.flame} ${state.streak}d</span>
        <span class="hud-pill hud-time ${isSanskritPlaying() ? 'is-counting' : ''}" data-study-time-pill title="Chanting &amp; listening time today (+5 XP/min)">${ICONS.clock} ${studyShort}</span>
        <span class="hud-pill hud-xp" title="Total Experience Points (${state.dailyXp}/${state.dailyGoal} XP today)">${ICONS.spark} ${state.xp} XP</span>
      </div>
      <button type="button" class="ts-rank-box ts-player-btn" id="sidebar-player-btn" aria-haspopup="dialog" aria-expanded="${isPopOpen}" aria-label="${escapeHtml(activeProfile.name)} — Switch Learner" data-tip-title="${escapeHtml(activeProfile.name)}" data-tip-desc="LVL ${rank.level} · ${escapeHtml(rank.iast)} · Switch learner">
        <span class="ts-player-top">
          <span class="learner-avatar learner-avatar-sm" style="--avatar-bg:${activeProfile.color}">${getInitials(activeProfile.name)}</span>
          <span class="ts-player-name">${escapeHtml(activeProfile.name)}</span>
          <span class="ts-player-chev" aria-hidden="true">${ICONS.chevronDown}</span>
        </span>
        <span class="ts-player-rank">LVL ${rank.level} · <span class="devanagari-inline">${rank.sanskrit}</span> (${rank.iast})</span>
      </button>
    `;
    const playerBtn = tsHud.querySelector('#sidebar-player-btn');
    playerBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!sidebarPopoverEl || sidebarPopoverEl.hidden) {
        renderSidebarPlayerPopover(playerBtn);
        sidebarPopoverEl.hidden = false;
        requestAnimationFrame(() => sidebarPopoverEl.classList.add('open'));
        playerBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeSidebarPlayerPopover();
      }
    });
  }
}

// Active playback time tracker: counts ONLY while a shloka or audio is actively playing (+5 XP/min)
let studyTimerStarted = false;
function startStudyTimer() {
  if (studyTimerStarted) return;
  studyTimerStarted = true;
  const TIME_XP_PER_MIN = 5;

  const refreshTimePills = () => {
    const label = formatStudyTimeShort(state.todayStudySeconds);
    const playing = isSanskritPlaying();
    const hudTime = document.getElementById('hud-time-pill');
    if (hudTime) {
      hudTime.innerHTML = `${ICONS.clock} ${label}`;
      hudTime.classList.toggle('is-counting', playing);
    }
    document.querySelectorAll('[data-study-time-pill]').forEach((el) => {
      el.innerHTML = `${ICONS.clock} ${label}`;
      el.classList.toggle('is-counting', playing);
    });
  };

  // Sync indicator and persist immediately whenever playback starts, pauses, or stops
  onAudioStateChange((playing) => {
    refreshTimePills();
    document.querySelectorAll('.brand-emblem').forEach(el => el.classList.toggle('logo-reciting', playing));
    if (!playing) saveState();
  });

  setInterval(() => {
    if (!isSanskritPlaying()) return;

    ensureDailyRollover();
    state.todayStudySeconds = (state.todayStudySeconds || 0) + 1;
    state.totalStudySeconds = (state.totalStudySeconds || 0) + 1;

    const completedMinutes = Math.floor(state.todayStudySeconds / 60);
    if (completedMinutes > (state.timeXpMinutesAwardedToday || 0)) {
      const newMins = completedMinutes - (state.timeXpMinutesAwardedToday || 0);
      const earned = newMins * TIME_XP_PER_MIN;
      state.timeXpMinutesAwardedToday = completedMinutes;
      state.xp += earned;
      state.dailyXp += earned;
      markDailyLoggedIn();
      saveState();
      renderHeaderHud();
      showToast(`Chanting Time Milestone (${completedMinutes}m) · +${earned} XP`);
      return;
    }

    if (state.todayStudySeconds % 10 === 0) {
      saveState();
    }
    refreshTimePills();
  }, 1000);

  window.addEventListener('beforeunload', () => saveState());
}

function updateNavActive(animate = false) {
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === currentView);
  });
  positionSubtabSlider(document.querySelector('.primary-nav'), animate);
}

const VIEW_META = {
  home: { label: 'Home', sub: 'Sanctuary & Quick Links' },
  journey: { label: 'Journey', sub: 'Learning Path' },
  script: { label: 'Script Lab', sub: 'Devanāgarī & Tracing' },
  words: { label: 'Words & Usage', sub: 'Śabdakośa' },
  shlokas: { label: 'Stotras & Scriptures', sub: 'Living Reader' },
  verses: { label: 'Study Shlokas', sub: 'Sandhi, Anvaya & Word Study' },
  review: { label: 'Abhyāsa', sub: 'Spaced Recall' },
  profile: { label: 'Profile', sub: 'Sādhaka Progress & Learners' },
  preferences: { label: 'Preferences', sub: 'Themes, Audio & Studio Layout' },
  lesson: { label: 'Lesson Session', sub: 'Active Practice' }
};

let libraryPopoverEl = null;

function ensureLibraryPopover() {
  if (libraryPopoverEl) return libraryPopoverEl;
  libraryPopoverEl = document.createElement('div');
  libraryPopoverEl.className = 'library-picker-popover';
  libraryPopoverEl.id = 'library-picker-popover';
  libraryPopoverEl.setAttribute('role', 'dialog');
  libraryPopoverEl.setAttribute('aria-label', 'All Scriptures');
  libraryPopoverEl.hidden = true;
  document.body.appendChild(libraryPopoverEl);

  libraryPopoverEl.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-shloka-id]');
    if (!pick) return;
    e.stopPropagation();
    const id = pick.dataset.shlokaId;
    closeTopbarLibraryPopover();
    toggleMobileRail(false);
    playChime('tap', state.settings.sound);
    openShlokaTarget(id, 1, 'study');
    actions.navigate(getViewForShlokaId(id));
  });

  return libraryPopoverEl;
}

function positionLibraryPopover(anchorBtn) {
  if (!libraryPopoverEl || !anchorBtn) return;
  if (window.innerWidth <= 920) {
    libraryPopoverEl.style.left = '';
    libraryPopoverEl.style.top = '';
    return;
  }
  const rect = anchorBtn.getBoundingClientRect();
  const isCompact = document.documentElement.getAttribute('data-rail') === 'compact';
  if (isCompact) {
    const railRight = document.getElementById('trail-sidebar')?.getBoundingClientRect().right || 64;
    libraryPopoverEl.style.left = `${Math.max(74, Math.round(railRight + 10))}px`;
    libraryPopoverEl.style.top = `${Math.max(12, Math.round(rect.top))}px`;
  } else {
    libraryPopoverEl.style.left = `${Math.max(12, Math.min(Math.round(rect.left), window.innerWidth - 572))}px`;
    libraryPopoverEl.style.top = `${Math.round(rect.bottom + 8)}px`;
  }
}

function closeTopbarLibraryPopover() {
  const btn = document.getElementById('library-picker-btn');
  if (libraryPopoverEl) {
    libraryPopoverEl.classList.remove('open');
    libraryPopoverEl.hidden = true;
  }
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function renderTopbarLibraryPicker() {
  const wrap = document.getElementById('topbar-library-wrap');
  if (!wrap) return;
  const pop = ensureLibraryPopover();
  const masteredCount = Object.keys(state.masteredShlokas || {}).length;
  const activeInfo = (currentView === 'shlokas' || currentView === 'verses') ? getSelectedShlokaInfo(currentView) : null;
  const activeId = activeInfo?.id || '';
  const wasOpen = Boolean(pop && !pop.hidden);

  wrap.innerHTML = `
    <button type="button" class="library-picker-btn" id="library-picker-btn" aria-haspopup="dialog" aria-expanded="${wasOpen}" aria-label="Scripture Library (${masteredCount}/${SHLOKAS.length})" data-tip-title="Scripture Library" data-tip-desc="Browse all ${SHLOKAS.length} scriptures · ${masteredCount} mastered">
      <span class="lpb-ico" aria-hidden="true">${ICONS.book}</span>
      <span class="lpb-label">Library</span>
      <span class="lpb-count">${masteredCount}/${SHLOKAS.length}</span>
      <span class="lpb-chev" aria-hidden="true">${ICONS.chevronDown}</span>
    </button>
  `;

  const renderLibraryCard = (s) => {
    const done = Boolean(state.masteredShlokas?.[s.id]);
    const shortTitle = s.title.split('—')[0].trim();
    const cleanSource = s.source.replace(/\s*·\s*All\s+\d+\s+Verses/i, '').replace(/\s*·\s*\d+\s+Verses/i, '');
    const cleanTag = s.id === 'vishnu-sahasranamam' || s.id === 'shiva-sahasranamam' || s.id === 'lalita-sahasranamam'
      ? '1,000 Sacred Names'
      : s.id === 'bhagavad-gita'
        ? '18 Chapters · 700 Verses'
        : s.id === 'aditya-hridayam'
          ? 'Complete Stotra'
          : (s.id === 'narasimha-kavacham' || s.id === 'narayana-kavacham')
            ? 'Complete Kavacam'
            : s.id === 'hanuman-chalisa'
              ? 'Complete Cālīsā'
              : s.id === 'sri-rudram'
                ? 'Namakam & Camakam · 22 Anuvākas'
                : s.difficulty;
    return `
      <button type="button" class="shloka-nav-item ${s.id === activeId ? 'active' : ''}" data-shloka-id="${s.id}">
        <div class="sni-top">
          <span class="sni-title">${shortTitle}</span>
          ${done ? `<span class="sni-done">${ICONS.check}</span>` : (s.isMultiVerse ? `<span class="sni-count">${s.verses.length}v</span>` : '')}
        </div>
        <div class="sni-source">${cleanSource}</div>
        <div class="sni-diff">${cleanTag}</div>
      </button>
    `;
  };

  const stotraList = SHLOKAS.filter(s => s.isMultiVerse);
  const singleList = SHLOKAS.filter(s => !s.isMultiVerse);
  pop.innerHTML = `
    <div class="library-group-heading">Stotras &amp; Scriptures (${stotraList.length})</div>
    ${stotraList.map(renderLibraryCard).join('')}
    <div class="library-group-heading">Study Shlokas (${singleList.length})</div>
    ${singleList.map(renderLibraryCard).join('')}
  `;

  pop.classList.toggle('open', wasOpen);
  if (wasOpen) {
    positionLibraryPopover(wrap.querySelector('#library-picker-btn'));
  }
}

function initTopbarLibraryPicker() {
  const wrap = document.getElementById('topbar-library-wrap');
  if (!wrap || wrap.dataset.bound) return;
  wrap.dataset.bound = '1';
  ensureLibraryPopover();

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('#library-picker-btn');
    if (btn) {
      e.stopPropagation();
      const pop = ensureLibraryPopover();
      if (pop.hidden) {
        positionLibraryPopover(btn);
        pop.hidden = false;
        requestAnimationFrame(() => pop.classList.add('open'));
        btn.setAttribute('aria-expanded', 'true');
        pop.querySelector('.shloka-nav-item.active')?.scrollIntoView({ block: 'nearest' });
      } else {
        closeTopbarLibraryPopover();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (libraryPopoverEl && !libraryPopoverEl.hidden && !wrap.contains(e.target) && !libraryPopoverEl.contains(e.target)) {
      closeTopbarLibraryPopover();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && libraryPopoverEl && !libraryPopoverEl.hidden) closeTopbarLibraryPopover();
  });
  window.addEventListener('resize', () => {
    if (libraryPopoverEl && !libraryPopoverEl.hidden) {
      positionLibraryPopover(wrap.querySelector('#library-picker-btn'));
    }
  });
}

function updateEditorialTopbar() {
  const crumbEl = document.getElementById('ed-breadcrumb');
  if (crumbEl) {
    const meta = VIEW_META[currentView] || VIEW_META.journey;
    let sub = meta.sub;
    if (currentView === 'shlokas' || currentView === 'verses') {
      const info = getSelectedShlokaInfo(currentView);
      sub = info.subtitle ? `${info.title} · ${info.subtitle}` : info.title;
    }
    crumbEl.innerHTML = `<span>${meta.label}</span><span class="ed-crumb-sep">/</span><strong>${sub}</strong>`;
  }
  const shlokaSlot = document.getElementById('ed-topbar-shloka-slot');
  if (shlokaSlot && currentView !== 'shlokas' && currentView !== 'verses') {
    shlokaSlot.innerHTML = '';
    shlokaSlot.hidden = true;
  }
  const themeBtn = document.getElementById('ed-theme-btn');
  if (themeBtn) {
    const isDarkSurface = Boolean(state.settings.darkMode || state.settings.theme === 'tamrapatra');
    themeBtn.innerHTML = isDarkSurface ? ICONS.sun : ICONS.moon;
    themeBtn.title = isDarkSurface ? 'Switch to Day Theme' : 'Switch to Dark / Manuscript Theme';
  }
  renderTopbarLibraryPicker();
}

function toggleDeskDrawer(forceOpen = null) {
  const drawer = document.getElementById('grantha-drawer');
  const backdrop = document.getElementById('desk-backdrop');
  const btn = document.getElementById('ed-desk-btn');
  if (!drawer) return;
  const next = forceOpen === null ? !drawer.classList.contains('open') : Boolean(forceOpen);
  drawer.classList.toggle('open', next);
  if (btn) btn.classList.toggle('active', next);
  if (backdrop) backdrop.hidden = !next;
}

let railManualOverride = null;

let railTooltipEl = null;
let activeTipTarget = null;

function ensureRailTooltip() {
  if (railTooltipEl && document.body.contains(railTooltipEl)) return railTooltipEl;
  const tip = document.createElement('div');
  tip.id = 'rail-tooltip';
  tip.className = 'rail-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.appendChild(tip);
  railTooltipEl = tip;
  return tip;
}

function hideRailTooltip() {
  activeTipTarget = null;
  if (!railTooltipEl) return;
  railTooltipEl.classList.remove('open');
  railTooltipEl.hidden = true;
}

function showRailTooltip(target) {
  if (!target || window.innerWidth <= 920) {
    hideRailTooltip();
    return;
  }
  if ((libraryPopoverEl && !libraryPopoverEl.hidden) || (sidebarPopoverEl && !sidebarPopoverEl.hidden)) {
    hideRailTooltip();
    return;
  }
  const title = target.dataset.tipTitle;
  if (!title) {
    hideRailTooltip();
    return;
  }
  const isCompact = document.documentElement.getAttribute('data-rail') === 'compact';
  const isUtilityIcon = target.id === 'rail-collapse-btn' || target.id === 'ed-profile-btn';
  if (!isCompact && !isUtilityIcon) {
    hideRailTooltip();
    return;
  }

  activeTipTarget = target;
  const tip = ensureRailTooltip();
  const desc = target.dataset.tipDesc || '';
  tip.innerHTML = `<span class="rt-title">${escapeHtml(title)}</span>${desc ? `<span class="rt-desc">${escapeHtml(desc)}</span>` : ''}`;
  tip.dataset.side = isCompact ? 'right' : 'bottom';
  tip.hidden = false;

  const rect = target.getBoundingClientRect();
  const tipW = tip.offsetWidth || 180;
  const tipH = tip.offsetHeight || 44;

  if (isCompact) {
    const railRight = document.getElementById('trail-sidebar')?.getBoundingClientRect().right || 64;
    const left = Math.round(railRight + 10);
    const desiredTop = Math.round(rect.top + rect.height / 2 - tipH / 2);
    const top = Math.max(12, Math.min(window.innerHeight - tipH - 12, desiredTop));
    const arrowY = Math.max(12, Math.min(tipH - 12, Math.round(rect.top + rect.height / 2 - top)));
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    tip.style.setProperty('--rt-arrow-y', `${arrowY}px`);
  } else {
    const desiredLeft = Math.round(rect.left + rect.width / 2 - tipW / 2);
    const left = Math.max(12, Math.min(window.innerWidth - tipW - 12, desiredLeft));
    const top = Math.round(rect.bottom + 8);
    const arrowX = Math.max(14, Math.min(tipW - 14, Math.round(rect.left + rect.width / 2 - left)));
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    tip.style.setProperty('--rt-arrow-x', `${arrowX}px`);
  }

  tip.classList.add('open');
}

let viewportPopoverEl = null;

function closeViewportSwitcherPopover() {
  if (viewportPopoverEl) {
    viewportPopoverEl.classList.remove('open');
    viewportPopoverEl.hidden = true;
  }
  const btn = document.getElementById('ed-viewport-btn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function positionViewportSwitcherPopover(anchorBtn) {
  if (!viewportPopoverEl || !anchorBtn) return;
  const rect = anchorBtn.getBoundingClientRect();
  const popW = 284;
  const left = Math.max(12, Math.min(window.innerWidth - popW - 12, Math.round(rect.right - popW)));
  const top = Math.round(rect.bottom + 8);
  viewportPopoverEl.style.left = `${left}px`;
  viewportPopoverEl.style.top = `${top}px`;
}

function ensureViewportPopover() {
  if (viewportPopoverEl && document.body.contains(viewportPopoverEl)) return viewportPopoverEl;
  const pop = document.createElement('div');
  pop.id = 'viewport-switcher-popover';
  pop.className = 'viewport-switcher-popover';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Viewport Switcher');
  pop.hidden = true;
  const items = [
    { id: 'side', label: 'Side-by-Side', meta: 'Mobile · Tablet · Laptop' },
    { id: 'mobile', label: 'Mobile', meta: '390 × 844' },
    { id: 'tablet', label: 'Tablet', meta: '768 × 1024' },
    { id: 'laptop', label: 'Laptop', meta: '1280 × 800' },
    { id: 'wide', label: 'Wide Desktop', meta: '1440 × 900' }
  ];
  pop.innerHTML = `
    <div class="vsp-head"><span>Preview Viewport</span></div>
    <div class="vsp-list">
      ${items.map(it => `
        <button type="button" class="vsp-item" data-vp-preset="${it.id}">
          <span class="vsp-label">${it.label}</span>
          <span class="vsp-meta">${it.meta}</span>
        </button>
      `).join('')}
    </div>
  `;
  pop.addEventListener('click', (e) => {
    const itemBtn = e.target.closest('[data-vp-preset]');
    if (!itemBtn) return;
    const preset = itemBtn.dataset.vpPreset;
    const route = formatRouteHash() || window.location.hash || '';
    const qs = new URLSearchParams({ preset });
    if (route) qs.set('route', route);
    closeViewportSwitcherPopover();
    window.location.href = `./viewports.html?${qs.toString()}`;
  });
  document.body.appendChild(pop);
  viewportPopoverEl = pop;
  return pop;
}

function toggleViewportSwitcherPopover() {
  const btn = document.getElementById('ed-viewport-btn');
  if (!btn) return;
  const pop = ensureViewportPopover();
  if (pop.hidden) {
    closeSidebarPlayerPopover();
    closeTopbarLibraryPopover();
    hideRailTooltip();
    positionViewportSwitcherPopover(btn);
    pop.hidden = false;
    requestAnimationFrame(() => pop.classList.add('open'));
    btn.setAttribute('aria-expanded', 'true');
  } else {
    closeViewportSwitcherPopover();
  }
}

function initViewportSwitcher() {
  const btn = document.getElementById('ed-viewport-btn');
  if (!btn) return;
  let isEmbedded = false;
  try {
    isEmbedded = window.self !== window.top;
  } catch {
    isEmbedded = true;
  }
  const isNativeWrapper = Boolean(window.webkit?.messageHandlers?.themeChanged || window.AndroidBridge);
  const isHttp = location.protocol.startsWith('http');
  if (isEmbedded || isNativeWrapper || !isHttp) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  if (btn.dataset.vpBound) return;
  btn.dataset.vpBound = '1';

  ensureViewportPopover();

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleViewportSwitcherPopover();
  });

  document.addEventListener('click', (e) => {
    if (!viewportPopoverEl || viewportPopoverEl.hidden) return;
    if (!viewportPopoverEl.contains(e.target) && !btn.contains(e.target)) {
      closeViewportSwitcherPopover();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && viewportPopoverEl && !viewportPopoverEl.hidden) {
      closeViewportSwitcherPopover();
    }
  });
  window.addEventListener('scroll', closeViewportSwitcherPopover, { passive: true });
  window.addEventListener('resize', closeViewportSwitcherPopover);
}

function initSidebarRailTooltips() {
  const sidebar = document.getElementById('trail-sidebar');
  if (!sidebar || sidebar.dataset.tooltipsBound) return;
  sidebar.dataset.tooltipsBound = '1';
  ensureRailTooltip();

  sidebar.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-tip-title]');
    if (!target || !sidebar.contains(target)) return;
    if (target !== activeTipTarget) showRailTooltip(target);
  });
  sidebar.addEventListener('mouseout', (e) => {
    if (!activeTipTarget) return;
    if (e.relatedTarget && activeTipTarget.contains(e.relatedTarget)) return;
    hideRailTooltip();
  });
  sidebar.addEventListener('focusin', (e) => {
    const target = e.target.closest('[data-tip-title]');
    if (target && sidebar.contains(target)) showRailTooltip(target);
  });
  sidebar.addEventListener('focusout', (e) => {
    if (!activeTipTarget) return;
    if (e.relatedTarget && activeTipTarget.contains(e.relatedTarget)) return;
    hideRailTooltip();
  });
  sidebar.addEventListener('click', hideRailTooltip);
  sidebar.addEventListener('scroll', hideRailTooltip, { passive: true });
  window.addEventListener('scroll', hideRailTooltip, { passive: true });
  window.addEventListener('resize', hideRailTooltip);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideRailTooltip();
  });
}

function syncRailState() {
  const mode = railManualOverride || 'expanded';
  document.documentElement.setAttribute('data-rail', mode);
  const btn = document.getElementById('rail-collapse-btn');
  if (btn) {
    btn.setAttribute('aria-pressed', String(mode === 'compact'));
    btn.dataset.tipTitle = mode === 'compact' ? 'Expand sidebar' : 'Collapse sidebar';
    btn.dataset.tipDesc = mode === 'compact' ? 'Show full navigation labels' : 'Switch to compact icon rail';
    btn.removeAttribute('title');
  }
  hideRailTooltip();
}

function toggleMobileRail(forceOpen = null) {
  const rail = document.getElementById('trail-sidebar');
  const backdrop = document.getElementById('rail-backdrop');
  const btn = document.getElementById('mobile-rail-btn');
  if (!rail) return;
  const next = forceOpen === null ? !rail.classList.contains('mobile-open') : Boolean(forceOpen);
  rail.classList.toggle('mobile-open', next);
  if (backdrop) backdrop.hidden = !next;
  if (btn) btn.setAttribute('aria-expanded', String(next));
}

let cmdSelectedIdx = 0;
let cmdResults = [];

function foldCmdText(str = '') {
  return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function getCommandItems(query = '') {
  const q = query.trim();
  const ql = foldCmdText(q);
  const items = [];

  // Direct Bhagavad Gita "ch.v" or "gita ch.v" jump
  const gitaMatch = ql.match(/(?:gita|bg)?\s*(\d{1,2})\.(\d{1,2})/);
  const gita = SHLOKAS.find(s => s.id === 'bhagavad-gita');
  if (gitaMatch && gita) {
    const ch = Number(gitaMatch[1]);
    const vs = Number(gitaMatch[2]);
    const targetLbl = `${ch}.${vs}`;
    const found = gita.verses.find(v => v.label === targetLbl);
    if (found) {
      items.push({
        group: 'Jump to Verse',
        title: `Bhagavad Gītā · Verse ${targetLbl}`,
        sub: found.meaning,
        meta: targetLbl,
        searchText: `bhagavad gita ${targetLbl} verse ${targetLbl} ${found.meaning}`,
        run: () => { openShlokaTarget('bhagavad-gita', found.num, 'study'); actions.navigate('shlokas'); }
      });
    }
  }

  // Direct Vishnu / Shiva / Lalita / Aditya / Narasimha / Narayana / Hanuman / Rudram verse jump
  const stotraMatch = ql.match(/(vishnu|shiva|lalita|lalitha|srilalita|aditya|narasimha|narashima|nrisimha|nrsimha|narayana|narayan|kavacham|kavacam|hanuman|hanumaan|chalisa|calisa|rudra|rudram|rudhra|namakam|namaka|chamakam|camakam|chamaka)\s+(n\d+(?:\.\d+)?|c\d+(?:\.\d+)?|n1|p1|d[1-5]|\d{1,3})/);
  if (stotraMatch) {
    const key = stotraMatch[1];
    const id = key === 'vishnu'
      ? 'vishnu-sahasranamam'
      : key === 'shiva'
        ? 'shiva-sahasranamam'
        : (key === 'lalita' || key === 'lalitha' || key === 'srilalita')
          ? 'lalita-sahasranamam'
          : key === 'aditya'
            ? 'aditya-hridayam'
            : (key === 'narayana' || key === 'narayan')
              ? 'narayana-kavacham'
              : (key === 'hanuman' || key === 'hanumaan' || key === 'chalisa' || key === 'calisa')
                ? 'hanuman-chalisa'
                : (key === 'rudra' || key === 'rudram' || key === 'rudhra' || key === 'namakam' || key === 'namaka' || key === 'chamakam' || key === 'camakam' || key === 'chamaka')
                  ? 'sri-rudram'
                  : 'narasimha-kavacham';
    const st = SHLOKAS.find(s => s.id === id);
    const vLbl = stotraMatch[2];
    const found = st?.verses?.find(v => v.label?.toUpperCase() === vLbl.toUpperCase())
      || st?.verses?.find(v => String(v.num) === vLbl);
    if (found) {
      const lbl = found.label || String(found.num);
      items.push({
        group: 'Jump to Verse',
        title: `${st.title.split('—')[0].trim()} · Verse ${lbl}`,
        sub: found.meaning,
        meta: lbl,
        searchText: `${st.title} ${key} ${lbl} ${key} verse ${lbl} ${found.meaning}`,
        run: () => { openShlokaTarget(id, found.num, 'study'); actions.navigate('shlokas'); }
      });
    }
  }

  // All Shlokas & Stotras
  const scriptureItems = SHLOKAS.map(s => {
    const cleanSource = s.source
      .replace(/\s*·\s*All\s+\d+\s+Verses/i, '')
      .replace(/\s*·\s*\d+\s+Verses/i, '');
    const aliasText = s.id === 'narasimha-kavacham'
      ? ' narasimha narashima nrisimha nrsimha kavacham kavacam'
      : s.id === 'narayana-kavacham'
        ? ' narayana narayan kavacham kavacam bhagavatam'
        : s.id === 'hanuman-chalisa'
          ? ' hanuman hanumaan chalisa calisa tulasidasa tulsi bajrangbali doha chaupai'
          : s.id === 'lalita-sahasranamam'
            ? ' lalita lalitha sahasranamam sahasranama tripurasundari devi amba srimata brahmanda srividya'
            : s.id === 'sri-rudram'
              ? ' rudra rudram rudhra namakam namaka chamakam camakam chamaka yajurveda taittiriya shiva mahamrityunjaya tryambakam panchakshar'
              : '';
    return {
      group: 'Scriptures',
      title: s.title.split('—')[0].trim(),
      sub: cleanSource,
      meta: s.isMultiVerse ? `${s.verses.length}v` : 'Shloka',
      searchText: `${s.title} ${s.sanskritTitle || ''} ${s.source}${aliasText}`,
      run: () => { openShlokaTarget(s.id, 1, 'study'); actions.navigate(getViewForShlokaId(s.id)); }
    };
  });

  // Views
  const viewItems = Object.entries(VIEW_META)
    .filter(([key]) => key !== 'lesson')
    .map(([key, m]) => ({
      group: 'Views',
      title: m.label,
      sub: m.sub,
      meta: 'View',
      searchText: `go to ${m.label} ${m.sub}`,
      run: () => actions.navigate(key)
    }));

  // Bhagavad Gita 18 Chapters
  const chapterItems = gita ? gita.sections.map(sec => {
    const [chPart, engPart] = sec.title.split(/\s*—\s*/);
    return {
      group: 'Bhagavad Gītā Chapters',
      title: chPart.trim(),
      sub: engPart ? engPart.trim() : 'Śrīmad Bhagavad Gītā',
      meta: sec.displayRange,
      searchText: `bhagavad gita chapter ${sec.title} ${sec.displayRange}`,
      run: () => { openShlokaTarget('bhagavad-gita', sec.range[0], 'study'); actions.navigate('shlokas'); }
    };
  }) : [];

  // Curriculum Modules
  const moduleItems = CURRICULUM.map(m => ({
    group: 'Curriculum',
    title: `Module ${m.number} · ${m.title}`,
    sub: `${m.lessons.length} lessons · ${m.subtitle || 'Gurukula Trail'}`,
    meta: 'Module',
    searchText: `module ${m.number} ${m.title} ${m.subtitle || ''}`,
    run: () => actions.navigate('journey')
  }));

  if (!ql) {
    const coreViews = ['journey', 'script', 'words', 'review', 'preferences']
      .map(k => ({ key: k, item: viewItems.find((_, idx) => Object.keys(VIEW_META).filter(x => x !== 'lesson')[idx] === k) }))
      .map(x => x.item)
      .filter(Boolean);
    return [
      ...scriptureItems.slice(0, 5),
      ...coreViews,
      ...chapterItems
    ];
  }

  const all = [...items, ...scriptureItems, ...chapterItems, ...viewItems, ...moduleItems];
  return all.filter(it =>
    foldCmdText(it.title).includes(ql) ||
    foldCmdText(it.sub).includes(ql) ||
    foldCmdText(it.group).includes(ql) ||
    foldCmdText(it.meta).includes(ql) ||
    foldCmdText(it.searchText).includes(ql)
  ).slice(0, 16);
}

function renderCmdPaletteList(query = '') {
  const listEl = document.getElementById('cmd-palette-list');
  if (!listEl) return;
  cmdResults = getCommandItems(query);
  cmdSelectedIdx = Math.min(cmdSelectedIdx, Math.max(0, cmdResults.length - 1));
  if (!cmdResults.length) {
    listEl.innerHTML = '<div class="cmd-empty">No matching verse, chapter, or view found. Try "2.47", "Vishnu", or "Script".</div>';
    return;
  }
  let lastGroup = '';
  listEl.innerHTML = cmdResults.map((it, idx) => {
    const heading = it.group && it.group !== lastGroup
      ? `<div class="cmd-group-heading">${it.group}</div>`
      : '';
    lastGroup = it.group;
    return `
      ${heading}
      <button type="button" class="cmd-item ${idx === cmdSelectedIdx ? 'selected' : ''}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === cmdSelectedIdx}">
        <div class="cmd-item-copy">
          <div class="cmd-item-title">${it.title}</div>
          <div class="cmd-item-sub">${it.sub}</div>
        </div>
        <span class="cmd-item-meta">${it.meta}</span>
      </button>
    `;
  }).join('');
  listEl.querySelector('.cmd-item.selected')?.scrollIntoView({ block: 'nearest' });
  listEl.querySelectorAll('[data-cmd-idx]').forEach(btn => {
    btn.addEventListener('click', () => executeCmdItem(Number(btn.dataset.cmdIdx)));
  });
}

function executeCmdItem(idx) {
  const item = cmdResults[idx];
  if (!item) return;
  closeCmdPalette();
  item.run();
}

function openCmdPalette() {
  const overlay = document.getElementById('cmd-palette-overlay');
  const input = document.getElementById('cmd-palette-input');
  if (!overlay || !input) return;
  overlay.hidden = false;
  input.value = '';
  cmdSelectedIdx = 0;
  renderCmdPaletteList('');
  requestAnimationFrame(() => input.focus());
}

function closeCmdPalette() {
  const overlay = document.getElementById('cmd-palette-overlay');
  if (overlay) overlay.hidden = true;
}

function renderApp({ animateNav = false } = {}) {
  applyTheme();
  renderHeaderHud();
  updateNavActive(animateNav);

  const main = document.getElementById('app-main');
  const drawer = document.getElementById('grantha-drawer');
  if (!main) return;

  renderGranthaDrawer(drawer, state, { onClose: () => toggleDeskDrawer(false) });

  if (currentView === 'lesson' && activeLessonId) {
    startLessonSession(main, activeLessonId, state, actions);
  } else if (currentView === 'home') {
    renderHomeView(main, state, actions);
  } else if (currentView === 'script') {
    renderScriptLabView(main, state, actions);
  } else if (currentView === 'words') {
    renderWordsView(main, state, actions);
  } else if (currentView === 'shlokas') {
    renderShlokaView(main, state, actions);
  } else if (currentView === 'verses') {
    renderStudyShlokasView(main, state, actions);
  } else if (currentView === 'review') {
    renderReviewView(main, state, actions);
  } else if (currentView === 'profile') {
    renderProfileView(main, state, actions);
  } else if (currentView === 'preferences') {
    renderPreferencesView(main, state, actions);
  } else {
    renderJourneyView(main, state, actions);
  }

  syncRailState();
  syncStotraSubnav();
  syncPrefsSubnav();
  updateEditorialTopbar();
  syncUrlRoute();
}

let stotraSubnavOpen = false;
let prefsSubnavOpen = false;

function renderStotraSubnav() {
  const listEl = document.getElementById('ts-shlokas-subnav');
  if (!listEl) return;
  const stotras = SHLOKAS.filter(s => s.isMultiVerse);
  const activeId = currentView === 'shlokas' ? getSelectedShlokaInfo('shlokas')?.id : '';

  listEl.innerHTML = stotras.map(s => {
    const isAct = s.id === activeId;
    const done = Boolean(state.masteredShlokas?.[s.id]);
    const shortLabel = s.title
      .split('—')[0]
      .trim()
      .replace(/^Śrīmad\s+/i, '')
      .replace(/^Śrī\s+/i, '');
    return `
      <button type="button" class="ts-subnav-btn${isAct ? ' active' : ''}" data-nav-shloka="${s.id}" title="${s.title}"${isAct ? ' aria-current="page"' : ''}${stotraSubnavOpen ? '' : ' tabindex="-1"'}>
        <span class="ts-subnav-label">${shortLabel}</span>
        <span class="ts-subnav-meta${done ? ' is-done' : ''}">${done ? ICONS.check : `${s.verses.length}v`}</span>
      </button>
    `;
  }).join('');

  if (!listEl.dataset.bound) {
    listEl.dataset.bound = '1';
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav-shloka]');
      if (!btn) return;
      const id = btn.dataset.navShloka;
      toggleMobileRail(false);
      setStotraSubnavOpen(true);
      playChime('tap', state.settings.sound);
      openShlokaTarget(id, 1, 'study');
      actions.navigate('shlokas');
    });
  }
}

function setStotraSubnavOpen(open) {
  stotraSubnavOpen = Boolean(open);
  const collapse = document.getElementById('ts-shlokas-collapse');
  const toggleBtn = document.getElementById('ts-shlokas-nav-btn');
  if (collapse) {
    collapse.classList.toggle('is-open', stotraSubnavOpen);
    collapse.setAttribute('aria-hidden', String(!stotraSubnavOpen));
    collapse.querySelectorAll('[data-nav-shloka]').forEach(el => {
      if (stotraSubnavOpen) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', String(stotraSubnavOpen));
  }
}

function syncStotraSubnav() {
  renderStotraSubnav();
}

function setPrefsSubnavOpen(open) {
  prefsSubnavOpen = Boolean(open);
  const collapse = document.getElementById('ts-prefs-collapse');
  const toggleBtn = document.getElementById('ts-prefs-nav-btn');
  if (collapse) {
    collapse.classList.toggle('is-open', prefsSubnavOpen);
    collapse.setAttribute('aria-hidden', String(!prefsSubnavOpen));
    collapse.querySelectorAll('[data-nav-prefs]').forEach(el => {
      if (prefsSubnavOpen) el.removeAttribute('tabindex');
      else el.setAttribute('tabindex', '-1');
    });
  }
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', String(prefsSubnavOpen));
  }
}

function syncPrefsSubnav() {
  const activeTab = getActivePrefsTab();
  document.querySelectorAll('[data-nav-prefs]').forEach(btn => {
    const isAct = currentView === 'preferences' && btn.dataset.navPrefs === activeTab;
    btn.classList.toggle('active', isAct);
    if (isAct) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  restoreRouteFromHashOrStorage();
  renderStotraSubnav();
  setStotraSubnavOpen(currentView === 'shlokas');
  syncStotraSubnav();
  setPrefsSubnavOpen(currentView === 'preferences');
  initSegmentedBar(document.querySelector('.primary-nav'));

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.id === 'ts-shlokas-nav-btn') {
        const isCompactDesktop = window.innerWidth > 920 && document.documentElement.getAttribute('data-rail') === 'compact';
        if (isCompactDesktop) {
          setStotraSubnavOpen(true);
          actions.navigate('shlokas');
          return;
        }
        const nextOpen = !stotraSubnavOpen;
        setStotraSubnavOpen(nextOpen);
        if (nextOpen && window.innerWidth > 920 && currentView !== 'shlokas') {
          actions.navigate('shlokas');
        }
        return;
      }
      if (btn.id === 'ts-prefs-nav-btn') {
        const isCompactDesktop = window.innerWidth > 920 && document.documentElement.getAttribute('data-rail') === 'compact';
        if (isCompactDesktop) {
          setPrefsSubnavOpen(true);
          actions.navigate('preferences');
          return;
        }
        const nextOpen = !prefsSubnavOpen;
        setPrefsSubnavOpen(nextOpen);
        if (nextOpen && window.innerWidth > 920 && currentView !== 'preferences') {
          actions.navigate('preferences');
        }
        return;
      }
      toggleMobileRail(false);
      if (btn.classList.contains('brand') && state.settings.logoMotion === 'draw') {
        replayLogoDraw('.brand-emblem .om-svg');
      }
      actions.navigate(btn.dataset.nav);
    });
  });

  document.querySelectorAll('[data-nav-prefs]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.navPrefs;
      toggleMobileRail(false);
      setPrefsSubnavOpen(true);
      if (currentView === 'preferences') {
        const tabBtn = document.querySelector(`#prefs-subtab-bar [data-prefs-tab="${tabId}"]`);
        if (tabBtn) {
          tabBtn.click();
        } else {
          setActivePrefsTab(tabId);
          renderApp();
        }
      } else {
        setActivePrefsTab(tabId);
        actions.navigate('preferences');
      }
    });
  });

  window.addEventListener('prefs-tab-change', () => {
    syncPrefsSubnav();
    syncUrlRoute();
  });

  document.getElementById('rail-cmd-btn')?.addEventListener('click', () => {
    toggleMobileRail(false);
    openCmdPalette();
  });
  document.getElementById('rail-collapse-btn')?.addEventListener('click', () => {
    closeTopbarLibraryPopover();
    const isCompact = document.documentElement.getAttribute('data-rail') === 'compact';
    railManualOverride = isCompact ? 'expanded' : 'compact';
    syncRailState();
  });
  document.getElementById('ed-cmd-btn')?.addEventListener('click', openCmdPalette);
  initTopbarLibraryPicker();
  initSidebarRailTooltips();
  initViewportSwitcher();
  document.getElementById('ed-desk-btn')?.addEventListener('click', () => toggleDeskDrawer());
  document.getElementById('desk-backdrop')?.addEventListener('click', () => toggleDeskDrawer(false));
  document.getElementById('rail-backdrop')?.addEventListener('click', () => toggleMobileRail(false));
  document.getElementById('mobile-rail-btn')?.addEventListener('click', () => toggleMobileRail());
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) toggleMobileRail(false);
  });
  document.getElementById('ed-theme-btn')?.addEventListener('click', () => {
    if (!state.settings.darkMode && state.settings.theme === 'tamrapatra') {
      state.settings.lastDarkTheme = 'tamrapatra';
      state.settings.darkMode = false;
      actions.updateSetting('theme', 'akasa');
    } else if (state.settings.darkMode) {
      state.settings.lastDarkTheme = 'akasa-dark';
      actions.updateSetting('darkMode', false);
    } else if (state.settings.lastDarkTheme === 'tamrapatra') {
      state.settings.darkMode = false;
      actions.updateSetting('theme', 'tamrapatra');
    } else {
      actions.updateSetting('darkMode', true);
    }
  });

  document.getElementById('cmd-palette-close')?.addEventListener('click', closeCmdPalette);
  document.getElementById('cmd-palette-overlay')?.addEventListener('click', (e) => {
    if (e.target?.id === 'cmd-palette-overlay') closeCmdPalette();
  });
  document.getElementById('cmd-palette-input')?.addEventListener('input', (e) => {
    cmdSelectedIdx = 0;
    renderCmdPaletteList(e.target.value);
  });
  document.getElementById('cmd-palette-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdResults.length) {
        cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdResults.length;
        renderCmdPaletteList(e.target.value);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdResults.length) {
        cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdResults.length) % cmdResults.length;
        renderCmdPaletteList(e.target.value);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeCmdItem(cmdSelectedIdx);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeCmdPalette();
    }
  });

  window.addEventListener('shloka-reader-change', () => {
    updateEditorialTopbar();
    syncStotraSubnav();
  });
  window.addEventListener('gurukula:route-sync', syncUrlRoute);
  window.addEventListener('hashchange', () => {
    stopSanskritAudio();
    restoreRouteFromHashOrStorage(window.location.hash);
    renderApp({ animateNav: true });
  });

  // Preload authentic Sanskrit neural audio manifest
  preloadAudioManifest();

  // Track active study & chanting time for Time XP
  startStudyTimer();

  // Global keyboard shortcuts (⌘K Quick Jump, ⌘J Desk, Esc, Space/Arrow reader controls)
  window.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const overlay = document.getElementById('cmd-palette-overlay');
      if (overlay?.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }
    if (mod && e.key.toLowerCase() === 'j') {
      e.preventDefault();
      toggleDeskDrawer();
      return;
    }
    if (e.key === 'Escape') {
      const overlay = document.getElementById('cmd-palette-overlay');
      if (overlay && !overlay.hidden) {
        closeCmdPalette();
        return;
      }
      if (document.getElementById('grantha-drawer')?.classList.contains('open')) {
        toggleDeskDrawer(false);
        return;
      }
      toggleMobileRail(false);
      return;
    }

    const overlayOpen = document.getElementById('cmd-palette-overlay')?.hidden === false;
    if (overlayOpen) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;

    if (e.code === 'Space' && currentView === 'review') {
      const card = document.getElementById('active-flashcard');
      if (card) {
        e.preventDefault();
        card.click();
      }
      return;
    }

    if (currentView === 'shlokas' || currentView === 'verses') {
      if (e.code === 'Space') {
        const btn = document.getElementById('recite-stotra-verse') || document.getElementById('recite-shloka-btn');
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      } else if (currentView === 'shlokas' && e.key === 'ArrowLeft') {
        const prevBtn = document.getElementById('prev-verse-btn');
        if (prevBtn && !prevBtn.disabled) {
          e.preventDefault();
          prevBtn.click();
        }
      } else if (currentView === 'shlokas' && e.key === 'ArrowRight') {
        const nextBtn = document.getElementById('next-verse-btn');
        if (nextBtn && !nextBtn.disabled) {
          e.preventDefault();
          nextBtn.click();
        }
      }
    }
  });

  renderApp();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.webkit?.messageHandlers?.themeChanged) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !swReloaded) {
        swReloaded = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => { reg?.update?.().catch(() => {}); })
      .catch(() => {});
  }
});
