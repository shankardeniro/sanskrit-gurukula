// Pure Client-Side TD-PSOLA Sanskrit Mantra Chant Resynthesis Engine
// Transforms clear spoken Sanskrit recitation into authentic melodic/metrical Sanskrit chanting
// by resynthesizing the vocal fundamental frequency (F0) contour and closing vowel sustain (mātrā),
// while preserving unvoiced consonants verbatim for crisp Sanskrit articulation (zero echo/reverb).

export const CHANT_STYLE_OPTIONS = [
  {
    id: 'normal',
    shortLabel: 'Clear Speech',
    sanskrit: 'स्पष्ट-पाठः',
    label: 'Clear Speech (Spoken Pronunciation)',
    desc: 'Natural studio speech for learning exact syllables and sandhi.'
  },
  {
    id: 'anushtubh',
    shortLabel: 'Śloka Chant · Anuṣṭubh',
    sanskrit: 'श्लोक-छन्दः',
    label: 'Śloka Chant (Traditional Anuṣṭubh Pāda Melody)',
    desc: 'Traditional 4-pāda Sanskrit chanting (Sa–Re–Ga–Ni) with sustained half-verse & closing vowels.'
  },
  {
    id: 'vedic',
    shortLabel: 'Vedic Svara · Tri-Tone',
    sanskrit: 'वैदिक-स्वरः',
    label: 'Vedic Svara (3-Note Udātta · Anudātta · Svarita)',
    desc: 'Disciplined Vedic tri-tone chant with flat Anudātta (-2), Sama (0), and falling Svarita (+2→0) glides.'
  },
  {
    id: 'ekashruti',
    shortLabel: 'Ekaśruti · Japa Chant',
    sanskrit: 'एकश्रुति-जपः',
    label: 'Ekaśruti Pārāyaṇa (Steady Sahasranāma Monotone)',
    desc: 'Unwavering temple Sahasranāmam single-note chant with calm metrical sustain and closing cadence.'
  }
];

