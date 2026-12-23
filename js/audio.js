// Authentic Sanskrit Audio Engine
// Plays studio-quality Neural Indian Sanskrit MP3s (pre-generated + /api/tts cached)
// Never falls back to European/English browser TTS!

import { ICONS } from './icons.js';
import { CHANT_STYLE_OPTIONS, synthesizeChantBuffer } from './chantEngine.js';
import { getMasterVerseWindow, formatMasterTime, preloadLocalMaster, playLocalMasterSegment } from './masterAudioPlayer.js';

export { CHANT_STYLE_OPTIONS, getMasterVerseWindow, formatMasterTime, preloadLocalMaster };

const VALID_CHANT_STYLES = new Set(CHANT_STYLE_OPTIONS.map(s => s.id));
const decodedAudioCache = new Map();
const chantBufferCache = new Map();

function putLruCache(map, key, val, limit) {
  if (map.has(key)) map.delete(key);
  map.set(key, val);
  if (map.size > limit) {
    const oldest = map.keys().next().value;
    map.delete(oldest);
  }
}

function normalizeChantStyle(styleId) {
  if (VALID_CHANT_STYLES.has(styleId)) return styleId;
  if (styleId === 'temple' || styleId === 'chorus') return 'anushtubh';
  return 'anushtubh';
}

let audioCtx = null;
let currentAudioEl = null;
let currentAudioMeta = null;
let currentTonicHz = 146.83;
let speakGeneration = 0;
let activeTriggerEl = null;
let activeDockEl = null;
let activeTrackKey = null;
let activeSyncContainer = null;
let activeSyncRunner = null;
let syncRafId = null;
let manifestCache = null;
let isPlayingAudio = false;
let isPausedAudio = false;
let tanpuraDrone = null;
const audioListeners = new Set();

function clearWordSync() {
  if (syncRafId !== null) {
    cancelAnimationFrame(syncRafId);
    syncRafId = null;
  }
  activeSyncRunner = null;
  if (activeSyncContainer) {
    activeSyncContainer.querySelectorAll('.word-speaking, .word-spoken').forEach(el => {
      el.classList.remove('word-speaking', 'word-spoken');
    });
    activeSyncContainer = null;
  }
  if (typeof document !== 'undefined') {
    document.querySelectorAll('.word-speaking, .word-spoken').forEach(el => {
      el.classList.remove('word-speaking', 'word-spoken');
    });
    document.querySelectorAll('.speaker-speaking').forEach(el => {
      el.classList.remove('speaker-speaking');
    });
  }
}

