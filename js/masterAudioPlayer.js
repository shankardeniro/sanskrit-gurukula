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

function interpolateAnchor(anchors, num) {
  if (!Array.isArray(anchors) || !anchors.length) return 0;
  const sorted = anchors;
  if (num <= sorted[0][0]) return Number(sorted[0][1]) || 0;
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i][0] === num) return Number(sorted[i][1]) || 0;
    if (i < sorted.length - 1 && num > sorted[i][0] && num < sorted[i + 1][0]) {
      const [n0, t0] = sorted[i];
      const [n1, t1] = sorted[i + 1];
      const frac = (num - n0) / Math.max(1e-6, n1 - n0);
      return Number(t0) + frac * (Number(t1) - Number(t0));
    }
  }
  return Number(sorted[sorted.length - 1][1]) || 0;
}

export function getMasterVerseWindow(config, verseNum) {
  const maxSec = Number(config?.durationSec) || 391;
  const num = Math.max(1, Number(verseNum) || 1);
  const anchors = Array.isArray(config?.anchors) ? config.anchors : [];
  const startSec = Math.max(0, Math.min(maxSec - 1.0, interpolateAnchor(anchors, num)));
  let endSec;
  if (config?.verseEnds && Number.isFinite(Number(config.verseEnds[num]))) {
    endSec = Number(config.verseEnds[num]);
  } else {
    endSec = interpolateAnchor(anchors, num + 1);
    if (endSec <= startSec + 0.5) endSec = maxSec;
  }
  endSec = Math.min(maxSec, Math.max(startSec + 1.0, endSec));
  const midRaw = config?.verseMidpoints?.[num];
  const midSec = Number.isFinite(Number(midRaw)) ? Number(midRaw) : null;
  return { startSec, endSec, midSec };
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
      const reachedEnd = this.audio.ended || cur >= this.endSec - 0.08;
      if (!reachedEnd) return;

      if (this.continuous && typeof this.onVerseBoundary === 'function' && !this.audio.ended) {
        const nextWin = this.onVerseBoundary();
        if (nextWin && Number.isFinite(nextWin.endSec)) {
          this.startSec = Math.max(0, Number(nextWin.startSec) || cur);
          this.endSec = Math.max(this.startSec + 0.5, Number(nextWin.endSec));
          return;
        }
      }

      this._cleanup();
      try { this.audio.pause(); } catch {}
      this._ended = true;
      try { this.onEnded?.(); } catch {}
    }, 50);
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