function clamp(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

// 32-step 4-pāda Anuṣṭubh melodic contour in semitones relative to tonic (Sa)
// Pāda 1: steady Sa -> gentle lift to Re -> Sa
// Pāda 2: rises to Ga -> suspended Re cadence at । (half-verse)
// Pāda 3: lifts Re -> Ga -> returns to Sa
// Pāda 4: resolves Re -> Sa -> Ni (-2) -> calm Sa at ॥
const ANUSHTUBH_STEPS = [
  0, 0, 2, 2, 2, 0, 0, 0,
  0, 0, 2, 4, 4, 2, 2, 2,
  0, 2, 2, 4, 4, 2, 2, 0,
  2, 2, 0, 0, -2, -2, 0, 0
];

// Canonical 3-accent Vedic Svara cycle: 0 = Udātta/Pracaya, -2 = Anudātta, 2 = Svarita circumflex
const VEDIC_SVARA_CYCLE = [0, 0, -2, 0, 2, 0, 0, -2, 0, 2, 0, 0];

function sampleCurve(steps, u) {
  const scaled = clamp(u, 0, 1) * (steps.length - 1);
  const i0 = Math.floor(scaled);
  const i1 = Math.min(steps.length - 1, i0 + 1);
  const frac = scaled - i0;
  // Cosine-smoothed interpolation between pāda melodic targets
  const smooth = 0.5 - 0.5 * Math.cos(Math.PI * frac);
  return steps[i0] * (1 - smooth) + steps[i1] * smooth;
}

// Extract F0 contour via downsampled YIN CMNDF with parabolic lag refinement
function extractF0Contour(x, sr) {
  const ds = Math.max(1, Math.round(sr / 16000));
  const dsSr = sr / ds;
  const dsLen = Math.floor(x.length / ds);
  const xd = ds === 1 ? x : new Float32Array(dsLen);
  if (ds > 1) {
    for (let i = 0; i < dsLen; i++) {
      let acc = 0;
      const base = i * ds;
      for (let k = 0; k < ds; k++) acc += x[base + k];
      xd[i] = acc / ds;
    }
  }

  const hopSamples = Math.max(1, Math.round(sr * 0.01)); // 10ms hop in native samples
  const hopDs = Math.max(1, Math.round(hopSamples / ds));
  const winDs = Math.round(dsSr * 0.032); // 32ms analysis window
  const minLag = Math.max(2, Math.floor(dsSr / 320));
  const maxLag = Math.min(winDs - 16, Math.ceil(dsSr / 75));
  const nFrames = Math.max(0, Math.floor((xd.length - winDs) / hopDs));

  const f0 = new Float32Array(nFrames);
  const voiced = new Uint8Array(nFrames);
  if (nFrames === 0 || maxLag <= minLag) {
    return { f0, voiced, hopSamples, nFrames };
  }

  const diffLen = winDs - maxLag;
  const d = new Float32Array(maxLag + 1);
  const cmnd = new Float32Array(maxLag + 1);

  for (let i = 0; i < nFrames; i++) {
    const s = i * hopDs;
    let energy = 0;
    for (let k = 0; k < winDs; k++) {
      const v = xd[s + k];
      energy += v * v;
    }
    const rms = Math.sqrt(energy / winDs);
    if (rms < 0.014) continue;

    d[0] = 0;
    let runSum = 0;
    cmnd[0] = 1;
    for (let tau = 1; tau <= maxLag; tau++) {
      let sumSq = 0;
      for (let j = 0; j < diffLen; j++) {
        const diff = xd[s + j] - xd[s + tau + j];
        sumSq += diff * diff;
      }
      d[tau] = sumSq;
      runSum += sumSq;
      cmnd[tau] = runSum > 1e-10 ? (sumSq * tau) / runSum : 1;
    }

    let bestTau = -1;
    for (let tau = minLag; tau < maxLag; tau++) {
      if (cmnd[tau] < 0.20) {
        while (tau + 1 < maxLag && cmnd[tau + 1] < cmnd[tau]) {
          tau += 1;
        }
        bestTau = tau;
        break;
      }
    }

    if (bestTau < 0) {
      let minVal = 1e9;
      let minIdx = minLag;
      for (let tau = minLag; tau <= maxLag; tau++) {
        if (cmnd[tau] < minVal) {
          minVal = cmnd[tau];
          minIdx = tau;
        }
      }
      if (minVal < 0.28) bestTau = minIdx;
    }

    if (bestTau > 0) {
      let refinedTau = bestTau;
      if (bestTau > minLag && bestTau < maxLag) {
        const y0 = cmnd[bestTau - 1];
        const y1 = cmnd[bestTau];
        const y2 = cmnd[bestTau + 1];
        const denom = 2 * (2 * y1 - y2 - y0);
        if (Math.abs(denom) > 1e-8) {
          refinedTau += clamp((y0 - y2) / denom, -0.5, 0.5);
        }
      }
      const freq = dsSr / refinedTau;
      if (freq >= 75 && freq <= 320) {
        f0[i] = freq;
        voiced[i] = 1;
      }
    }
  }

  // Bridge isolated 1-frame (10ms) unvoiced drops inside continuous vowels
  for (let i = 1; i < nFrames - 1; i++) {
    if (!voiced[i] && voiced[i - 1] && voiced[i + 1]) {
      const ratio = f0[i - 1] / Math.max(1, f0[i + 1]);
      if (ratio > 0.75 && ratio < 1.33) {
        voiced[i] = 1;
        f0[i] = 0.5 * (f0[i - 1] + f0[i + 1]);
      }
    }
  }

  // 5-frame median smoothing on voiced F0 to prevent octave jitter
  const smoothed = new Float32Array(f0);
  const scratch = [];
  for (let i = 0; i < nFrames; i++) {
    if (!voiced[i]) continue;
    scratch.length = 0;
    for (let k = Math.max(0, i - 2); k <= Math.min(nFrames - 1, i + 2); k++) {
      if (voiced[k]) scratch.push(f0[k]);
    }
    scratch.sort((a, b) => a - b);
    smoothed[i] = scratch[Math.floor(scratch.length / 2)];
  }

  return { f0: smoothed, voiced, hopSamples, nFrames };
}

function findVoicedIslands(voiced, nFrames) {
  const islands = [];
  let inIsl = false;
  let start = 0;
  for (let i = 0; i < nFrames; i++) {
    if (voiced[i] && !inIsl) {
      start = i;
      inIsl = true;
    } else if (!voiced[i] && inIsl) {
      if (i - start >= 2) {
        islands.push({ start, end: i - 1 });
      } else {
        for (let k = start; k < i; k++) voiced[k] = 0;
      }
      inIsl = false;
    }
  }
  if (inIsl) {
    if (nFrames - start >= 2) {
      islands.push({ start, end: nFrames - 1 });
    } else {
      for (let k = start; k < nFrames; k++) voiced[k] = 0;
    }
  }
  return islands;
}

function buildTargetContours(f0, voiced, islands, f0Median, style, nFrames) {
  const targetF0 = new Float32Array(nFrames);
  const stretch = new Float32Array(nFrames);
  stretch.fill(1.0);

  if (!islands.length) {
    return { targetF0, stretch, tonicHz: clamp(f0Median * 0.95, 82, 270) };
  }

  const firstFrame = islands[0].start;
  const lastFrame = islands[islands.length - 1].end;
  const activeSpan = Math.max(1, lastFrame - firstFrame);

  // Locate natural mid-verse pause (।) between half-verses (~35%–65% of active span)
  let splitIdx = -1;
  let bestGapLen = 13; // require >= 140ms pause (14 frames @ 10ms)
  for (let i = 0; i < islands.length - 1; i++) {
    const gap = islands[i + 1].start - islands[i].end - 1;
    const gapMidNorm = (0.5 * (islands[i].end + islands[i + 1].start) - firstFrame) / activeSpan;
    if (gap > bestGapLen && gapMidNorm >= 0.32 && gapMidNorm <= 0.68) {
      bestGapLen = gap;
      splitIdx = i;
    }
  }

  const tonicMult = style === 'ekashruti' ? 0.93 : (style === 'vedic' ? 0.94 : 0.95);
  const tonicHz = clamp(f0Median * tonicMult, 82, 270);

  const midEndIsland = splitIdx >= 0 ? splitIdx : -1;
  const finalIslandIdx = islands.length - 1;
  const splitFrame = splitIdx >= 0 ? islands[splitIdx].end : -1;

  // Map each voiced frame to normalized pāda coordinate u in [0, 1]
  const uAt = (frame) => {
    if (splitFrame > firstFrame && splitFrame < lastFrame) {
      if (frame <= splitFrame) {
        return 0.5 * clamp((frame - firstFrame) / (splitFrame - firstFrame), 0, 1);
      }
      const postStart = islands[splitIdx + 1].start;
      return 0.5 + 0.5 * clamp((frame - postStart) / Math.max(1, lastFrame - postStart), 0, 1);
    }
    return clamp((frame - firstFrame) / activeSpan, 0, 1);
  };

  // Pre-assign Vedic Svara accents per island
  const islandSvara = islands.map((_, idx) => {
    if (idx === 0 || idx === midEndIsland || idx === finalIslandIdx || idx === finalIslandIdx - 1) {
      return 0; // Ground phrases on Sama (0) at openings and pāda resolutions
    }
    return VEDIC_SVARA_CYCLE[idx % VEDIC_SVARA_CYCLE.length];
  });

  // Assign frame-level target semitones relative to tonicHz & stretch factors
  const rawSt = new Float32Array(nFrames);
  const lockBlend = style === 'anushtubh' ? 0.90 : (style === 'vedic' ? 0.93 : 0.94);

  for (let idx = 0; idx < islands.length; idx++) {
    const isl = islands[idx];
    const islLen = Math.max(1, isl.end - isl.start);
    const isMidClose = idx === midEndIsland;
    const isFinalClose = idx === finalIslandIdx;

    let baseStretch = 1.12;
    if (style === 'vedic') baseStretch = 1.14;
    else if (style === 'ekashruti') baseStretch = 1.10;

    if (isFinalClose) {
      baseStretch = style === 'ekashruti' ? 1.45 : (style === 'vedic' ? 1.52 : 1.56);
    } else if (isMidClose) {
      baseStretch = style === 'ekashruti' ? 1.30 : (style === 'vedic' ? 1.42 : 1.40);
    }

    for (let f = isl.start; f <= isl.end; f++) {
      const tLoc = (f - isl.start) / islLen;
      const u = uAt(f);
      let goalSt = 0;

      if (style === 'anushtubh') {
        goalSt = sampleCurve(ANUSHTUBH_STEPS, u);
      } else if (style === 'vedic') {
        const acc = islandSvara[idx];
        if (acc === 2) {
          // Authentic Svarita: sharp +2.4 st peak gliding smoothly down to 0 st across the syllable
          goalSt = 2.4 * (0.5 + 0.5 * Math.cos(Math.PI * tLoc));
        } else {
          goalSt = acc;
        }
      } else {
        // Ekaśruti: flat tonic across verse, gentle closing dip on final syllable of ॥
        if (isFinalClose) {
          goalSt = -1.4 * Math.sin(Math.PI * tLoc);
        } else {
          goalSt = 0;
        }
      }

      rawSt[f] = goalSt;
      // Ramp stretch smoothly inside closing vowels so onset consonant stays crisp
      if (isMidClose || isFinalClose) {
        const ramp = tLoc < 0.25 ? (tLoc / 0.25) : 1.0;
        stretch[f] = 1.12 + (baseStretch - 1.12) * ramp;
      } else {
        stretch[f] = baseStretch;
      }
    }
  }

  // Apply organic portamento smoothing (mīṇḍ) across voiced segments
  const tauMs = style === 'anushtubh' ? 38 : (style === 'vedic' ? 22 : 28);
  const alpha = 1 - Math.exp(-10 / tauMs);
  let curSt = 0;
  let hasPrev = false;

  for (let i = 0; i < nFrames; i++) {
    if (!voiced[i]) {
      hasPrev = false;
      continue;
    }
    if (!hasPrev) {
      curSt = rawSt[i];
      hasPrev = true;
    } else {
      curSt += alpha * (rawSt[i] - curSt);
    }

    const srcSt = 12 * Math.log2(Math.max(50, f0[i]) / f0Median);
    const breathSt = 0.06 * Math.sin(2 * Math.PI * (i * 0.01) * 4.6);
    const goalHz = tonicHz * Math.pow(2, curSt / 12);
    const relGoalSt = 12 * Math.log2(goalHz / f0Median);
    const blendedSt = lockBlend * relGoalSt + (1 - lockBlend) * clamp(srcSt, -3, 3) + breathSt;
    const clampedHz = f0Median * Math.pow(2, clamp(blendedSt, -4.5, 4.5) / 12);
    targetF0[i] = clamp(clampedHz, 74, 320);
  }

  return { targetF0, stretch, tonicHz };
}

function detectDominantPolarity(x, voiced, hopSamples, nFrames) {
  let posPeakSum = 0;
  let negPeakSum = 0;
  const n = x.length;
  for (let i = 0; i < nFrames; i++) {
    if (!voiced[i]) continue;
    const s = i * hopSamples;
    const e = Math.min(n, s + hopSamples);
    let maxP = 0;
    let minN = 0;
    for (let k = s; k < e; k++) {
      if (x[k] > maxP) maxP = x[k];
      if (x[k] < minN) minN = x[k];
    }
    posPeakSum += maxP;
    negPeakSum += -minN;
  }
  return negPeakSum > posPeakSum ? -1 : 1;
}

function placePitchMarks(x, segStart, segEnd, f0, hopSamples, sr, polarity) {
  const marks = [];
  const sampleFrame = (s) => {
    const idx = clamp(Math.round(s / hopSamples), 0, f0.length - 1);
    return f0[idx] > 0 ? f0[idx] : 130;
  };

  let cursor = segStart + Math.round((sr / sampleFrame(segStart)) * 0.45);
  while (cursor < segEnd) {
    const localF0 = sampleFrame(cursor);
    const period = sr / localF0;
    const searchR = Math.max(2, Math.round(period * 0.22));
    const lo = Math.max(segStart, Math.round(cursor) - searchR);
    const hi = Math.min(segEnd - 1, Math.round(cursor) + searchR);

    let bestIdx = Math.round(cursor);
    let bestVal = -Infinity;
    for (let k = lo; k <= hi; k++) {
      const val = x[k] * polarity;
      if (val > bestVal) {
        bestVal = val;
        bestIdx = k;
      }
    }
    if (!marks.length || bestIdx - marks[marks.length - 1] >= period * 0.55) {
      marks.push(bestIdx);
    }
    cursor = bestIdx + period;
  }
  return marks;
}

function synthesizeVoicedSegment(x, sr, segStart, segEnd, marks, f0, targetF0, stretch, hopSamples) {
  const segLen = segEnd - segStart;
  if (marks.length < 3 || segLen < Math.round(sr * 0.02)) {
    return x.slice(segStart, segEnd);
  }

  let maxStretch = 1.0;
  const fStart = clamp(Math.floor(segStart / hopSamples), 0, stretch.length - 1);
  const fEnd = clamp(Math.ceil(segEnd / hopSamples), 0, stretch.length - 1);
  for (let f = fStart; f <= fEnd; f++) {
    if (stretch[f] > maxStretch) maxStretch = stretch[f];
  }

  const pad = Math.round(sr * 0.035);
  const bufLen = Math.ceil(segLen * maxStretch) + pad * 2;
  const out = new Float32Array(bufLen);
  const winSum = new Float32Array(bufLen);

  const sampleArray = (arr, pos, fallback) => {
    const idx = clamp(Math.round(pos / hopSamples), 0, arr.length - 1);
    return arr[idx] > 0 ? arr[idx] : fallback;
  };

  let tAna = segStart;
  let tSyn = 0;
  let mPtr = 0;
  let lastWritten = 0;

  while (tAna < segEnd && tSyn < bufLen - pad) {
    while (mPtr + 1 < marks.length && Math.abs(marks[mPtr + 1] - tAna) <= Math.abs(marks[mPtr] - tAna)) {
      mPtr += 1;
    }
    const mark = marks[mPtr];

    const localAnaF0 = sampleArray(f0, mark, 130);
    const localSynF0 = sampleArray(targetF0, tAna, localAnaF0);
    const localStretch = sampleArray(stretch, tAna, 1.0);

    let T_ana = sr / localAnaF0;
    if (mPtr > 0 && mPtr + 1 < marks.length) {
      const avgNeighbor = 0.5 * (marks[mPtr + 1] - marks[mPtr - 1]);
      if (avgNeighbor >= sr / 320 && avgNeighbor <= sr / 70) {
        T_ana = avgNeighbor;
      }
    }
    const T_syn = sr / localSynF0;
    const W = Math.max(12, Math.round(clamp(Math.max(T_ana, T_syn * 0.9), sr / 280, sr / 55)));

    const centerOut = Math.round(tSyn);
    for (let d = -W; d <= W; d++) {
      const outIdx = centerOut + d;
      if (outIdx < 0 || outIdx >= bufLen) continue;
      const anaIdx = mark + d;
      if (anaIdx < 0 || anaIdx >= x.length) continue;

      const w = 0.5 * (1 + Math.cos((Math.PI * d) / W));
      out[outIdx] += x[anaIdx] * w;
      winSum[outIdx] += w;
      if (outIdx > lastWritten) lastWritten = outIdx;
    }

    tSyn += T_syn;
    tAna += T_syn / localStretch;
  }

  const actualLen = Math.max(1, lastWritten + 1);
  const norm = out.slice(0, actualLen);
  for (let i = 0; i < actualLen; i++) {
    norm[i] = winSum[i] > 0.08 ? norm[i] / Math.max(winSum[i], 0.38) : norm[i];
  }
  return norm;
}

function concatSegmentsCrossfaded(parts, sr) {
  const fadeLen = Math.round(sr * 0.005); // 5ms raised-cosine edge blend at voiced/unvoiced seams
  let total = 0;
  for (let i = 0; i < parts.length; i++) {
    total += parts[i].length;
    if (i > 0) {
      const ov = Math.min(fadeLen, parts[i - 1].length >> 1, parts[i].length >> 1);
      total -= ov;
    }
  }
  const result = new Float32Array(Math.max(1, total));
  let pos = 0;
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    const ov = i > 0 ? Math.min(fadeLen, parts[i - 1].length >> 1, seg.length >> 1) : 0;
    const startWrite = pos - ov;
    for (let j = 0; j < ov; j++) {
      const t = (j + 1) / (ov + 1);
      const fadeIn = 0.5 * (1 - Math.cos(Math.PI * t));
      const fadeOut = 1 - fadeIn;
      result[startWrite + j] = result[startWrite + j] * fadeOut + seg[j] * fadeIn;
    }
    if (seg.length > ov) {
      result.set(seg.subarray(ov), startWrite + ov);
    }
    pos = startWrite + seg.length;
  }

  // Soft peak limit <= 0.92
  let peak = 0;
  for (let i = 0; i < result.length; i++) {
    const a = Math.abs(result[i]);
    if (a > peak) peak = a;
  }
  if (peak > 0.92) {
    const scale = 0.92 / peak;
    for (let i = 0; i < result.length; i++) result[i] *= scale;
  }
  return result;
}

