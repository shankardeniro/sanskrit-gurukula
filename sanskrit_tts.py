#!/usr/bin/env python3
"""
Authentic Sanskrit Neural TTS Engine
------------------------------------
Converts Devanagari Sanskrit to phonetically exact Telugu/Kannada Unicode script
(1-to-1 orthographic mapping) so Indian Neural TTS voices preserve:
  - Authentic inherent '-a' vowel endings (ZERO Hindi schwa deletion!)
  - Clear short vs. long vowel quantities (hrasva vs. dīrgha)
  - Authentic retroflexes (ṭ ḍ ṇ ṣ), dentals (t d n), and rolled vocalic ṛ (ऋ)
  - Crisp Visarga (ः) breathy echoes and Anusvāra (ं) resonance
  - Warm, natural Indian scholar pronunciation (never European/English!)
"""

import asyncio
import hashlib
import os
import re
import edge_tts

# Available authentic Indian neural voices for Sanskrit recitation
VOICES = {
    "scholar-male": {
        "id": "te-IN-MohanNeural",
        "script": "telugu",
        "rate": "-12%",
        "pitch": "-2Hz",
        "label": "Acharya Mohan (Male · Traditional Sanskrit)",
    },
    "scholar-female": {
        "id": "te-IN-ShrutiNeural",
        "script": "telugu",
        "rate": "-12%",
        "pitch": "+0Hz",
        "label": "Vidushi Shruti (Female · Traditional Sanskrit)",
    },
    "kannada-male": {
        "id": "kn-IN-GaganNeural",
        "script": "kannada",
        "rate": "-12%",
        "pitch": "-2Hz",
        "label": "Pandit Gagan (Male · Clear Syllable Enunciation)",
    },
    "marathi-male": {
        "id": "mr-IN-ManoharNeural",
        "script": "devanagari",
        "rate": "-14%",
        "pitch": "-2Hz",
        "label": "Shastri Manohar (Male · Devanagari / Western India)",
    },
}

DEFAULT_VOICE = "scholar-male"

# Special standalone marks or educational label strings that need clean phonetic forms
SPECIAL_OVERRIDES = {
    "ं": "अं",
    "ः": "अः",
    "्": "क्",
    "ॐ": "ओम्",
    "ा": "आ",
    "ि": "इ",
    "ी": "ई",
    "ु": "उ",
    "ू": "ऊ",
    "ृ": "ऋ",
    "े": "ए",
    "ै": "ऐ",
    "ो": "ओ",
    "ौ": "औ",
}

# Exact Devanagari -> Telugu / Kannada offset (+0x0300 for Telugu, +0x0380 for Kannada)
# Only convert codepoints that exist 1-to-1 in classical Sanskrit
VALID_DEV_OFFSETS = set(
    [0x0902, 0x0903]  # ं ः
    + list(range(0x0905, 0x090C))  # अ आ इ ई उ ऊ ऋ
    + [0x090F, 0x0910, 0x0913, 0x0914]  # ए ऐ ओ औ (maps to LONG ē/ō in Telugu & Kannada!)
    + list(range(0x0915, 0x0929))  # क..न
    + list(range(0x092A, 0x0931))  # प..र
    + [0x0932, 0x0933]  # ल ळ
    + list(range(0x0935, 0x093A))  # व श ष स ह
    + [0x093E, 0x093F, 0x0940, 0x0941, 0x0942, 0x0943]  # ा ि ी ु ू ृ
    + [0x0947, 0x0948, 0x094B, 0x094C, 0x094D]  # े ै ो ौ ्
)


