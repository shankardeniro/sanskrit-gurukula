// Official YouTube IFrame Player API Controller for Synchronized Master Stotra Recitation
// Uses strict-origin-when-cross-origin referrer + official YT.Player API so verified embeddable
// recordings (e.g., Rajalakshmee Sanjay's Śiva Sahasranāmam) play cleanly verse-by-verse.

let ytApiPromise = null;
let sharedYtPlayer = null;
let sharedIframeEl = null;
let sharedPlayerVideoId = null;
let sharedPlayerReady = false;
let activeSegmentToken = 0;
let activeStatusCb = null;
let prewarmPromise = null;
let prewarmVideoId = null;
let suppressNextPauseStatus = false;
let buildToken = 0;
let activeController = null;

function mapYtState(code) {
  if (code === 1) return 'playing';
  if (code === 2) return 'paused';
  if (code === 3) return 'buffering';
  if (code === 0) return 'ended';
  if (code === -1 || code === 5) return 'ready';
  return null;
}

function readPlayerTelemetry(player) {
  let muted = null;
  let volume = null;
  let duration = null;
  let loadedFraction = null;
  if (player) {
    try {
      if (typeof player.isMuted === 'function') muted = Boolean(player.isMuted());
    } catch {}
    try {
      if (typeof player.getVolume === 'function') volume = Math.round(Number(player.getVolume()));
    } catch {}
    try {
      if (typeof player.getDuration === 'function') duration = Math.round(Number(player.getDuration()));
    } catch {}
    try {
      if (typeof player.getVideoLoadedFraction === 'function') {
        loadedFraction = Number(player.getVideoLoadedFraction().toFixed(3));
      }
    } catch {}
  }
  return { muted, volume, duration, loadedFraction };
}

function emitPlayerStatus(stateKey, player = sharedYtPlayer, errorCode = null) {
  if (!activeStatusCb) return;
  const telemetry = readPlayerTelemetry(player);
  try {
    activeStatusCb({ state: stateKey, ...telemetry, errorCode });
  } catch {}
}

function canReuseReadyPlayer(videoId) {
  return Boolean(
    sharedYtPlayer &&
    sharedPlayerReady &&
    sharedIframeEl &&
    sharedIframeEl.isConnected &&
    sharedPlayerVideoId === videoId &&
    typeof sharedYtPlayer.seekTo === 'function'
  );
}

export function formatYtTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function getVerseTimeWindow(ytConfig, verseNum) {
  const rawAnchors = Array.isArray(ytConfig?.anchors) ? ytConfig.anchors : [];
  const maxSec = Number(ytConfig?.durationSec) || 1650;
  if (!rawAnchors.length) return { startSec: 0, endSec: Math.min(maxSec, 10) };

  // Line-aware position axis: verse v (may be fractional, e.g. 41.5 = second half-line of v41)
  // maps to cumulative chanted lines, so 1-line / 3-line verses receive proportional time.
  const lineCounts = Array.isArray(ytConfig?.lineCounts) ? ytConfig.lineCounts : null;
  const skips = new Set(ytConfig?.skipVerses || []);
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
    .map(([v, t]) => [toPos(v), t]);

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
  const startSec = Math.max(0, Math.min(maxSec - 3.2, interpolate(toPos(n))));
  const explicitEnd = ytConfig?.verseEnds?.[String(n)] ?? ytConfig?.verseEnds?.[n];
  const hasExplicitEnd = explicitEnd !== null && explicitEnd !== undefined && explicitEnd !== '' && Number.isFinite(Number(explicitEnd));
  const rawEnd = hasExplicitEnd ? Number(explicitEnd) : interpolate(toPos(n + 1));
  const endSec = Math.min(maxSec, Math.max(startSec + 3.2, rawEnd));

  let midSec = null;
  if (!hasExplicitEnd && !skips.has(n)) {
    const midAnchor = rawAnchors.find(([v]) => Math.abs(v - (n + 0.5)) < 1e-4);
    if (midAnchor) {
      const candidate = Number(midAnchor[1]);
      const span = endSec - startSec;
      if (Number.isFinite(candidate) && candidate >= startSec + span * 0.35 && candidate <= startSec + span * 0.65) {
        midSec = candidate;
      }
    }
  }
  return { startSec, endSec, midSec };
}

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      ytApiPromise = null;
      reject(new Error('YouTube IFrame API load timed out'));
    }, 8000);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeoutId);
      if (typeof prevReady === 'function') {
        try { prevReady(); } catch {}
      }
      resolve(window.YT);
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        clearTimeout(timeoutId);
        ytApiPromise = null;
        reject(new Error('Failed to load YouTube IFrame API'));
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