function startWordSync(audio, container, {
  startPad: fixedStartPad = null,
  endPad: fixedEndPad = null,
  omitLeadingOm = false,
  visualLead = 0,
  midOffset = null,
  lineWindows = null,
  speakerWindow = null
} = {}) {
  clearWordSync();
  if (!container) return;

  // Gather unique word indices & their Sanskrit syllable weights from the container
  const wordNodes = Array.from(container.querySelectorAll('.recite-word[data-widx]'));
  if (!wordNodes.length) return;

  const weightMap = new Map();
  const groupMap = new Map();
  const lineMap = new Map();
  const lineIndicesMap = new Map();
  for (const el of wordNodes) {
    if (omitLeadingOm && el.dataset.leadingOm === '1') {
      el.classList.remove('word-speaking', 'word-spoken');
      continue;
    }
    const idx = Number(el.dataset.widx);
    if (!groupMap.has(idx)) groupMap.set(idx, []);
    groupMap.get(idx).push(el);
    if (!lineMap.has(idx) && el.dataset.line !== undefined) {
      const ln = Number(el.dataset.line);
      if (Number.isFinite(ln)) {
        lineMap.set(idx, ln);
        if (!lineIndicesMap.has(ln)) lineIndicesMap.set(ln, []);
        lineIndicesMap.get(ln).push(idx);
      }
    }
    if (!weightMap.has(idx)) {
      const rawW = parseFloat(el.dataset.weight || '3');
      const w = isNaN(rawW) ? 3 : rawW;
      const pauseAfter = parseFloat(el.dataset.pause || '0');
      weightMap.set(idx, { w, pause: isNaN(pauseAfter) ? 0 : pauseAfter });
    }
  }

  const indices = Array.from(groupMap.keys()).sort((a, b) => a - b);
  if (!indices.length) return;
  let totalWeight = 0;
  let line0EndWeight = 0;
  const lineSet = new Set();
  const spans = [];
  for (const idx of indices) {
    const { w, pause } = weightMap.get(idx);
    const start = totalWeight;
    totalWeight += w;
    const end = totalWeight;
    spans.push({ idx, start, end });
    totalWeight += pause;
    const lineNum = lineMap.get(idx);
    if (lineNum !== undefined) {
      lineSet.add(lineNum);
      if (lineNum === 0) line0EndWeight = totalWeight;
    }
  }
  if (totalWeight <= 0) return;
  const hasTwoLines = lineSet.size === 2 && lineSet.has(0) && lineSet.has(1) && line0EndWeight > 0 && line0EndWeight < totalWeight;

  // Build exact per-line plans when lineWindows are supplied (explicitly modeling inter-line breath pauses)
  let linePlans = null;
  if (Array.isArray(lineWindows) && lineWindows.length > 0) {
    const validWindows = lineWindows.every(win =>
      Array.isArray(win) && win.length >= 2 && Number.isFinite(win[0]) && Number.isFinite(win[1]) && win[1] > win[0]
    );
    const allLinesPresent = lineWindows.every((_, ln) => {
      const arr = lineIndicesMap.get(ln);
      return Array.isArray(arr) && arr.length > 0;
    });
    if (validWindows && allLinesPresent) {
      linePlans = lineWindows.map((win, ln) => {
        const lineIdxs = Array.from(new Set(lineIndicesMap.get(ln))).sort((a, b) => a - b);
        let lWeight = 0;
        const lSpans = [];
        for (let i = 0; i < lineIdxs.length; i++) {
          const idx = lineIdxs[i];
          const { w, pause } = weightMap.get(idx);
          const start = lWeight;
          lWeight += w;
          lSpans.push({ idx, start, end: lWeight });
          // Keep internal pāda-caesura pause inside long lines; drop trailing line-end pause
          // because inter-line breath silence is explicitly modeled between lineWindows[k][1] and lineWindows[k+1][0].
          if (i < lineIdxs.length - 1) lWeight += pause;
        }
        return {
          start: Number(win[0]),
          end: Number(win[1]),
          totalWeight: Math.max(0.01, lWeight),
          spans: lSpans,
          lastIdx: lineIdxs[lineIdxs.length - 1]
        };
      });
    }
  }

  let speakerEl = null;
  if (Array.isArray(speakerWindow) && speakerWindow.length >= 2) {
    if (container.classList.contains('stotra-all-card')) {
      const prev = container.previousElementSibling;
      if (prev?.classList.contains('speaker-banner-list')) speakerEl = prev;
    } else {
      speakerEl = container.closest('#recite-stage, .mode-panel')
        ?.querySelector('#recite-speaker-banner, .speaker-banner:not(.speaker-banner-list)') || null;
    }
  }

  activeSyncContainer = container;
  let lastActiveIdx = -999;
  let lastSpokenCutoffIdx = -999;
  let lastSpeakerOn = false;

  const tick = () => {
    if (currentAudioEl !== audio || audio.paused || audio.ended) return;

    const dur = audio.duration;
    if (dur && isFinite(dur) && dur > 0) {
      const rawElapsed = audio.currentTime + (Number(visualLead) || 0);

      if (speakerEl && Array.isArray(speakerWindow) && speakerWindow.length >= 2) {
        const spkOn = rawElapsed >= Number(speakerWindow[0]) && rawElapsed <= Number(speakerWindow[1]);
        if (spkOn !== lastSpeakerOn) {
          lastSpeakerOn = spkOn;
          speakerEl.classList.toggle('speaker-speaking', spkOn);
        }
      }

      let activeIdx = -1;
      let spokenCutoffIdx = -1;

      if (linePlans) {
        if (rawElapsed < linePlans[0].start) {
          // Wait cleanly through speaker intro / lead-in breath before highlighting Line 0 Word 0
          activeIdx = -1;
          spokenCutoffIdx = -1;
        } else if (rawElapsed > linePlans[linePlans.length - 1].end) {
          activeIdx = -1;
          spokenCutoffIdx = linePlans[linePlans.length - 1].lastIdx;
        } else {
          for (let k = 0; k < linePlans.length; k++) {
            const plan = linePlans[k];
            if (rawElapsed >= plan.start && rawElapsed <= plan.end) {
              const frac = Math.max(0, Math.min(1, (rawElapsed - plan.start) / Math.max(0.12, plan.end - plan.start)));
              const linePos = frac * plan.totalWeight;
              let hit = plan.spans[0].idx;
              for (let i = 0; i < plan.spans.length; i++) {
                if (linePos + 0.001 >= plan.spans[i].start) {
                  hit = plan.spans[i].idx;
                } else {
                  break;
                }
              }
              activeIdx = hit;
              spokenCutoffIdx = hit - 1;
              break;
            }
            if (k < linePlans.length - 1 && rawElapsed > plan.end && rawElapsed < linePlans[k + 1].start) {
              // Inter-line breath gap: hold completed line as spoken without jumping early
              activeIdx = -1;
              spokenCutoffIdx = plan.lastIdx;
              break;
            }
          }
        }
      } else {
        // Legacy fallback: MP3 lead-in / trailing silence pads or single midpoint
        const startPad = fixedStartPad !== null ? fixedStartPad : Math.min(0.10, dur * 0.03);
        const endPad = fixedEndPad !== null ? fixedEndPad : Math.min(0.22, dur * 0.05);
        const usable = Math.max(0.2, dur - startPad - endPad);
        let pos;
        if (hasTwoLines && Number.isFinite(midOffset) && midOffset > startPad + 1.0 && midOffset < dur - endPad - 1.0) {
          if (rawElapsed <= midOffset) {
            pos = Math.max(0, Math.min(1, (rawElapsed - startPad) / Math.max(0.2, midOffset - startPad))) * line0EndWeight;
          } else {
            pos = line0EndWeight + Math.max(0, Math.min(1, (rawElapsed - midOffset) / Math.max(0.2, (dur - endPad) - midOffset))) * (totalWeight - line0EndWeight);
          }
        } else {
          const t = Math.max(0, Math.min(1, (rawElapsed - startPad) / usable));
          pos = t * totalWeight;
        }

        activeIdx = spans[0].idx;
        for (let i = 0; i < spans.length; i++) {
          if (pos + 0.001 >= spans[i].start) {
            activeIdx = spans[i].idx;
          } else {
            break;
          }
        }
        spokenCutoffIdx = activeIdx - 1;
      }

      if (activeIdx !== lastActiveIdx || spokenCutoffIdx !== lastSpokenCutoffIdx) {
        lastActiveIdx = activeIdx;
        lastSpokenCutoffIdx = spokenCutoffIdx;
        for (const idx of indices) {
          const els = groupMap.get(idx);
          const isCur = idx === activeIdx;
          const isPast = !isCur && idx <= spokenCutoffIdx;
          for (const el of els) {
            el.classList.toggle('word-speaking', isCur);
            el.classList.toggle('word-spoken', isPast);
          }
        }
      }
    }
    syncRafId = requestAnimationFrame(tick);
  };

  activeSyncRunner = () => {
    if (syncRafId !== null) cancelAnimationFrame(syncRafId);
    syncRafId = requestAnimationFrame(tick);
  };
  activeSyncRunner();
}

