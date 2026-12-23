// Reusable Local Master Audio Player for Ad-Free Self-Hosted Stotra Recitations
// Supports single-verse playback, seamless continuous auto-advance, playback rate control,
// and iOS Safari gesture-unlocked seeking over HTTP Range requests.

const audioCache = new Map();

export function formatMasterTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, '0');
  const rr = String(r).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${rr}` : `${mm}:${rr}`;
}

export function getMasterVerseWindow(config, verseNum) {
  const rawAnchors = Array.isArray(config?.anchors) ? config.anchors : [];
  const maxSec = Number(config?.durationSec) || 391;
  if (!rawAnchors.length) return { startSec: 0, endSec: Math.min(maxSec, 10), midSec: null, lineTimes: null, speakerWindow: null };

  // Line-aware position axis: verse v (may be fractional, e.g. 51.5 = second half-line of v51)
  // maps to cumulative chanted lines, so 1-line, 3-line, 4-line, and 9-line verses scale proportionally.
  const lineCounts = Array.isArray(config?.lineCounts) ? config.lineCounts : null;
  const skips = new Set(config?.skipVerses || []);
  let toPos = (v) => v;
  if (lineCounts && lineCounts.length) {
    const cum = [0];
    for (let i = 0; i < lineCounts.length; i++) cum.push(cum[i] + (Number(lineCounts[i]) || 0));
    toPos = (v) => {
      const whole = Math.floor(v);
      const frac = v - whole;
      const idx = Math.max(0, Math.min(lineCounts.length, whole - 1));
      const base = cum[idx];
      const lc = idx < lineCounts.length ? (Number(lineCounts[idx]) || 0) : 0;
      return base + frac * lc;
    };
  }

  const anchors = rawAnchors
    .filter(([v]) => !(lineCounts && skips.has(Math.floor(v))))
    .map(([v, t]) => [toPos(v), Number(t)]);

  const interpolate = (p) => {
    if (p <= anchors[0][0]) return anchors[0][1];
    const last = anchors[anchors.length - 1];
    if (p >= last[0]) return last[1];
    for (let i = 0; i < anchors.length - 1; i++) {
      const [p0, t0] = anchors[i];
      const [p1, t1] = anchors[i + 1];
      if (p >= p0 && p <= p1) {
        if (p1 - p0 <= 1e-6) return t1;
        const frac = (p - p0) / (p1 - p0);
        return t0 + frac * (t1 - t0);
      }
    }
    return anchors[0][1];
  };

  const n = Math.max(1, Number(verseNum) || 1);
  const startSec = Math.max(0, Math.min(maxSec - 2.0, interpolate(toPos(n))));
  const explicitEnd = config?.verseEnds?.[String(n)] ?? config?.verseEnds?.[n];
  const hasExplicitEnd = explicitEnd !== null && explicitEnd !== undefined && explicitEnd !== '' && Number.isFinite(Number(explicitEnd));
  const rawEnd = hasExplicitEnd ? Number(explicitEnd) : interpolate(toPos(n + 1));
  const endSec = Math.min(maxSec, Math.max(startSec + 2.0, rawEnd));

  const explicitMid = config?.verseMidpoints?.[String(n)] ?? config?.verseMidpoints?.[n];
  let midSec = null;
  if (explicitMid !== null && explicitMid !== undefined && Number.isFinite(Number(explicitMid))) {
    midSec = Number(explicitMid);
  } else if (lineCounts && lineCounts[n - 1] === 2) {
    const rawMid = interpolate(toPos(n + 0.5));
    if (rawMid > startSec + 1.0 && rawMid < endSec - 1.0) midSec = rawMid;
  }

  const rawLines = config?.verseLineTimes?.[String(n)] ?? config?.verseLineTimes?.[n];
  let lineTimes = null;
  if (Array.isArray(rawLines) && rawLines.length > 0) {
    const parsed = rawLines
      .map(pair => (Array.isArray(pair) && pair.length >= 2 ? [Number(pair[0]), Number(pair[1])] : null))
      .filter(pair => pair && Number.isFinite(pair[0]) && Number.isFinite(pair[1]) && pair[1] > pair[0]);
    if (parsed.length === rawLines.length) lineTimes = parsed;
  }

  const rawSpk = config?.verseSpeakerTimes?.[String(n)] ?? config?.verseSpeakerTimes?.[n];
  let speakerWindow = null;
  if (Array.isArray(rawSpk) && rawSpk.length >= 2) {
    const s0 = Number(rawSpk[0]);
    const s1 = Number(rawSpk[1]);
    if (Number.isFinite(s0) && Number.isFinite(s1) && s1 > s0) speakerWindow = [s0, s1];
  }

  return { startSec, endSec, midSec, lineTimes, speakerWindow };
}

function getOrCreateSharedAudio(src, preloadMode = 'metadata') {
  if (typeof Audio === 'undefined' || !src) return null;
  let el = audioCache.get(src);
  if (!el) {
    el = new Audio();
    el.src = src;
    el.preload = preloadMode;
    el.playsInline = true;
    el.setAttribute?.('playsinline', '');
    el.setAttribute?.('webkit-playsinline', '');
    el.preservesPitch = true;
    el.mozPreservesPitch = true;
    el.webkitPreservesPitch = true;
    audioCache.set(src, el);
  } else if (preloadMode === 'auto' && el.preload !== 'auto') {
    el.preload = 'auto';
  }
  return el;
}

export function preloadLocalMaster(src) {
  try {
    getOrCreateSharedAudio(src, 'metadata');
  } catch {}
}

class LocalMasterVersePlayer {
  constructor(audio, {
    startSec = 0,
    endSec = 10,
    slow = false,
    continuous = false,
    onVerseBoundary = null,
    onTimeTick = null,
    onEnded = null,
    onError = null
  } = {}) {
    this.audio = audio;
    this.startSec = Math.max(0, Number(startSec) || 0);
    this.endSec = Math.max(this.startSec + 0.5, Number(endSec) || this.startSec + 10);
    this.slow = Boolean(slow);
    this.continuous = Boolean(continuous);
    this.onVerseBoundary = onVerseBoundary;
    this.onTimeTick = onTimeTick;
    this.onEnded = onEnded;
    this.onError = onError;

    this._started = false;
    this._paused = false;
    this._ended = false;
    this._watchTimer = null;
    this._errorListener = () => {
      if (this._ended) return;
      this._cleanup();
      this._ended = true;
      try { this.onError?.(new Error('Local master audio playback error')); } catch {}
    };
  }

  get duration() {
    return Math.max(0.5, this.endSec - this.startSec);
  }

  get currentTime() {
    const raw = Number(this.audio?.currentTime) || 0;
    return Math.max(0, Math.min(this.duration, raw - this.startSec));
  }

  get paused() {
    return this._paused || Boolean(this.audio?.paused);
  }

  get ended() {
    return this._ended;
  }

  _clearWatcher() {
    if (this._watchTimer !== null) {
      clearInterval(this._watchTimer);
      this._watchTimer = null;
    }
  }

  _cleanup() {
    this._clearWatcher();
    if (this.audio) {
      this.audio.removeEventListener('error', this._errorListener);
    }
  }

  _startWatcher() {
    this._clearWatcher();
    this._watchTimer = setInterval(() => {
      if (this._ended || this._paused || !this.audio) return;
      const cur = Number(this.audio.currentTime) || 0;
      try { this.onTimeTick?.(cur); } catch {}
      const reachedEnd = this.audio.ended || cur >= this.endSec - 0.04;
      if (!reachedEnd) return;

      if (this.continuous && typeof this.onVerseBoundary === 'function' && !this.audio.ended) {
        const nextWin = this.onVerseBoundary();
        if (nextWin && Number.isFinite(nextWin.endSec)) {
          const nextStart = Math.max(0, Number(nextWin.startSec) || cur);
          this.startSec = nextStart;
          this.endSec = Math.max(this.startSec + 0.5, Number(nextWin.endSec));
          if (nextStart > cur + 1.5) {
            try { this.audio.currentTime = nextStart; } catch {}
          }
          return;
        }
      }

      this._cleanup();
      try { this.audio.pause(); } catch {}
      this._ended = true;
      try { this.onEnded?.(); } catch {}
    }, 25);
  }

  _waitForSeekable(timeoutMs = 5000) {
    if (!this.audio || this.audio.readyState >= 1) return Promise.resolve();
    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        this.audio.removeEventListener('loadedmetadata', done);
        this.audio.removeEventListener('canplay', done);
        resolve();
      };
      const timer = setTimeout(done, timeoutMs);
      this.audio.addEventListener('loadedmetadata', done, { once: true });
      this.audio.addEventListener('canplay', done, { once: true });
      try { this.audio.load(); } catch {}
    });
  }

  async play() {
    if (!this.audio) throw new Error('Audio element unavailable');
    if (this._ended) return;

    this.audio.addEventListener('error', this._errorListener, { once: true });
    this.audio.preservesPitch = true;
    this.audio.mozPreservesPitch = true;
    this.audio.webkitPreservesPitch = true;
    this.audio.playbackRate = this.slow ? 0.72 : 1.0;

    if (this._started && this._paused) {
      this._paused = false;
      await this.audio.play();
      this._startWatcher();
      return;
    }

    this._started = true;
    this._paused = false;

    if (this.audio.readyState >= 1) {
      this.audio.muted = false;
      try { this.audio.currentTime = this.startSec; } catch {}
      await this.audio.play();
    } else {
      // Cold load: trigger play() synchronously inside the user gesture for iOS Safari unlock
      const needMute = this.startSec > 0.5;
      if (needMute) this.audio.muted = true;
      const playPromise = this.audio.play();
      await this._waitForSeekable(5000);
      if (this._ended) {
        this.audio.muted = false;
        return;
      }
      try { this.audio.currentTime = this.startSec; } catch {}
      if (needMute) this.audio.muted = false;
      await playPromise;
    }

    if (this._ended || this._paused) return;
    try { this.onTimeTick?.(this.audio.currentTime); } catch {}
    this._startWatcher();
  }

  pause() {
    if (this._ended) return;
    this._paused = true;
    this._clearWatcher();
    try { this.audio?.pause(); } catch {}
  }

  stop() {
    this._ended = true;
    this._paused = false;
    this._cleanup();
    this.onVerseBoundary = null;
    this.onTimeTick = null;
    this.onEnded = null;
    this.onError = null;
    try {
      if (this.audio) {
        this.audio.muted = false;
        this.audio.pause();
      }
    } catch {}
  }
}

export async function playLocalMasterSegment({
  src,
  startSec = 0,
  endSec = 10,
  slow = false,
  continuous = false,
  onVerseBoundary = null,
  onTimeTick = null,
  onEnded = null,
  onError = null
} = {}) {
  const audio = getOrCreateSharedAudio(src, 'auto');
  if (!audio) throw new Error('Audio playback unsupported');
  const controller = new LocalMasterVersePlayer(audio, {
    startSec,
    endSec,
    slow,
    continuous,
    onVerseBoundary,
    onTimeTick,
    onEnded,
    onError
  });
  await controller.play();
  return controller;
}
