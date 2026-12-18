// Complete Sanskrit Varṇamālā (Alphabet) & Phonetic Reference Data
// Strictly ordered according to traditional Pāṇinian articulation points (Sthāna)

export const VOWELS = [
  { char: 'अ', matra: '', name: 'a', iast: 'a', sound: 'u in "but"', duration: 'Short (Hrasva)', place: 'Throat (Kaṇṭhya)', example: { word: 'अग्निः', iast: 'agniḥ', meaning: 'fire' } },
  { char: 'आ', matra: 'ा', name: 'ā', iast: 'ā', sound: 'a in "father"', duration: 'Long (Dīrgha)', place: 'Throat (Kaṇṭhya)', example: { word: 'आकाशः', iast: 'ākāśaḥ', meaning: 'sky / space' } },
  { char: 'इ', matra: 'ि', name: 'i', iast: 'i', sound: 'i in "bit"', duration: 'Short (Hrasva)', place: 'Palate (Tālavya)', example: { word: 'इन्द्रः', iast: 'indraḥ', meaning: 'Indra (king of gods)' } },
  { char: 'ई', matra: 'ी', name: 'ī', iast: 'ī', sound: 'ee in "see"', duration: 'Long (Dīrgha)', place: 'Palate (Tālavya)', example: { word: 'ईश्वरः', iast: 'īśvaraḥ', meaning: 'Supreme Lord' } },
  { char: 'उ', matra: 'ु', name: 'u', iast: 'u', sound: 'u in "put"', duration: 'Short (Hrasva)', place: 'Lips (Oṣṭhya)', example: { word: 'उदकम्', iast: 'udakam', meaning: 'water' } },
  { char: 'ऊ', matra: 'ू', name: 'ū', iast: 'ū', sound: 'oo in "moon"', duration: 'Long (Dīrgha)', place: 'Lips (Oṣṭhya)', example: { word: 'ऊर्जा', iast: 'ūrjā', meaning: 'energy / vitality' } },
  { char: 'ऋ', matra: 'ृ', name: 'ṛ', iast: 'ṛ', sound: 'ri in "rig" (rolled r)', duration: 'Short (Hrasva)', place: 'Roof (Mūrdhanya)', example: { word: 'ऋषिः', iast: 'ṛṣiḥ', meaning: 'sage / seer' } },
  { char: 'ए', matra: 'े', name: 'e', iast: 'e', sound: 'ay in "say" (pure)', duration: 'Long (Compound)', place: 'Throat + Palate', example: { word: 'एकम्', iast: 'ekam', meaning: 'one' } },
  { char: 'ऐ', matra: 'ै', name: 'ai', iast: 'ai', sound: 'ai in "aisle"', duration: 'Long (Diphthong)', place: 'Throat + Palate', example: { word: 'ऐश्वर्यम्', iast: 'aiśvaryam', meaning: 'sovereignty / splendor' } },
  { char: 'ओ', matra: 'ो', name: 'o', iast: 'o', sound: 'o in "go" (pure)', duration: 'Long (Compound)', place: 'Throat + Lips', example: { word: 'ओम्', iast: 'om', meaning: 'sacred syllable Om' } },
  { char: 'औ', matra: 'ौ', name: 'au', iast: 'au', sound: 'ow in "cow"', duration: 'Long (Diphthong)', place: 'Throat + Lips', example: { word: 'औषधम्', iast: 'auṣadham', meaning: 'medicine / herb' } },
];

export const SPECIAL_MARKS = [
  { char: 'अं', mark: 'ं', name: 'Anusvāra', iast: 'ṃ', sound: 'nasal "m/n" hum', desc: 'Adds a nasal resonance after a vowel. Very common at the end of neuter words (e.g., धर्मम् dharmam).' },
  { char: 'अः', mark: 'ः', name: 'Visarga', iast: 'ḥ', sound: 'soft breathy "h" echo', desc: 'A soft breathy exhale echoing the preceding vowel (e.g., रामः rāmaḥ sounds like "rāma-ha"). Marks most masculine singular subjects!' },
  { char: 'क्', mark: '्', name: 'Virāma / Halanta', iast: '(no vowel)', sound: 'cuts off inherent "a"', desc: 'Removes the built-in "a" sound from a consonant so it ends cleanly (e.g., क ka → क् k).' }
];

