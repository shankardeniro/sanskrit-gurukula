// Ranks (Padavī), Achievements (Mudrās), and Daily Quest templates

export const RANKS = [
  { level: 1, minXp: 0, sanskrit: 'आरम्भिकः', iast: 'Ārambhika', title: 'Novice Seeker', desc: 'Taking the very first steps into the sacred script.' },
  { level: 2, minXp: 150, sanskrit: 'अक्षरसाधकः', iast: 'Akṣara-Sādhaka', title: 'Script Apprentice', desc: 'Recognizing the sounds and shapes of Devanagari.' },
  { level: 3, minXp: 350, sanskrit: 'पदज्ञः', iast: 'Pada-Jña', title: 'Word Knower', desc: 'Reading sacred words and conjunct syllables smoothly.' },
  { level: 4, minXp: 650, sanskrit: 'वाक्यवीरः', iast: 'Vākya-Vīra', title: 'Sentence Builder', desc: 'Forming living Sanskrit sentences with verbs and cases.' },
  { level: 5, minXp: 1000, sanskrit: 'सन्धिभेदकः', iast: 'Sandhi-Bhedaka', title: 'Sandhi Breaker', desc: 'Untangling merged shloka words and compound epithets.' },
  { level: 6, minXp: 1450, sanskrit: 'श्लोकरसिकः', iast: 'Śloka-Rasika', title: 'Verse Connoisseur', desc: 'Savoring the meter, prose order, and meaning of shlokas.' },
  { level: 7, minXp: 2000, sanskrit: 'पुराणपाठकः', iast: 'Purāṇa-Pāṭhaka', title: 'Purāṇa Reader', desc: 'Reading classical Purāṇas and Itihāsas directly in Sanskrit!' }
];

export const BADGES = [
  { id: 'first-lesson', icon: '🪔', name: 'Dīpa Lit', sanskrit: 'प्रथमदीपः', desc: 'Complete your very first Sanskrit lesson.' },
  { id: 'vowel-master', icon: '🕉️', name: 'Svara Master', sanskrit: 'स्वरसिद्धः', desc: 'Finish Module 1: Vowels & Mātrās.' },
  { id: 'script-scribe', icon: '🪶', name: 'Varṇamālā Scribe', sanskrit: 'वर्णमालाज्ञः', desc: 'Finish Module 2 & 3: Complete Devanagari Script.' },
  { id: 'sentence-weaver', icon: '🌿', name: 'Vākya Weaver', sanskrit: 'वाक्यशिल्पी', desc: 'Finish Module 4: First Sentences & Verbs.' },
  { id: 'case-detective', icon: '🧭', name: 'Vibhakti Navigator', sanskrit: 'विभक्तिविद्', desc: 'Finish Module 5: Master of the 8 Cases.' },
  { id: 'story-listener', icon: '📜', name: 'Purāṇa Listener', sanskrit: 'कथाश्रोता', desc: 'Finish Module 6: Narrative Storytelling Grammar.' },
  { id: 'sandhi-breaker', icon: '⚡', name: 'Sandhi Breaker', sanskrit: 'सन्धिभेदकः', desc: 'Finish Module 7: Sandhi & Samāsa.' },
  { id: 'purana-reader', icon: '👑', name: 'Purāṇa-Pāṭhaka', sanskrit: 'पुराणपाठकः', desc: 'Finish Module 8: Read real Shlokas & Purāṇas!' },
  { id: 'perfect-score', icon: '✨', name: 'Flawless Recitation', sanskrit: 'शुद्धपाठः', desc: 'Complete any lesson with 100% accuracy.' },
  { id: 'combo-5', icon: '🔥', name: 'Unbroken Flow', sanskrit: 'अखण्डधारा', desc: 'Reach a 5-answer streak inside a lesson.' },
  { id: 'shloka-scholar', icon: '📖', name: 'First Shloka Mastered', sanskrit: 'श्लोकधारकः', desc: 'Study and mark a shloka as Mastered in the Reader.' },
  { id: 'flashcard-devotee', icon: '🎴', name: 'Abhyāsa Devotee', sanskrit: 'अभ्यासरतः', desc: 'Review 15 flashcards in the Abhyāsa Lab.' },
];

export function getRankForXp(xp) {
  let current = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { current, next };
}