export function synthesizeChantBuffer(ctx, decodedBuffer, { style = 'anushtubh' } = {}) {
  if (!ctx || !decodedBuffer || style === 'normal') {
    return { buffer: decodedBuffer, tonicHz: 146.83 };
  }

  const sr = decodedBuffer.sampleRate;
  const x = decodedBuffer.getChannelData(0);
  const { f0, voiced, hopSamples, nFrames } = extractF0Contour(x, sr);

  const voicedVals = [];
  for (let i = 0; i < nFrames; i++) {
    if (voiced[i]) voicedVals.push(f0[i]);
  }
  if (voicedVals.length < 8) {
    return { buffer: decodedBuffer, tonicHz: 146.83 };
  }

  voicedVals.sort((a, b) => a - b);
  const f0Median = clamp(voicedVals[Math.floor(voicedVals.length / 2)], 80, 320);
  const islands = findVoicedIslands(voiced, nFrames);
  if (!islands.length) {
    return { buffer: decodedBuffer, tonicHz: clamp(f0Median * 0.95, 82, 270) };
  }

  const { targetF0, stretch, tonicHz } = buildTargetContours(f0, voiced, islands, f0Median, style, nFrames);
  const polarity = detectDominantPolarity(x, voiced, hopSamples, nFrames);

  // Build alternating voiced / unvoiced segments across full audio
  const parts = [];
  let sampleCursor = 0;
  for (const isl of islands) {
    const vStart = clamp(isl.start * hopSamples, 0, x.length);
    const vEnd = clamp((isl.end + 1) * hopSamples, vStart, x.length);
    if (vStart > sampleCursor) {
      parts.push(x.slice(sampleCursor, vStart));
    }
    const marks = placePitchMarks(x, vStart, vEnd, f0, hopSamples, sr, polarity);
    parts.push(synthesizeVoicedSegment(x, sr, vStart, vEnd, marks, f0, targetF0, stretch, hopSamples));
    sampleCursor = vEnd;
  }
  if (sampleCursor < x.length) {
    parts.push(x.slice(sampleCursor));
  }

  const finalSamples = concatSegmentsCrossfaded(parts, sr);
  const outBuf = ctx.createBuffer(1, finalSamples.length, sr);
  outBuf.copyToChannel(finalSamples, 0);
  return { buffer: outBuf, tonicHz };
}