async function ensureYouTubePlayer(mountEl, videoId) {
  if (canReuseReadyPlayer(videoId)) {
    if (sharedIframeEl.parentElement !== mountEl && mountEl) {
      mountEl.innerHTML = '';
      mountEl.appendChild(sharedIframeEl);
    }
    return sharedYtPlayer;
  }

  if (prewarmPromise && prewarmVideoId === videoId) {
    // Reuse the in-flight build only if its iframe is still on the page; if the reader re-rendered
    // (rapid verse jumps) the old mount is gone and that build can never become ready.
    if (!sharedIframeEl || sharedIframeEl.isConnected) return prewarmPromise;
    prewarmPromise = null;
  }

  const myBuild = ++buildToken;
  prewarmVideoId = videoId;
  const buildPromise = (async () => {
    const YT = await loadYouTubeIframeApi();
    const liveMount = (mountEl && mountEl.isConnected) ? mountEl : document.getElementById('yt-master-mount');
    if (!liveMount || !liveMount.isConnected) throw new Error('Missing mount element');

    if (canReuseReadyPlayer(videoId)) {
      if (sharedIframeEl.parentElement !== liveMount) {
        liveMount.innerHTML = '';
        liveMount.appendChild(sharedIframeEl);
      }
      return sharedYtPlayer;
    }

    // Tear down any stale instance
    if (sharedYtPlayer && typeof sharedYtPlayer.destroy === 'function') {
      try { sharedYtPlayer.destroy(); } catch {}
    }
    sharedYtPlayer = null;
    sharedIframeEl = null;
    sharedPlayerVideoId = null;
    sharedPlayerReady = false;

    liveMount.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.id = 'yt-master-iframe';
    iframe.title = 'Master Sanskrit Chant Player';
    iframe.width = '280';
    iframe.height = '158';
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    const origin = encodeURIComponent(window.location.origin);
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?enablejsapi=1&controls=1&rel=0&playsinline=1&mute=0&iv_load_policy=3&origin=${origin}`;
    liveMount.appendChild(iframe);

    sharedIframeEl = iframe;
    sharedPlayerVideoId = videoId;

    const player = await new Promise((resolve, reject) => {
      const readyTimeout = setTimeout(() => {
        if (myBuild === buildToken) emitPlayerStatus('error', null);
        reject(new Error('YouTube player ready timeout'));
      }, 10000);

      const p = new YT.Player(iframe, {
        events: {
          onReady: () => {
            clearTimeout(readyTimeout);
            if (myBuild !== buildToken) {
              reject(new Error('Superseded YouTube player build'));
              return;
            }
            sharedPlayerReady = true;
            try {
              p.unMute?.();
              p.setVolume?.(100);
            } catch {}
            emitPlayerStatus('ready', p);
            resolve(p);
          },
          onStateChange: (ev) => {
            if (ev?.data === 2 && suppressNextPauseStatus) {
              suppressNextPauseStatus = false;
              emitPlayerStatus('ready', p);
              return;
            }
            const key = mapYtState(ev?.data);
            if (!key) return;
            if (key === 'playing') {
              try {
                p.unMute?.();
                p.setVolume?.(100);
              } catch {}
              emitPlayerStatus('playing', p);
              setTimeout(() => {
                try {
                  if (p.getPlayerState?.() === 1) {
                    if (p.isMuted?.() || Number(p.getVolume?.()) === 0) {
                      p.unMute?.();
                      p.setVolume?.(100);
                    }
                    emitPlayerStatus('playing', p);
                  }
                } catch {}
              }, 250);
              setTimeout(() => {
                try {
                  if (p.getPlayerState?.() === 1) {
                    emitPlayerStatus('playing', p);
                  }
                } catch {}
              }, 600);
              return;
            }
            emitPlayerStatus(key, p);
          },
          onError: (ev) => {
            clearTimeout(readyTimeout);
            const errCode = ev?.data ?? 'unknown';
            if (myBuild === buildToken) {
              sharedPlayerReady = false;
              emitPlayerStatus('error', null, errCode);
              if (activeController && !activeController.paused) {
                const ctrl = activeController;
                activeController = null;
                ctrl.paused = true;
                ctrl._clearWatcher();
                try { ctrl.onError?.(new Error(`YouTube player error ${errCode}`)); } catch {}
              }
            }
            reject(new Error(`YouTube player error ${errCode}`));
          }
        }
      });
    });

    sharedYtPlayer = player;
    return player;
  })();

  prewarmPromise = buildPromise;
  try {
    return await buildPromise;
  } finally {
    if (prewarmPromise === buildPromise) prewarmPromise = null;
  }
}

export async function prewarmYouTubePlayer(mountEl, videoId, { onStatus = null } = {}) {
  if (onStatus) activeStatusCb = onStatus;
  if (!mountEl || !videoId) return null;
  if (canReuseReadyPlayer(videoId)) {
    if (sharedIframeEl.parentElement !== mountEl) {
      mountEl.innerHTML = '';
      mountEl.appendChild(sharedIframeEl);
    }
    emitPlayerStatus('ready', sharedYtPlayer);
    return sharedYtPlayer;
  }
  emitPlayerStatus('loading', null);
  try {
    const p = await ensureYouTubePlayer(mountEl, videoId);
    emitPlayerStatus('ready', p);
    return p;
  } catch (err) {
    // A superseded build (card re-rendered mid-load) is not a real failure: retry on the live mount.
    const liveMount = document.getElementById('yt-master-mount');
    if (liveMount && liveMount.isConnected && liveMount !== mountEl) {
      try {
        const p = await ensureYouTubePlayer(liveMount, videoId);
        emitPlayerStatus('ready', p);
        return p;
      } catch {}
    }
    if (canReuseReadyPlayer(videoId)) {
      emitPlayerStatus('ready', sharedYtPlayer);
      return sharedYtPlayer;
    }
    if (prewarmPromise) return null; // a newer build is in flight and will report its own status
    emitPlayerStatus('error', null);
    throw err;
  }
}

class YouTubeVersePlayer {
  constructor(player, { startSec, endSec, slow = false, continuous = false, onVerseBoundary = null, onEnded = null, onError = null, onTimeTick = null } = {}) {
    this.player = player;
    this.startSec = Math.max(0, Number(startSec) || 0);
    this.endSec = Math.max(this.startSec + 3.2, Number(endSec) || this.startSec + 9);
    this.slow = Boolean(slow);
    this.continuous = Boolean(continuous);
    this.onVerseBoundary = onVerseBoundary;
    this.onEnded = onEnded;
    this.onError = onError;
    this.onTimeTick = onTimeTick;
    this._offset = 0;
    this._watchTimer = null;
    this._startedWallAt = 0;
    this._lastRaw = null;
    this._lastRawAt = 0;
    this._smoothRaw = null;
    this._smoothAt = 0;
    this._seekSettled = false;
    this.paused = true;
    this.ended = false;
    this._token = ++activeSegmentToken;
  }

  get duration() {
    return Math.max(1, this.endSec - this.startSec);
  }

  _getPlayerState() {
    try {
      return typeof this.player?.getPlayerState === 'function' ? this.player.getPlayerState() : -1;
    } catch {
      return -1;
    }
  }

  get rawTime() {
    try {
      const t = this.player?.getCurrentTime?.();
      if (Number.isFinite(t)) {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
        const st = this._getPlayerState();
        if (t !== this._lastRaw) {
          this._lastRaw = t;
          this._lastRawAt = now;
        }
        if (this.paused || st !== 1) {
          this._smoothRaw = t;
          this._smoothAt = now;
          return t;
        }
        const rate = this.slow ? 0.75 : 1.0;
        const target = t + Math.min(0.30, Math.max(0, (now - this._lastRawAt) / 1000)) * rate;
        if (this._smoothRaw === null || !this._smoothAt) {
          this._smoothRaw = target;
          this._smoothAt = now;
          return this._smoothRaw;
        }
        const dt = Math.min(0.12, Math.max(0, (now - this._smoothAt) / 1000));
        this._smoothAt = now;
        const err = target - this._smoothRaw;
        if (Math.abs(err) > 0.45) {
          this._smoothRaw = target;
        } else if (err >= 0) {
          this._smoothRaw += dt * rate * (1 + Math.min(0.6, err * 4));
        } else {
          // Hold monotonic forward progress across small negative postMessage clock jitter
          this._smoothRaw += dt * rate * Math.max(0, 1 + err * 5);
        }
        return this._smoothRaw;
      }
    } catch {}
    return this.startSec + this._offset;
  }

  get currentTime() {
    if (this.ended) return this.duration;
    if (this.paused) return this._offset;
    const raw = this.rawTime;
    const elapsedWall = (Date.now() - this._startedWallAt) / 1000;
    const st = this._getPlayerState();
    // Guard BOTH directions until YouTube settles onto the target verse window (prevents
    // backwards jumps from flashing the last word of the new verse before seekTo completes).
    if (!this._seekSettled) {
      const inWindow = raw >= this.startSec - 1.5 && raw <= this.endSec + 0.5;
      if (inWindow && (st === 1 || elapsedWall > 0.6)) {
        this._seekSettled = true;
      } else if (elapsedWall < 2.5) {
        return this._offset;
      } else {
        this._seekSettled = true;
      }
    }
    return Math.max(0, Math.min(this.duration, raw - this.startSec));
  }

  set currentTime(val) {
    this._offset = Math.max(0, Math.min(this.duration, Number(val) || 0));
  }

  updateWindow({ startSec, endSec } = {}) {
    const nextStart = Math.max(0, Number(startSec) || 0);
    const nextEnd = Math.max(nextStart + 3.2, Number(endSec) || nextStart + 9);
    this.startSec = nextStart;
    this.endSec = nextEnd;
    this._offset = 0;
    this._seekSettled = true;
    this._startedWallAt = Date.now();
  }

  _clearWatcher() {
    if (this._watchTimer !== null) {
      clearInterval(this._watchTimer);
      this._watchTimer = null;
    }
  }

  _startWatcher() {
    this._clearWatcher();
    const myToken = this._token;
    let lastSig = '';
    let sentTelemetryOnce = false;
    this._watchTimer = setInterval(() => {
      if (myToken !== activeSegmentToken || this.paused || this.ended) {
        this._clearWatcher();
        return;
      }
      const raw = this.rawTime;
      if (this.onTimeTick) {
        try { this.onTimeTick(raw); } catch {}
      }
      const elapsedWall = (Date.now() - this._startedWallAt) / 1000;
      const st = this._getPlayerState();
      if (!this._seekSettled && raw >= this.startSec - 1.5 && raw <= this.endSec + 0.5 && (st === 1 || elapsedWall > 0.6)) {
        this._seekSettled = true;
      }
      const t = readPlayerTelemetry(this.player);
      const sig = `${t.muted}|${t.volume}|${t.duration}`;
      if (sig !== lastSig || (!sentTelemetryOnce && elapsedWall >= 0.3)) {
        lastSig = sig;
        if (elapsedWall >= 0.3) sentTelemetryOnce = true;
        emitPlayerStatus('playing', this.player);
      }
      if (this._seekSettled && elapsedWall > 0.8 && raw >= this.endSec - 0.12) {
        if (this.continuous && typeof this.onVerseBoundary === 'function') {
          let nextWin = null;
          try {
            nextWin = this.onVerseBoundary(raw, this);
          } catch {}
          if (nextWin && Number.isFinite(nextWin.startSec) && Number.isFinite(nextWin.endSec) && nextWin.endSec > this.endSec - 0.05) {
            this.updateWindow(nextWin);
            return;
          }
        }
        this.paused = true;
        this.ended = true;
        this._offset = this.duration;
        if (activeController === this) activeController = null;
        this._clearWatcher();
        suppressNextPauseStatus = true;
        try { this.player.pauseVideo(); } catch {}
        emitPlayerStatus('ready', this.player);
        this.onEnded?.();
      }
    }, 50);
  }

  play() {
    if (this.ended) {
      this._offset = 0;
      this.ended = false;
    }
    suppressNextPauseStatus = false;
    this._token = ++activeSegmentToken;
    this.paused = false;
    activeController = this;
    this._startedWallAt = Date.now();
    this._lastRaw = null;
    this._lastRawAt = 0;
    this._smoothRaw = null;
    this._smoothAt = 0;
    this._seekSettled = false;
    try {
      const target = Math.max(0, this.startSec + this._offset);
      this.player.seekTo(target, true);
      if (typeof this.player.setPlaybackRate === 'function') {
        this.player.setPlaybackRate(this.slow ? 0.75 : 1.0);
      }
      this.player.playVideo();
      this.player.unMute?.();
      this.player.setVolume?.(100);
      if (this.onTimeTick) {
        try { this.onTimeTick(target); } catch {}
      }
      this._startWatcher();
    } catch (err) {
      this.paused = true;
      this._clearWatcher();
      this.onError?.(err);
      throw err;
    }
  }

  pause() {
    if (this.paused || this.ended) return;
    this._offset = this.currentTime;
    this.paused = true;
    this._lastRaw = null;
    this._lastRawAt = 0;
    this._smoothRaw = null;
    this._smoothAt = 0;
    this._clearWatcher();
    try { this.player.pauseVideo(); } catch {}
  }

  stop() {
    this.onEnded = null;
    this.onError = null;
    this.paused = true;
    this.ended = false;
    this._offset = 0;
    this._lastRaw = null;
    this._lastRawAt = 0;
    this._smoothRaw = null;
    this._smoothAt = 0;
    this._seekSettled = false;
    if (activeController === this) activeController = null;
    activeSegmentToken += 1;
    this._clearWatcher();
    suppressNextPauseStatus = true;
    try { this.player.pauseVideo(); } catch {}
    emitPlayerStatus('ready', this.player);
  }

  nudge(deltaSec) {
    const d = Number(deltaSec) || 0;
    this.startSec = Math.max(0, this.startSec + d);
    this.endSec = Math.max(this.startSec + 3.2, this.endSec + d);
    const target = Math.max(0, (this.paused ? this.startSec + this._offset : this.rawTime + d));
    this._offset = Math.max(0, Math.min(this.duration, target - this.startSec));
    this._startedWallAt = Date.now();
    this._lastRaw = null;
    this._lastRawAt = 0;
    this._smoothRaw = null;
    this._smoothAt = 0;
    this._seekSettled = false;
    try {
      this.player.seekTo(target, true);
      if (this.onTimeTick) this.onTimeTick(target);
    } catch {}
    return target;
  }
}

export function unmuteYouTubePlayer() {
  if (!sharedYtPlayer || !sharedPlayerReady) {
    return { muted: null, volume: null };
  }
  try {
    sharedYtPlayer.unMute?.();
    sharedYtPlayer.setVolume?.(100);
  } catch {}
  let stateKey = 'ready';
  try {
    stateKey = mapYtState(sharedYtPlayer.getPlayerState?.()) || 'ready';
  } catch {}
  emitPlayerStatus(stateKey, sharedYtPlayer);
  const { muted, volume } = readPlayerTelemetry(sharedYtPlayer);
  return { muted, volume };
}

export async function playYouTubeSegment(mountEl, { videoId, startSec, endSec, slow = false, continuous = false, onVerseBoundary = null, onEnded = null, onError = null, onTimeTick = null, onStatus = null } = {}) {
  if (onStatus) activeStatusCb = onStatus;
  if (canReuseReadyPlayer(videoId)) {
    if (mountEl && sharedIframeEl.parentElement !== mountEl) {
      mountEl.innerHTML = '';
      mountEl.appendChild(sharedIframeEl);
    }
    const controller = new YouTubeVersePlayer(sharedYtPlayer, { startSec, endSec, slow, continuous, onVerseBoundary, onEnded, onError, onTimeTick });
    controller.play();
    return controller;
  }
  emitPlayerStatus('loading', null);
  const player = await ensureYouTubePlayer(mountEl, videoId);
  const controller = new YouTubeVersePlayer(player, { startSec, endSec, slow, continuous, onVerseBoundary, onError, onTimeTick, onEnded });
  controller.play();
  return controller;
}