function clearActiveTrigger() {
  clearWordSync();
  activeDockEl = null;
  activeTrackKey = null;
  if (activeTriggerEl) {
    activeTriggerEl.classList.remove('is-speaking', 'is-paused');
    activeTriggerEl = null;
  }
  if (typeof document !== 'undefined') {
    document.querySelectorAll('.is-speaking, .is-paused').forEach(el => {
      el.classList.remove('is-speaking', 'is-paused');
    });
  }
}

function isDockOwner(dockEl) {
  if (!dockEl || (!isPlayingAudio && !isPausedAudio)) return false;
  if (activeDockEl && dockEl === activeDockEl) return true;
  if (activeTrackKey && dockEl.dataset?.trackKey === activeTrackKey) return true;
  return false;
}

function syncAudioControlsDom() {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('[data-stop-audio]').forEach(btn => {
    const owner = isDockOwner(btn.closest('.recite-dock'));
    btn.classList.toggle('audio-active', owner);
  });
  document.querySelectorAll('[data-pause-audio]').forEach(btn => {
    const owner = isDockOwner(btn.closest('.recite-dock'));
    const btnPlaying = owner && isPlayingAudio;
    const btnPaused = owner && isPausedAudio;
    btn.classList.toggle('audio-active', btnPlaying);
    btn.classList.toggle('audio-paused', btnPaused);
    const label = btnPaused ? 'Resume recitation' : 'Pause recitation';
    if (btn.dataset.iconOnly === 'true') {
      btn.innerHTML = btnPaused ? ICONS.play : ICONS.pause;
    } else {
      btn.innerHTML = btnPaused
        ? `${ICONS.play} <span>Resume</span>`
        : `${ICONS.pause} <span>Pause</span>`;
    }
    btn.title = label;
    btn.setAttribute('aria-label', label);
  });
  document.querySelectorAll('[data-recite-toggle]').forEach(btn => {
    const owner = isDockOwner(btn.closest('.recite-dock'));
    const btnPlaying = owner && isPlayingAudio;
    const btnPaused = owner && isPausedAudio;
    const isIconOnly = btn.dataset.iconOnly === 'true';
    const baseLabel = btn.dataset.reciteLabel || 'Recite';
    btn.classList.toggle('is-speaking', btnPlaying);
    btn.classList.toggle('is-paused', btnPaused);
    btn.setAttribute('aria-pressed', btnPlaying ? 'true' : 'false');
    const label = btnPlaying ? 'Pause recitation' : (btnPaused ? 'Resume recitation' : baseLabel);
    btn.title = label;
    btn.setAttribute('aria-label', label);
    if (isIconOnly) {
      btn.innerHTML = btnPlaying ? ICONS.pause : ICONS.play;
    } else if (btnPlaying) {
      btn.innerHTML = `${ICONS.pause} <span>Pause</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>`;
    } else if (btnPaused) {
      btn.innerHTML = `${ICONS.play} <span>Resume</span>`;
    } else {
      btn.innerHTML = `${ICONS.volume} <span>${baseLabel}</span><span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>`;
    }
  });
  document.querySelectorAll('[data-recite-slow]').forEach(btn => {
    const isThisSlow = activeTriggerEl === btn && isDockOwner(btn.closest('.recite-dock'));
    btn.classList.toggle('is-speaking', isThisSlow && isPlayingAudio);
    btn.classList.toggle('is-paused', isThisSlow && isPausedAudio);
  });
}

