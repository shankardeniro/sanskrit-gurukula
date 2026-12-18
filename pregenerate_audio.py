#!/usr/bin/env python3
"""
Pre-generate authentic Neural Indian Sanskrit audio (.mp3) for every
character, syllable, word, flashcard, and shloka in Sanskrit Gurukula.
"""

import asyncio
import json
import os
import re
import sys
from sanskrit_tts import (
    DEFAULT_VOICE,
    clean_sanskrit_input,
    cache_key,
    _generate_async,
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "js", "data")
AUDIO_DIR = os.path.join(BASE_DIR, "audio")


def extract_sanskrit_phrases():
    """Extract only actual spoken Devanagari fields from the data modules."""
    phrases = set()

    spoken_keys = (
        r"(?:char|word|sanskrit|dev|speakText|highlight|fusedWord|left|front|surface)"
    )

    for fn in ["scriptData.js", "curriculum.js", "shlokas.js", "adityaHridayam.js"]:
        path = os.path.join(DATA_DIR, fn)
        with open(path, "r", encoding="utf-8") as f:
            content = f.read()

        # Match key: '...' pairs for spoken fields
        for m in re.finditer(rf"{spoken_keys}:\s*'([^']+)'", content):
            raw = m.group(1)
            if "→" in raw or "√" in raw:
                continue
            cleaned = clean_sanskrit_input(raw)
            if cleaned and re.search(r"[\u0900-\u097F]", cleaned):
                phrases.add(cleaned)

        # Match tile-builder tiles arrays
        for tm in re.finditer(r"tiles:\s*\[([^\]]+)\]", content):
            for item in re.findall(r"'([^']+)'", tm.group(1)):
                cleaned = clean_sanskrit_input(item)
                if cleaned and re.search(r"[\u0900-\u097F]", cleaned):
                    phrases.add(cleaned)

        # Match full shloka verse blocks from shlokas.js and adityaHridayam.js
        if fn in ("shlokas.js", "adityaHridayam.js"):
            for vm in re.finditer(r"(?:verseLines|lines):\s*\[(.*?)\]", content, re.S):
                lines = re.findall(r"'([^']+)'", vm.group(1))
                if lines:
                    full = clean_sanskrit_input(" ".join(lines))
                    if full:
                        phrases.add(full)
                    first_line = clean_sanskrit_input(lines[0])
                    if first_line:
                        phrases.add(first_line)

    # Also extract all Viṣṇu & Śiva Sahasranāmam verses (2-line & 4-line Dhyānam) from JSON-formatted JS files
    for json_js in ("vishnuSahasranamam.js", "shivaSahasranamam.js"):
        jpath = os.path.join(DATA_DIR, json_js)
        if os.path.exists(jpath):
            with open(jpath, "r", encoding="utf-8") as f:
                jtext = f.read()
            for vm in re.finditer(r'"lines":\s*\[(.*?)\]', jtext, re.S):
                lines = re.findall(r'"([^"]+)"', vm.group(1))
                if lines:
                    full = clean_sanskrit_input(" ".join(lines))
                    if full:
                        phrases.add(full)
                    first_line = clean_sanskrit_input(lines[0])
                    if first_line:
                        phrases.add(first_line)

    # Include key Mātrā builder syllables and quick trace picks
    for syl in [
        "क", "का", "कि", "की", "कु", "कू", "कृ", "के", "कै", "को", "कौ",
        "गी", "यो", "दे", "रा", "ओम्", "अं", "अः", "क्",
    ]:
        phrases.add(syl)

    return sorted(phrases)


async def generate_all(phrases, voice_key=DEFAULT_VOICE, concurrency=6):
    os.makedirs(AUDIO_DIR, exist_ok=True)
    sem = asyncio.Semaphore(concurrency)
    manifest = {}
    manifest_path = os.path.join(AUDIO_DIR, "manifest.json")
    if os.path.exists(manifest_path):
        try:
            with open(manifest_path, "r", encoding="utf-8") as f:
                manifest = json.load(f)
        except Exception:
            manifest = {}

    voice_map = manifest.setdefault(voice_key, {})
    done = 0
    skipped = 0
    errors = []

    async def worker(text):
        nonlocal done, skipped
        key = cache_key(text, voice_key, slow=False)
        fname = f"{key}.mp3"
        out_path = os.path.join(AUDIO_DIR, fname)
        if os.path.exists(out_path) and os.path.getsize(out_path) > 400:
            voice_map[text] = fname
            skipped += 1
            return
        async with sem:
            for attempt in range(3):
                try:
                    await _generate_async(text, out_path, voice_key=voice_key, slow=False)
                    voice_map[text] = fname
                    done += 1
                    if done % 25 == 0:
                        print(f"  Generated {done} / {len(phrases) - skipped} audio files...", flush=True)
                    return
                except Exception as exc:
                    if attempt == 2:
                        errors.append((text, str(exc)))
                    else:
                        await asyncio.sleep(0.8 * (attempt + 1))

    await asyncio.gather(*(worker(p) for p in phrases))

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"Finished [{voice_key}]: {done} generated, {skipped} cached, {len(errors)} errors.")
    if errors:
        print("Errors:", errors[:5])


if __name__ == "__main__":
    phrases = extract_sanskrit_phrases()
    if "--dry-run" in sys.argv:
        print(f"Found {len(phrases)} unique Sanskrit phrases:")
        for p in phrases[:30]:
            print("  -", p)
        print("  ...")
    else:
        voice = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_VOICE
        print(f"Pre-generating {len(phrases)} authentic Sanskrit audio clips with voice '{voice}'...")
        asyncio.run(generate_all(phrases, voice_key=voice))
