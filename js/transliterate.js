// Client-side exact Devanagari -> Pronunciation converters
// Supports two consistent styles across the entire app:
// 1. 'easy' (Default): Plain, beginner-friendly English pronunciation (Shuklam, Vishnum, Chaturbhujam, Shrutva)
// 2. 'iast': Scholarly IAST transliteration with exact diacritics (śuklām, viṣṇum, caturbhujam, śrutvā)

const VOWELS_IAST = {
  'अ': 'a', 'आ': 'ā', 'इ': 'i', 'ई': 'ī', 'उ': 'u', 'ऊ': 'ū',
  'ऋ': 'ṛ', 'ॠ': 'ṝ', 'ऌ': 'ḷ', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au'
};
const MATRAS_IAST = {
  'ा': 'ā', 'ि': 'i', 'ी': 'ī', 'ु': 'u', 'ू': 'ū', 'ृ': 'ṛ',
  'ॄ': 'ṝ', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au'
};
const CONSONANTS_IAST = {
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ṅ',
  'च': 'c', 'छ': 'ch', 'ज': 'j', 'झ': 'jh', 'ञ': 'ñ',
  'ट': 'ṭ', 'ठ': 'ṭh', 'ड': 'ḍ', 'ढ': 'ḍh', 'ण': 'ṇ',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'ळ': 'ḷ', 'व': 'v',
  'श': 'ś', 'ष': 'ṣ', 'स': 's', 'ह': 'h',
  'क़': 'q', 'ख़': 'k̲h̲', 'ग़': 'ġ', 'ज़': 'z', 'ड़': 'ṛ', 'ढ़': 'ṛh', 'फ़': 'f'
};
const NUKTA_IAST = {
  'क': 'q', 'ख': 'k̲h̲', 'ग': 'ġ', 'ज': 'z', 'ड': 'ṛ', 'ढ': 'ṛh', 'फ': 'f'
};

const VOWELS_EASY = {
  'अ': 'a', 'आ': 'a', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo',
  'ऋ': 'ri', 'ॠ': 'ree', 'ऌ': 'li', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au'
};
const MATRAS_EASY = {
  'ा': 'a', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri',
  'ॄ': 'ree', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au'
};
const CONSONANTS_EASY = {
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
  'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
  'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'ळ': 'l', 'व': 'v',
  'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
  'क़': 'q', 'ख़': 'kh', 'ग़': 'g', 'ज़': 'z', 'ड़': 'r', 'ढ़': 'rh', 'फ़': 'f'
};
const NUKTA_EASY = {
  'क': 'q', 'ख': 'kh', 'ग': 'g', 'ज': 'z', 'ड': 'r', 'ढ': 'rh', 'फ': 'f'
};

const VEDIC_SVARA_RE = /[\u0951-\u0954\u1CD0-\u1CFF\uA8E0-\uA8FF]/g;

export function devToIast(text) {
  if (!text) return '';
  text = text.replace(VEDIC_SVARA_RE, '');
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (CONSONANTS_IAST[ch]) {
      if (text[i + 1] === '़') {
        out += NUKTA_IAST[ch] || CONSONANTS_IAST[ch];
        i += 1;
      } else {
        out += CONSONANTS_IAST[ch];
      }
      const nxt = text[i + 1];
      if (nxt === '्') {
        i += 1;
      } else if (MATRAS_IAST[nxt]) {
        out += MATRAS_IAST[nxt];
        i += 1;
      } else {
        out += 'a';
      }
    } else if (VOWELS_IAST[ch]) {
      out += VOWELS_IAST[ch];
    } else if (ch === 'ं') {
      out += 'ṃ';
    } else if (ch === 'ः') {
      out += 'ḥ';
    } else if (ch === 'ँ') {
      out += 'ṁ';
    } else if (ch === 'ऽ') {
      out += '’';
    } else if (ch === 'ॐ') {
      out += 'om';
    } else if (ch === '।') {
      out += '|';
    } else if (ch === '॥') {
      out += '||';
    } else {
      out += ch;
    }
  }
  return out;
}

export function devToEasyEnglish(text) {
  if (!text) return '';
  text = text.replace(VEDIC_SVARA_RE, '').replace(/ग्ं/g, 'गुं');
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (CONSONANTS_EASY[ch]) {
      if (text[i + 1] === '़') {
        out += NUKTA_EASY[ch] || CONSONANTS_EASY[ch];
        i += 1;
      } else {
        out += CONSONANTS_EASY[ch];
      }
      const nxt = text[i + 1];
      if (nxt === '्') {
        i += 1;
      } else if (MATRAS_EASY[nxt]) {
        out += MATRAS_EASY[nxt];
        i += 1;
      } else {
        out += 'a';
      }
    } else if (VOWELS_EASY[ch]) {
      out += VOWELS_EASY[ch];
    } else if (ch === 'ं') {
      out += 'm';
    } else if (ch === 'ः') {
      out += 'h';
    } else if (ch === 'ँ') {
      out += 'n';
    } else if (ch === 'ऽ') {
      out += "'";
    } else if (ch === 'ॐ') {
      out += 'Om';
    } else if (ch === '।') {
      out += ',';
    } else if (ch === '॥') {
      out += '.';
    } else {
      out += ch;
    }
  }
  // Clean Title Case for every Sanskrit word for effortless English reading (like classic stotra lyrics)
  return out
    .replace(/\s+,/g, ',')
    .replace(/\s+\./g, '.')
    .replace(/(^|[\s(+\/·-])([a-z])/g, (_, sep, letter) => sep + letter.toUpperCase());
}

// Unified formatter that respects user's chosen pronunciation style ('easy' | 'iast')
export function formatPronunciation(devText, style = 'easy', iastFallback = '') {
  if (style === 'iast') {
    return iastFallback || devToIast(devText);
  }
  return devToEasyEnglish(devText);
}