function notifyAudioState(playing, triggerEl = null, paused = false, trackKey = null) {
  isPlayingAudio = playing;
  isPausedAudio = paused;
  if (!playing && !paused) {
    clearActiveTrigger();
  } else if (playing && triggerEl) {
    clearActiveTrigger();
    activeTriggerEl = triggerEl;
    activeDockEl = triggerEl.closest('.recite-dock') || null;
    activeTrackKey = trackKey || activeDockEl?.dataset?.trackKey || null;
    activeTriggerEl.classList.add('is-speaking');
  } else if (activeTriggerEl) {
    activeTriggerEl.classList.toggle('is-speaking', Boolean(playing));
    activeTriggerEl.classList.toggle('is-paused', Boolean(paused));
  }
  audioListeners.forEach(fn => {
    try { fn(playing, paused); } catch {}
  });
  syncAudioControlsDom();
}

export function getActiveAudioTrackKey() {
  return (isPlayingAudio || isPausedAudio) ? activeTrackKey : null;
}

export function isSanskritPlaying() {
  return isPlayingAudio;
}

export function isSanskritPaused() {
  return isPausedAudio;
}

export function pauseSanskritAudio() {
  fadeOutTanpuraDrone();
  if (currentAudioEl && !currentAudioEl.paused && !currentAudioEl.ended) {
    try { currentAudioEl.pause(); } catch {}
    if (syncRafId !== null) {
      cancelAnimationFrame(syncRafId);
      syncRafId = null;
    }
    notifyAudioState(false, null, true);
    return true;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    try { window.speechSynthesis.pause(); } catch {}
    notifyAudioState(false, null, true);
    return true;
  }
  return false;
}

export async function resumeSanskritAudio() {
  if (currentAudioEl && currentAudioEl.paused && !currentAudioEl.ended) {
    try {
      if (currentAudioMeta?.isMantra && !currentAudioMeta?.isLocalMaster && audioPrefs.tanpura) {
        const ctx = getCtx();
        if (ctx) setTanpuraLevel(ctx, 0.048, currentTonicHz);
      }
      await currentAudioEl.play();
      notifyAudioState(true, null, false);
      if (activeSyncRunner) activeSyncRunner();
      return true;
    } catch {
      stopSanskritAudio();
      return false;
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
    try { window.speechSynthesis.resume(); } catch {}
    notifyAudioState(true, null, false);
    return true;
  }
  return false;
}

export function togglePauseSanskritAudio(dockEl = null) {
  if (dockEl && !isDockOwner(dockEl)) return 'idle';
  if (isPausedAudio) {
    resumeSanskritAudio();
    return 'playing';
  }
  if (isPlayingAudio) {
    pauseSanskritAudio();
    return 'paused';
  }
  return 'idle';
}

export function onAudioStateChange(fn) {
  audioListeners.add(fn);
  return () => audioListeners.delete(fn);
}

// Mirror of sanskrit_tts.py cleaning so client can hit pre-generated static MP3s directly
const SPECIAL_OVERRIDES = {
  'ं': 'अं', 'ः': 'अः', '्': 'क्', 'ॐ': 'ओम्',
  'ा': 'आ', 'ि': 'इ', 'ी': 'ई', 'ु': 'उ', 'ू': 'ऊ',
  'ृ': 'ऋ', 'े': 'ए', 'ै': 'ऐ', 'ो': 'ओ', 'ौ': 'औ'
};

export const VOICE_OPTIONS = [
  { id: 'scholar-male', label: 'Acharya Mohan (Male · Traditional Sanskrit)' },
  { id: 'scholar-female', label: 'Vidushi Shruti (Female · Traditional Sanskrit)' },
  { id: 'kannada-male', label: 'Pandit Gagan (Male · Clear Enunciation)' },
  { id: 'marathi-male', label: 'Shastri Manohar (Male · Devanagari)' }
];

let audioPrefs = {
  voice: 'scholar-male',
  slow: false,
  chantStyle: 'anushtubh',
  tanpura: false
};

export function configureAudioPrefs({ voice, slow, chantStyle, tanpura } = {}) {
  if (voice) audioPrefs.voice = voice;
  if (typeof slow === 'boolean') audioPrefs.slow = slow;
  if (typeof tanpura === 'boolean') {
    audioPrefs.tanpura = tanpura;
    if (currentAudioEl && currentAudioMeta?.isMantra && isPlayingAudio) {
      const ctx = getCtx();
      if (tanpura && ctx) setTanpuraLevel(ctx, 0.048, currentTonicHz);
      else fadeOutTanpuraDrone();
    }
  }
  if (chantStyle) {
    const resolved = normalizeChantStyle(chantStyle);
    const changed = resolved !== audioPrefs.chantStyle;
    audioPrefs.chantStyle = resolved;
    if (changed && currentAudioEl && currentAudioMeta?.isMantra && isPlayingAudio) {
      const meta = currentAudioMeta;
      const dur = currentAudioEl.duration || 0;
      const cur = currentAudioEl.currentTime || 0;
      const progress = dur > 0 ? Math.max(0, Math.min(0.95, cur / dur)) : 0;
      speakSanskrit(meta.text, meta.enabled, {
        ...meta.opts,
        chantStyle: resolved,
        startProgress: progress
      });
    }
  }
}

export async function preloadAudioManifest() {
  if (manifestCache) return manifestCache;
  try {
    const res = await fetch('audio/manifest.json');
    if (res.ok) {
      manifestCache = await res.json();
    }
  } catch {
    manifestCache = {};
  }
  return manifestCache || {};
}

function cleanSanskritClient(text) {
  let s = (text || '').trim().replace(/[\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]/g, '');
  if (SPECIAL_OVERRIDES[s]) return SPECIAL_OVERRIDES[s];
  s = s.replace(/\([^)]*\)/g, '');
  s = s.replace(/\b\d+\.\s*/g, '');
  s = s.replace(/ॐ/g, 'ओम्');
  s = s.replace(/॥/g, '।').replace(/\|\|/g, '।').replace(/\|/g, ',');
  s = s.replace(/\s*[·/—]+\s*/g, ', ');
  s = s.replace(/\.\.\.+/g, ', ');
  if (/[\u0900-\u097F]/.test(s)) {
    s = s.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF0-9_+=\-–→√!?"'’]+/g, ' ');
  }
  s = s.replace(/\s*,\s*(,\s*)+/g, ', ');
  s = s.replace(/\s+/g, ' ').replace(/^[ ,.]+|[ ,.]+$/g, '');
  if (SPECIAL_OVERRIDES[s]) return SPECIAL_OVERRIDES[s];
  return s;
}

function getCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function ensureTanpuraDrone(ctx) {
  if (tanpuraDrone && tanpuraDrone.ctx === ctx) return tanpuraDrone;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 500;
  filter.Q.value = 1.4;

  const droneGain = ctx.createGain();
  droneGain.gain.value = 0;
  filter.connect(droneGain);
  droneGain.connect(ctx.destination);

  const filterLfo = ctx.createOscillator();
  filterLfo.type = 'sine';
  filterLfo.frequency.value = 0.16;
  const filterLfoGain = ctx.createGain();
  filterLfoGain.gain.value = 130;
  filterLfo.connect(filterLfoGain);
  filterLfoGain.connect(filter.frequency);
  filterLfo.start();

  const specs = [
    { base: 73.42, type: 'triangle', gain: 0.34 },
    { base: 110.00, type: 'triangle', gain: 0.22 },
    { base: 146.83, type: 'triangle', gain: 0.28 },
    { base: 147.25, type: 'sawtooth', gain: 0.14 }
  ];
  const oscs = specs.map(s => {
    const osc = ctx.createOscillator();
    osc.type = s.type;
    osc.frequency.value = s.base;
    const g = ctx.createGain();
    g.gain.value = s.gain;
    osc.connect(g);
    g.connect(filter);
    osc.start();
    return { osc, base: s.base };
  });

  tanpuraDrone = { ctx, oscs, droneGain };
  return tanpuraDrone;
}

function setTanpuraLevel(ctx, level, rootHz = 146.83) {
  if (!ctx) return;
  if (level <= 0 && (!tanpuraDrone || tanpuraDrone.ctx !== ctx)) return;
  const drone = ensureTanpuraDrone(ctx);
  const now = ctx.currentTime;
  const ratio = rootHz / 146.83;
  drone.oscs.forEach(item => {
    item.osc.frequency.setTargetAtTime(item.base * ratio, now, 0.08);
  });
  drone.droneGain.gain.setTargetAtTime(level, now, level > 0 ? 0.35 : 0.22);
}

function fadeOutTanpuraDrone() {
  if (tanpuraDrone && audioCtx) {
    try {
      tanpuraDrone.droneGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.22);
    } catch {}
  }
}