// The 5x5 Varga (Stop Consonant) Matrix — organized scientifically from back of throat to lips
export const CONSONANT_GROUPS = [
  {
    id: 'ka-varga',
    title: 'Ka-varga (Guttural / Throat)',
    sanskritName: 'कवर्ग — कण्ठ्य',
    mouthTip: 'Back of the tongue touches the soft palate deep in the throat.',
    letters: [
      { char: 'क', iast: 'ka', sound: 'k in "skip" (unaspirated)', type: 'Unvoiced' },
      { char: 'ख', iast: 'kha', sound: 'kh in "inkhorn" (breath puff)', type: 'Unvoiced Aspirated' },
      { char: 'ग', iast: 'ga', sound: 'g in "go"', type: 'Voiced' },
      { char: 'घ', iast: 'gha', sound: 'gh in "loghouse" (breathy g)', type: 'Voiced Aspirated' },
      { char: 'ङ', iast: 'ṅa', sound: 'ng in "sing"', type: 'Nasal' },
    ]
  },
  {
    id: 'ca-varga',
    title: 'Ca-varga (Palatal / Mid-Roof)',
    sanskritName: 'चवर्ग — तालव्य',
    mouthTip: 'Middle of the tongue touches the hard palate.',
    letters: [
      { char: 'च', iast: 'ca', sound: 'ch in "church" (soft)', type: 'Unvoiced' },
      { char: 'छ', iast: 'cha', sound: 'chh with strong breath', type: 'Unvoiced Aspirated' },
      { char: 'ज', iast: 'ja', sound: 'j in "jump"', type: 'Voiced' },
      { char: 'झ', iast: 'jha', sound: 'jh in "hedgehog" (breathy j)', type: 'Voiced Aspirated' },
      { char: 'ञ', iast: 'ña', sound: 'ny in "canyon"', type: 'Nasal' },
    ]
  },
  {
    id: 'tta-varga',
    title: 'Ṭa-varga (Retroflex / Curled Tongue)',
    sanskritName: 'टवर्ग — मूर्धन्य',
    mouthTip: 'Tip of the tongue curls slightly back to tap the roof of the mouth.',
    letters: [
      { char: 'ट', iast: 'ṭa', sound: 'hard t (tongue curled)', type: 'Unvoiced' },
      { char: 'ठ', iast: 'ṭha', sound: 'hard th (curled + breath)', type: 'Unvoiced Aspirated' },
      { char: 'ड', iast: 'ḍa', sound: 'hard d (tongue curled)', type: 'Voiced' },
      { char: 'ढ', iast: 'ḍha', sound: 'hard dh (curled + breath)', type: 'Voiced Aspirated' },
      { char: 'ण', iast: 'ṇa', sound: 'hard n (tongue curled)', type: 'Nasal' },
    ]
  },
  {
    id: 'ta-varga',
    title: 'Ta-varga (Dental / Behind Teeth)',
    sanskritName: 'तवर्ग — दन्त्य',
    mouthTip: 'Tip of the tongue touches the back of your upper front teeth (like Spanish/Italian t & d).',
    letters: [
      { char: 'त', iast: 'ta', sound: 'soft dental t', type: 'Unvoiced' },
      { char: 'थ', iast: 'tha', sound: 'dental t + breath (not English "the")', type: 'Unvoiced Aspirated' },
      { char: 'द', iast: 'da', sound: 'soft dental d', type: 'Voiced' },
      { char: 'ध', iast: 'dha', sound: 'soft dental d + breath (like "dharma")', type: 'Voiced Aspirated' },
      { char: 'न', iast: 'na', sound: 'n in "no" (against teeth)', type: 'Nasal' },
    ]
  },
  {
    id: 'pa-varga',
    title: 'Pa-varga (Labial / Lips)',
    sanskritName: 'पवर्ग — ओष्ठ्य',
    mouthTip: 'Both lips close together and release.',
    letters: [
      { char: 'प', iast: 'pa', sound: 'p in "spin"', type: 'Unvoiced' },
      { char: 'फ', iast: 'pha', sound: 'ph in "uphill" (p + breath)', type: 'Unvoiced Aspirated' },
      { char: 'ब', iast: 'ba', sound: 'b in "bat"', type: 'Voiced' },
      { char: 'भ', iast: 'bha', sound: 'bh in "abhor" (like "bhakti")', type: 'Voiced Aspirated' },
      { char: 'म', iast: 'ma', sound: 'm in "mother"', type: 'Nasal' },
    ]
  },
  {
    id: 'antastha',
    title: 'Semi-Vowels (Antaḥstha)',
    sanskritName: 'अन्तःस्थ',
    mouthTip: 'Flowing sounds midway between vowels and consonants.',
    letters: [
      { char: 'य', iast: 'ya', sound: 'y in "yoga"', type: 'Palatal' },
      { char: 'र', iast: 'ra', sound: 'rolled r (like "Rāma")', type: 'Retroflex' },
      { char: 'ल', iast: 'la', sound: 'l in "lotus"', type: 'Dental' },
      { char: 'व', iast: 'va', sound: 'soft v/w (upper teeth near lower lip)', type: 'Labiodental' },
    ]
  },
  {
    id: 'ushman',
    title: 'Sibilants & Aspirate (Ūṣman)',
    sanskritName: 'ऊष्मन्',
    mouthTip: 'Warm breath passing through a narrow channel.',
    letters: [
      { char: 'श', iast: 'śa', sound: 'sh in "Shiva" (tongue mid-palate)', type: 'Palatal' },
      { char: 'ष', iast: 'ṣa', sound: 'sh in "Vishnu" (tongue curled back)', type: 'Retroflex' },
      { char: 'स', iast: 'sa', sound: 's in "sun" (dental)', type: 'Dental' },
      { char: 'ह', iast: 'ha', sound: 'h in "Hari" (voiced throat breath)', type: 'Glottal' },
    ]
  }
];

