// Multi-Learner Profiles & Isolated Grading Storage
export const PROFILES_META_KEY = 'sanskrit_gurukula_profiles_v1';
export const LEGACY_STATE_KEY = 'sanskrit_gurukula_state_v1';
export const STATE_PREFIX = 'sanskrit_gurukula_state_v1__';

export const PROFILE_COLORS = [
  '#C9522B',
  '#1F6E56',
  '#B8861B',
  '#4B6382',
  '#8B4F6B',
  '#5A6E3F'
];

export function getProfileStateKey(profileId) {
  return `${STATE_PREFIX}${profileId}`;
}

export function getInitials(name = 'Learner') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'L';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export { escapeHtml };

export function saveProfilesMeta(meta) {
  try {
    localStorage.setItem(PROFILES_META_KEY, JSON.stringify(meta));
  } catch {}
}

export function loadProfilesMeta() {
  try {
    const raw = localStorage.getItem(PROFILES_META_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const activeOk = parsed.profiles.some(p => p.id === parsed.activeId);
        return {
          activeId: activeOk ? parsed.activeId : parsed.profiles[0].id,
          profiles: parsed.profiles.map((p, idx) => ({
            id: p.id,
            name: String(p.name || `Learner ${idx + 1}`).slice(0, 24),
            color: p.color || PROFILE_COLORS[idx % PROFILE_COLORS.length],
            createdAt: p.createdAt || Date.now()
          }))
        };
      }
    }
  } catch {}

  // First-time bootstrap: create 2 separate learners and preserve any legacy solo state under Learner 1
  const now = Date.now();
  const initialMeta = {
    activeId: 'learner-1',
    profiles: [
      { id: 'learner-1', name: 'Learner 1', color: PROFILE_COLORS[0], createdAt: now },
      { id: 'learner-2', name: 'Learner 2', color: PROFILE_COLORS[1], createdAt: now + 1 }
    ]
  };

  try {
    const legacyRaw = localStorage.getItem(LEGACY_STATE_KEY);
    const l1Key = getProfileStateKey('learner-1');
    if (legacyRaw && !localStorage.getItem(l1Key)) {
      localStorage.setItem(l1Key, legacyRaw);
    }
  } catch {}

  saveProfilesMeta(initialMeta);
  return initialMeta;
}

export function getProfileSummary(profileId, liveState = null) {
  let s = liveState;
  if (!s) {
    try {
      const raw = localStorage.getItem(getProfileStateKey(profileId));
      s = raw ? JSON.parse(raw) : null;
    } catch {
      s = null;
    }
  }
  const xp = Number(s?.xp) || 0;
  const streak = Number(s?.streak) || 1;
  const lessonsDone = s?.completedLessons ? Object.keys(s.completedLessons).length : 0;
  const masteredShlokas = s?.masteredShlokas ? Object.keys(s.masteredShlokas).length : 0;
  const badgesCount = Array.isArray(s?.badges) ? s.badges.length : 0;
  const flashcardsReviewed = Number(s?.flashcardsReviewed) || 0;
  return { xp, streak, lessonsDone, masteredShlokas, badgesCount, flashcardsReviewed };
}