class BufferPlayer {
  constructor(ctx, audioBuffer, { playbackRate = 1.0, startOffset = 0 } = {}) {
    this.ctx = ctx;
    this.buffer = audioBuffer;
    this.duration = audioBuffer.duration || 0;
    this.playbackRate = playbackRate;
    this._offset = Math.max(0, Math.min(this.duration, startOffset));
    this._startedCtxTime = 0;
    this._source = null;
    this._gain = null;
    this._manualStop = false;
    this.paused = true;
    this.ended = false;
    this.onended = null;
    this.onerror = null;
  }

  get currentTime() {
    if (this.ended) return this.duration;
    if (this.paused) return this._offset;
    const elapsed = Math.max(0, this.ctx.currentTime - this._startedCtxTime) * this.playbackRate;
    return Math.min(this.duration, this._offset + elapsed);
  }

  set currentTime(val) {
    this._offset = Math.max(0, Math.min(this.duration, Number(val) || 0));
  }

  async play() {
    if (this.ended) {
      this._offset = 0;
      this.ended = false;
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume().catch(() => {});
    }
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer;
    src.playbackRate.value = this.playbackRate;

    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(1.0, now + 0.012);

    src.connect(g);
    g.connect(this.ctx.destination);

    this._source = src;
    this._gain = g;
    this._manualStop = false;
    this._startedCtxTime = now;
    this.paused = false;

    src.onended = () => {
      if (this._source !== src) return;
      this._source = null;
      this._gain = null;
      if (!this._manualStop) {
        this.paused = true;
        this.ended = true;
        this._offset = this.duration;
        this.onended?.();
      }
    };

    src.start(0, this._offset);
  }

  pause() {
    if (this.paused || this.ended) return;
    this._offset = this.currentTime;
    this.paused = true;
    this._manualStop = true;
    const src = this._source;
    const g = this._gain;
    this._source = null;
    this._gain = null;
    if (src) {
      src.onended = null;
      try {
        if (g) {
          const now = this.ctx.currentTime;
          g.gain.setValueAtTime(g.gain.value, now);
          g.gain.linearRampToValueAtTime(0.0001, now + 0.012);
          src.stop(now + 0.015);
        } else {
          src.stop();
        }
      } catch {}
    }
  }

  stop() {
    this.onended = null;
    this.onerror = null;
    this._manualStop = true;
    this.paused = true;
    this.ended = false;
    this._offset = 0;
    const src = this._source;
    const g = this._gain;
    this._source = null;
    this._gain = null;
    if (src) {
      src.onended = null;
      try {
        if (g) {
          const now = this.ctx.currentTime;
          g.gain.setValueAtTime(g.gain.value, now);
          g.gain.linearRampToValueAtTime(0.0001, now + 0.01);
          src.stop(now + 0.012);
        } else {
          src.stop();
        }
      } catch {}
    }
  }
}