export const CONJUNCTS = [
  { char: 'क्ष', parts: 'क् + ष', iast: 'kṣa', example: 'क्षेत्रम् (kṣetram — field / sacred place)' },
  { char: 'त्र', parts: 'त् + र', iast: 'tra', example: 'मन्त्रः (mantraḥ — sacred chant)' },
  { char: 'ज्ञ', parts: 'ज् + ञ', iast: 'jña', example: 'ज्ञानम् (jñānam — wisdom / knowledge)' },
  { char: 'श्र', parts: 'श् + र', iast: 'śra', example: 'श्रीः (śrīḥ — auspiciousness / radiance)' },
  { char: 'प्र', parts: 'प् + र', iast: 'pra', example: 'प्राणः (prāṇaḥ — life breath)' },
  { char: 'द्य', parts: 'द् + य', iast: 'dya', example: 'विद्या (vidyā — learning / knowledge)' },
  { char: 'द्व', parts: 'द् + व', iast: 'dva', example: 'द्वारम् (dvāram — gateway / door)' },
  { char: 'क्त', parts: 'क् + त', iast: 'kta', example: 'भक्तिः (bhaktiḥ — devotion)' },
  { char: 'स्त', parts: 'स् + त', iast: 'sta', example: 'नमस्ते (namaste — I bow to you)' },
  { char: 'र्म', parts: 'र् + म', iast: 'rma', example: 'धर्मः (dharmaḥ — cosmic order / duty)' },
  { char: 'ष्ण', parts: 'ष् + ण', iast: 'ṣṇa', example: 'विष्णुः (viṣṇuḥ — Lord Vishnu)' },
  { char: 'त्त', parts: 'त् + त', iast: 'tta', example: 'तत्त्वम् (tattvam — truth / principle)' },
];

// Helper: combine consonant + vowel matra properly (handling special र + उ/ऊ forms रु / रू)
export function combineSyllable(consonant, matra) {
  if (!matra) return consonant;
  return consonant + matra;
}