def clean_sanskrit_input(text: str) -> str:
    """Strip UI annotations like '(m.)', numbers '1.', IAST parens, etc., keeping pure Sanskrit."""
    s = text.strip()
    if s in SPECIAL_OVERRIDES:
        return SPECIAL_OVERRIDES[s]

    # Remove parenthetical English/grammar hints e.g. "रामः (m.)" or "1. देवः (-अः)"
    s = re.sub(r"\([^)]*\)", "", s)
    # Remove leading list numbers like "1. " or "5. "
    s = re.sub(r"\b\d+\.\s*", "", s)
    # Replace sacred Om glyph
    s = s.replace("ॐ", "ओम्")
    # Convert UI separators (·, /, —, |, ||, ।, ॥, ...) into clean natural pauses
    s = s.replace("॥", "।").replace("||", "।").replace("|", ",")
    s = re.sub(r"\s*[·/—]+\s*", ", ", s)
    s = re.sub(r"\.\.\.+", ", ", s)
    # Remove any leftover ASCII/Latin/IAST characters and symbols if Devanagari is present
    if re.search(r"[\u0900-\u097F]", s):
        s = re.sub(r"[A-Za-z\u00C0-\u024F\u1E00-\u1EFF0-9_+=\-–→√!?\"'’]+", " ", s)
    s = re.sub(r"\s*,\s*(,\s*)+", ", ", s)
    s = re.sub(r"\s+", " ", s).strip(" ,.")

    if s in SPECIAL_OVERRIDES:
        return SPECIAL_OVERRIDES[s]
    return s


def devanagari_to_dravidian(text: str, target_script: str) -> str:
    """Convert Devanagari Sanskrit text 1-to-1 into Telugu or Kannada Unicode for zero schwa-deletion."""
    if target_script == "devanagari":
        return text

    offset = 0x0300 if target_script == "telugu" else 0x0380
    out = []
    for ch in text:
        cp = ord(ch)
        if cp in VALID_DEV_OFFSETS:
            out.append(chr(cp + offset))
        elif ch == "।":
            out.append(".")
        elif ch == "॥":
            out.append(".")
        elif ch == "ऽ":  # Avagraha (elided 'a' in sandhi — silent pause)
            continue
        else:
            out.append(ch)
    return "".join(out)


def cache_key(text: str, voice_key: str = DEFAULT_VOICE, slow: bool = False) -> str:
    cleaned = clean_sanskrit_input(text)
    raw = f"{voice_key}|{'slow' if slow else 'std'}|{cleaned}".encode("utf-8")
    return hashlib.sha1(raw).hexdigest()[:16]


async def _generate_async(text: str, out_path: str, voice_key: str = DEFAULT_VOICE, slow: bool = False) -> str:
    cfg = VOICES.get(voice_key, VOICES[DEFAULT_VOICE])
    cleaned = clean_sanskrit_input(text)
    if not cleaned:
        raise ValueError("No speakable Sanskrit text found")

    # Convert script for authentic Sanskrit articulation
    script_text = devanagari_to_dravidian(cleaned, cfg["script"])

    # Slightly slower pace for single syllables or learner slow mode
    is_short = len(cleaned.replace(" ", "")) <= 3
    if slow:
        rate = "-28%"
    elif is_short:
        rate = "-18%"
    else:
        rate = cfg["rate"]

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    tmp_path = out_path + ".tmp"
    communicate = edge_tts.Communicate(script_text, voice=cfg["id"], rate=rate, pitch=cfg["pitch"])
    await communicate.save(tmp_path)
    os.replace(tmp_path, out_path)
    return out_path


def synthesize_to_file(text: str, audio_dir: str, voice_key: str = DEFAULT_VOICE, slow: bool = False) -> str:
    key = cache_key(text, voice_key, slow)
    out_path = os.path.join(audio_dir, f"{key}.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 400:
        return out_path
    asyncio.run(_generate_async(text, out_path, voice_key=voice_key, slow=slow))
    return out_path


if __name__ == "__main__":
    # Quick self-test of phonetic script conversion
    samples = ["संस्कृतम्", "अ · आ · इ · ई · उ · ऊ", "ऋषिः", "रामः वनं गच्छति", "धर्मः", "गुरुर्ब्रह्मा गुरुर्विष्णुः"]
    for s in samples:
        c = clean_sanskrit_input(s)
        print(f"{s}  -->  Telugu: {devanagari_to_dravidian(c, 'telugu')}  |  Kannada: {devanagari_to_dravidian(c, 'kannada')}")