async function loadChantAudioBuffer(ctx, url, styleId) {
  const cacheKey = `${url}|${styleId}`;
  if (chantBufferCache.has(cacheKey)) {
    return chantBufferCache.get(cacheKey);
  }
  let decoded = decodedAudioCache.get(url);
  if (!decoded) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Audio fetch failed (${res.status})`);
    const rawBuf = await res.arrayBuffer();
    decoded = await ctx.decodeAudioData(rawBuf);
    putLruCache(decodedAudioCache, url, decoded, 20);
  }
  const synthesized = synthesizeChantBuffer(ctx, decoded, { style: styleId });
  putLruCache(chantBufferCache, cacheKey, synthesized, 24);
  return synthesized;
}

export function playChime(type = 'correct', enabled = true) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (freq, startOffset, dur, gainPeak = 0.11, wave = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);

    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + dur + 0.02);
  };

  if (type === 'correct') {
    playTone(523.25, 0, 0.22, 0.10, 'sine');
    playTone(659.25, 0.07, 0.28, 0.11, 'triangle');
  } else if (type === 'wrong') {
    playTone(220, 0, 0.18, 0.09, 'triangle');
    playTone(174.6, 0.08, 0.22, 0.08, 'sine');
  } else if (type === 'complete') {
    playTone(523.25, 0.0, 0.45, 0.10, 'sine');
    playTone(659.25, 0.09, 0.45, 0.10, 'sine');
    playTone(783.99, 0.18, 0.50, 0.10, 'triangle');
    playTone(1046.5, 0.28, 0.70, 0.12, 'sine');
  } else if (type === 'tap') {
    playTone(440, 0, 0.07, 0.045, 'sine');
  }
}

export function stopSanskritAudio(dockEl = null) {
  if (dockEl && !isDockOwner(dockEl)) return;
  fadeOutTanpuraDrone();
  currentAudioMeta = null;
  if (currentAudioEl) {
    try {
      currentAudioEl.onended = null;
      currentAudioEl.onerror = null;
      if (typeof currentAudioEl.stop === 'function') {
        currentAudioEl.stop();
      } else {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      }
    } catch {}
    currentAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  notifyAudioState(false);
}

export async function speakSanskrit(text, enabled = true, opts = {}) {
  if (!enabled || !text) return;
  const cleaned = cleanSanskritClient(text);
  if (!cleaned) return;

  const myGen = ++speakGeneration;
  stopSanskritAudio();

  const voice = opts.voice || audioPrefs.voice || 'scholar-male';
  const slow = typeof opts.slow === 'boolean' ? opts.slow : Boolean(audioPrefs.slow);
  const isMantra = Boolean(opts.isMantra || opts.syncContainer);
  const onEndedCb = typeof opts.onEnded === 'function' ? opts.onEnded : null;
  const styleId = opts.chantStyle ? normalizeChantStyle(opts.chantStyle) : audioPrefs.chantStyle;
  const startProgress = Number(opts.startProgress) || 0;
  const triggerEl = opts.triggerEl || null;
  const syncContainer = opts.syncContainer || null;
  const trackKey = opts.trackKey || triggerEl?.closest?.('.recite-dock')?.dataset?.trackKey || null;

  const ctx = isMantra ? getCtx() : null;
  const manifest = await preloadAudioManifest();
  if (myGen !== speakGeneration) return;

  // Only use pre-generated static MP3 when cached for the EXACT selected voice;
  // otherwise synthesize & disk-cache the chosen voice via /api/tts (falling back to scholar-male only if offline).
  const staticFile = (manifest && manifest[voice] && manifest[voice][cleaned]) || null;
  const offlineFallbackFile =
    voice !== 'scholar-male' && manifest && manifest['scholar-male'] && manifest['scholar-male'][cleaned]
      ? manifest['scholar-male'][cleaned]
      : null;

  const url = staticFile
    ? `audio/${staticFile}`
    : `/api/tts?text=${encodeURIComponent(cleaned)}&voice=${encodeURIComponent(voice)}&slow=${slow ? '1' : '0'}`;

  try {
    const isStatic = Boolean(staticFile);
    currentAudioMeta = {
      text,
      enabled,
      opts: { ...opts, startProgress: 0 },
      isMantra,
      voice,
      slow,
      isStatic
    };

    if (isMantra && styleId !== 'normal' && ctx) {
      const { buffer, tonicHz } = await loadChantAudioBuffer(ctx, url, styleId);
      if (myGen !== speakGeneration) return;

      currentTonicHz = tonicHz || 146.83;
      const startOffset = startProgress > 0 && buffer.duration > 0
        ? startProgress * buffer.duration
        : 0;
      const player = new BufferPlayer(ctx, buffer, {
        playbackRate: isStatic && slow ? 0.72 : 1.0,
        startOffset
      });

      player.onended = () => {
        if (currentAudioEl === player) {
          fadeOutTanpuraDrone();
          currentAudioEl = null;
          currentAudioMeta = null;
          notifyAudioState(false);
          try { onEndedCb?.(); } catch {}
        }
      };
      player.onerror = () => {
        if (currentAudioEl === player) {
          fadeOutTanpuraDrone();
          currentAudioEl = null;
          currentAudioMeta = null;
          notifyAudioState(false);
        }
      };

      currentAudioEl = player;
      if (audioPrefs.tanpura) {
        setTanpuraLevel(ctx, 0.048, currentTonicHz);
      } else {
        fadeOutTanpuraDrone();
      }
      notifyAudioState(true, triggerEl, false, trackKey);
      await player.play();
      if (myGen !== speakGeneration) {
        player.stop();
        return;
      }
      if (syncContainer && currentAudioEl === player) {
        startWordSync(player, syncContainer);
      }
      return;
    }

    const audio = new Audio(url);
    audio.preservesPitch = true;
    audio.mozPreservesPitch = true;
    audio.webkitPreservesPitch = true;
    audio.playbackRate = isStatic && slow ? 0.72 : 1.0;

    if (isMantra && audioPrefs.tanpura && ctx) {
      setTanpuraLevel(ctx, 0.048, currentTonicHz);
    } else {
      fadeOutTanpuraDrone();
    }

    if (startProgress > 0) {
      audio.addEventListener('loadedmetadata', () => {
        if (currentAudioEl === audio && audio.duration > 0) {
          try { audio.currentTime = startProgress * audio.duration; } catch {}
        }
      }, { once: true });
    }

    audio.onended = () => {
      if (currentAudioEl === audio) {
        fadeOutTanpuraDrone();
        currentAudioEl = null;
        currentAudioMeta = null;
        notifyAudioState(false);
        try { onEndedCb?.(); } catch {}
      }
    };
    audio.onerror = () => {
      if (currentAudioEl === audio) {
        fadeOutTanpuraDrone();
        currentAudioEl = null;
        currentAudioMeta = null;
        notifyAudioState(false);
      }
    };
    currentAudioEl = audio;
    notifyAudioState(true, triggerEl, false, trackKey);
    await audio.play();
    if (syncContainer && currentAudioEl === audio) {
      startWordSync(audio, syncContainer);
    }
  } catch (err) {
    fadeOutTanpuraDrone();
    currentAudioMeta = null;
    notifyAudioState(false);
    // If live /api/tts failed (e.g., offline), gracefully fall back to cached scholar-male MP3
    if (!staticFile && offlineFallbackFile && !opts._fallbackAttempted && myGen === speakGeneration) {
      return speakSanskrit(text, enabled, {
        ...opts,
        voice: 'scholar-male',
        _fallbackAttempted: true
      });
    }
    // Only fall back to browser TTS if a genuine Indian voice exists — NEVER European/English!
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices() || [];
      const indianVoice = voices.find(v =>
        v.lang && /^(sa|hi|mr|te|kn|ta|ml|bn|gu)-in$/i.test(v.lang.replace('_', '-'))
      );
      if (indianVoice) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(cleaned);
        utter.voice = indianVoice;
        utter.lang = indianVoice.lang;
        utter.rate = slow ? 0.7 : 0.85;
        utter.onend = () => {
          notifyAudioState(false);
          try { onEndedCb?.(); } catch {}
        };
        utter.onerror = () => notifyAudioState(false);
        notifyAudioState(true, triggerEl, false, trackKey);
        window.speechSynthesis.speak(utter);
      }
    }
  }
}

export function rebindActiveWordSync(syncContainer, opts = {}) {
  if (!currentAudioEl || !syncContainer) return false;
  startWordSync(currentAudioEl, syncContainer, opts);
  return true;
}

export async function speakLocalMasterVerse(masterConfig, verseNum, enabled = true, opts = {}) {
  if (!enabled || !masterConfig?.src) return;

  const myGen = ++speakGeneration;
  stopSanskritAudio();

  const slow = typeof opts.slow === 'boolean' ? opts.slow : Boolean(audioPrefs.slow);
  const triggerEl = opts.triggerEl || null;
  const syncContainer = opts.syncContainer || null;
  const trackKey = opts.trackKey || triggerEl?.closest?.('.recite-dock')?.dataset?.trackKey || null;

  const { startSec, endSec, midSec, lineTimes, speakerWindow } = getMasterVerseWindow(masterConfig, verseNum);
  const midOffset = Number.isFinite(midSec) ? midSec - startSec : null;
  const lineWindows = Array.isArray(lineTimes)
    ? lineTimes.map(([s, e]) => [Math.max(0, s - startSec), Math.max(0, e - startSec)])
    : null;
  const speakerWinOffset = Array.isArray(speakerWindow)
    ? [Math.max(0, speakerWindow[0] - startSec), Math.max(0, speakerWindow[1] - startSec)]
    : null;
  const omitLeadingOm = Array.isArray(masterConfig.omitLeadingOmVerses)
    && masterConfig.omitLeadingOmVerses.includes(Number(verseNum));

  try {
    currentAudioMeta = {
      text: opts.fallbackText || '',
      enabled,
      opts: { ...opts },
      isMantra: true,
      isLocalMaster: true
    };

    const player = await playLocalMasterSegment({
      src: masterConfig.src,
      startSec,
      endSec,
      slow,
      continuous: Boolean(opts.continuous),
      onVerseBoundary: typeof opts.onVerseBoundary === 'function' ? opts.onVerseBoundary : null,
      onTimeTick: opts.onTimeTick || null,
      onEnded: () => {
        if (currentAudioEl === player) {
          currentAudioEl = null;
          currentAudioMeta = null;
          notifyAudioState(false);
          try { opts.onEnded?.(); } catch {}
        }
      },
      onError: () => {
        if (currentAudioEl === player) {
          currentAudioEl = null;
          currentAudioMeta = null;
          notifyAudioState(false);
          if (opts.fallbackText) {
            speakSanskrit(opts.fallbackText, enabled, {
              ...opts,
              chantStyle: 'anushtubh',
              isMantra: true
            });
          }
        }
      }
    });

    if (myGen !== speakGeneration) {
      player.stop();
      return;
    }

    currentAudioEl = player;
    notifyAudioState(true, triggerEl, false, trackKey);
    if (syncContainer && currentAudioEl === player) {
      startWordSync(player, syncContainer, {
        startPad: 0,
        endPad: 0,
        omitLeadingOm,
        visualLead: lineWindows ? (slow ? 0.03 : 0.04) : (slow ? 0.06 : 0.09),
        midOffset,
        lineWindows,
        speakerWindow: speakerWinOffset
      });
    }
  } catch {
    if (myGen !== speakGeneration) return;
    currentAudioEl = null;
    currentAudioMeta = null;
    notifyAudioState(false);
    if (opts.fallbackText) {
      speakSanskrit(opts.fallbackText, enabled, {
        ...opts,
        chantStyle: 'anushtubh',
        isMantra: true
      });
    }
  }
}
