// 8 Progressive Modules (Zero Knowledge → Reading Real Shlokas & Purāṇas)
// Exercise types supported by lessonRunner.js:
// - 'teach': Concept introduction card (no wrong answer, teaches before testing)
// - 'mcq': Multiple choice (Devanagari / sound / meaning / grammar)
// - 'matra-builder': Combine a consonant + vowel mātrā to build a target syllable
// - 'match': Pair 4 Sanskrit items with their sounds or meanings
// - 'tile-builder': Tap tiles in order to form a Sanskrit sentence or Anvaya (prose order)
// - 'sandhi-split': Split a merged shloka word into its original components

export const CURRICULUM = [
  // =========================================================================
  // MODULE 1: VOWELS & SOUNDS (SVARA & MĀTRĀ)
  // =========================================================================
  {
    id: 'mod-1',
    number: 1,
    title: 'First Voices: Vowels & Mātrās',
    sanskritTitle: 'स्वर-परिचयः',
    subtitle: 'Start from absolute zero. Learn how Sanskrit sounds work and read your first Devanagari vowels.',
    icon: '🪔',
    color: '#C84B31',
    badgeId: 'vowel-master',
    flashcards: [
      { front: 'अ', sub: 'Vowel (Short)', back: 'a', detail: 'Short "u" as in "but" (throat sound)' },
      { front: 'आ', sub: 'Vowel (Long)', back: 'ā', detail: 'Long "a" as in "father" (2 beats)' },
      { front: 'इ / ई', sub: 'Vowels', back: 'i / ī', detail: 'Short "i" (bit) & Long "ee" (see)' },
      { front: 'उ / ऊ', sub: 'Vowels', back: 'u / ū', detail: 'Short "u" (put) & Long "oo" (moon)' },
      { front: 'ए / ओ', sub: 'Compound Vowels', back: 'e / o', detail: 'Pure "ay" (say) & Pure "o" (go)' },
      { front: 'अं / अः', sub: 'Anusvāra & Visarga', back: 'aṃ / aḥ', detail: 'Nasal hum (ṃ) & soft breathy echo (ḥ)' },
    ],
    lessons: [
      {
        id: 'm1-l1',
        title: 'The 6 Core Vowels (अ आ इ ई उ ऊ)',
        xp: 35,
        duration: '3 min',
        steps: [
          {
            type: 'teach',
            badge: 'Welcome to Sanskrit',
            heading: 'Sanskrit is 100% Phonetic!',
            sanskrit: 'संस्कृतम्',
            iast: 'saṃskṛtam',
            body: 'Good news: unlike English, Sanskrit has ZERO silent letters or tricky spelling rules. Every symbol makes one exact sound. Even better, vowels come in Short (1 beat) and Long (2 beats) pairs!',
            cards: [
              { dev: 'अ', iast: 'a', hint: 'Short "u" in but (1 beat)' },
              { dev: 'आ', iast: 'ā', hint: 'Long "a" in father (2 beats)' },
              { dev: 'इ', iast: 'i', hint: 'Short "i" in bit' },
              { dev: 'ई', iast: 'ī', hint: 'Long "ee" in see' },
              { dev: 'उ', iast: 'u', hint: 'Short "u" in put' },
              { dev: 'ऊ', iast: 'ū', hint: 'Long "oo" in moon' },
            ]
          },
          {
            type: 'mcq',
            prompt: 'Which Devanagari letter makes the long "ā" sound (as in "father")?',
            speakText: 'आ',
            options: [
              { label: 'अ', sub: '1 beat' },
              { label: 'आ', sub: 'extra vertical bar = long!' },
              { label: 'उ', sub: '' },
              { label: 'इ', sub: '' }
            ],
            correct: 1,
            explain: 'आ (ā) adds a vertical bar (ा) to अ (a), doubling its length from 1 beat to 2 beats!'
          },
          {
            type: 'mcq',
            prompt: 'Look closely at the curve on top! What sound does ई make?',
            highlight: 'ई',
            speakText: 'ई',
            options: [
              { label: 'Short "i" (bit)' },
              { label: 'Long "ī" (ee in see)' },
              { label: 'Short "u" (put)' },
              { label: 'Long "ā" (father)' }
            ],
            correct: 1,
            explain: 'The little curved flag on top of इ turns it into long ई (ī), as in ईश्वरः (Īśvaraḥ — Lord).'
          },
          {
            type: 'match',
            prompt: 'Match each vowel to its sound!',
            pairs: [
              { left: 'अ', right: 'a (short, as in but)' },
              { left: 'आ', right: 'ā (long, as in father)' },
              { left: 'उ', right: 'u (short, as in put)' },
              { left: 'ऊ', right: 'ū (long, as in moon)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Spot the short "i" vowel (as in इन्द्रः — Indra):',
            options: [
              { label: 'इ' },
              { label: 'ई' },
              { label: 'ऊ' },
              { label: 'अ' }
            ],
            correct: 0,
            explain: 'इ is short "i" (without the top hook). Easy to remember: इ has no hat, ई wears a tall hat!'
          }
        ]
      },
      {
        id: 'm1-l2',
        title: 'Compound Vowels & Sacred Om (ऋ ए ऐ ओ औ)',
        xp: 40,
        duration: '3 min',
        steps: [
          {
            type: 'teach',
            badge: '5 More Vowels',
            heading: 'The Flowing Vowels',
            sanskrit: 'ऋ ए ऐ ओ औ',
            iast: 'ṛ · e · ai · o · au',
            body: 'Sanskrit has one famous vocalic "r" vowel (ऋ as in Ṛṣi, a sage) and four always-long vowels: ए (e), ऐ (ai), ओ (o), औ (au). Notice how adding one extra antenna on top makes ए→ऐ and ओ→औ!',
            cards: [
              { dev: 'ऋ', iast: 'ṛ', hint: 'Rolled "ri" (as in Ṛṣi / Ṛgveda)' },
              { dev: 'ए', iast: 'e', hint: 'Pure "ay" in say' },
              { dev: 'ऐ', iast: 'ai', hint: '"ai" in aisle (1 flag on top)' },
              { dev: 'ओ', iast: 'o', hint: 'Pure "o" in go (like Om!)' },
              { dev: 'औ', iast: 'au', hint: '"ow" in cow (2 flags on top)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Which vowel begins the sacred word ऋषिः (ṛṣiḥ — sage)?',
            highlight: 'ऋषिः',
            speakText: 'ऋषिः',
            options: [
              { label: 'ऋ (ṛ)' },
              { label: 'ए (e)' },
              { label: 'ओ (o)' },
              { label: 'उ (u)' }
            ],
            correct: 0,
            explain: 'ऋ (ṛ) is the unique Sanskrit vowel found in ऋषिः (sage) and कृष्णः (Kṛṣṇa).'
          },
          {
            type: 'match',
            prompt: 'Match these 4 flowing vowels to their sounds:',
            pairs: [
              { left: 'ए', right: 'e (as in say)' },
              { left: 'ऐ', right: 'ai (as in aisle)' },
              { left: 'ओ', right: 'o (as in go)' },
              { left: 'औ', right: 'au (as in cow)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Which letter has TWO top flags and sounds like "au" (ow in cow)?',
            options: [
              { label: 'ओ' },
              { label: 'औ' },
              { label: 'ऐ' },
              { label: 'आ' }
            ],
            correct: 1,
            explain: 'ओ has one top flag (o); औ has two top flags (au)!'
          }
        ]
      },
      {
        id: 'm1-l3',
        title: 'Secret Superpower: Vowel Signs (Mātrās) & Visarga',
        xp: 45,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'How Devanagari Really Works',
            heading: 'Consonants Carry Vowels Like Crowns!',
            sanskrit: 'क · का · कि · की · कु · के · को',
            iast: 'ka · kā · ki · kī · ku · ke · ko',
            body: 'In Sanskrit, full vowel shapes (आ, इ, उ...) are ONLY written at the start of a word. After a consonant (like क = "ka"), vowels shrink into attachable signs called Mātrās! And every plain consonant already has a built-in short "a" sound.',
            cards: [
              { dev: 'क', iast: 'ka', hint: 'Built-in short "a" (no sign needed!)' },
              { dev: 'का', iast: 'kā', hint: 'ा = long ā bar on right' },
              { dev: 'कि', iast: 'ki', hint: 'ि = short i wraps LEFT' },
              { dev: 'की', iast: 'kī', hint: 'ी = long ī wraps RIGHT' },
              { dev: 'कु', iast: 'ku', hint: 'ु = short u curls underneath' },
              { dev: 'के / को', iast: 'ke / ko', hint: 'े = e on top · ो = o bar+flag' }
            ]
          },
          {
            type: 'matra-builder',
            prompt: 'Build the syllable "kā" (long a) using the consonant क:',
            baseConsonant: 'क',
            targetResult: 'का',
            targetIast: 'kā',
            choices: [
              { label: 'ा (ā)', matra: 'ा' },
              { label: 'ि (i)', matra: 'ि' },
              { label: 'ु (u)', matra: 'ु' },
              { label: 'े (e)', matra: 'े' }
            ],
            explain: 'क + ा = का (kā)! Adding the vertical bar on the right always lengthens "a" to "ā".'
          },
          {
            type: 'matra-builder',
            prompt: 'Build the syllable "ki" (short i) — remember, short i wraps to the LEFT!',
            baseConsonant: 'क',
            targetResult: 'कि',
            targetIast: 'ki',
            choices: [
              { label: 'ी (ī)', matra: 'ी' },
              { label: 'ि (i)', matra: 'ि' },
              { label: 'ो (o)', matra: 'ो' },
              { label: 'ु (u)', matra: 'ु' }
            ],
            explain: 'क + ि = कि (ki)! Short ि always reaches over from the left; long ी hooks down on the right (की).'
          },
          {
            type: 'teach',
            badge: 'Essential Shloka Marks',
            heading: 'Anusvāra (ं), Visarga (ः), and Virāma (्)',
            sanskrit: 'रामः · धर्मम् · क्',
            iast: 'rāmaḥ · dharmam · k',
            body: 'You will see these three marks in EVERY single shloka! A dot on top (ं) is a nasal hum. Two dots after a word (ः) is a soft breathy echo ("-ha") — it signals most masculine names like रामः (Rāmaḥ)! A diagonal slash below (्) cuts off the inherent "a".',
            cards: [
              { dev: 'ं', iast: 'ṃ', hint: 'Anusvāra — nasal "m/n" hum' },
              { dev: 'ः', iast: 'ḥ', hint: 'Visarga — soft breathy echo (रामः = rāmaḥ)' },
              { dev: '्', iast: '(mute a)', hint: 'Virāma — removes the "a" (क् = pure k)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'What do the two dots (ः) at the end of देवः (devaḥ — god) tell you to pronounce?',
            highlight: 'देवः',
            speakText: 'देवः',
            options: [
              { label: 'A soft breathy "h" echo (Visarga: devaḥ)' },
              { label: 'A nasal "m" sound' },
              { label: 'Silence the whole word' },
              { label: 'A long "ū" vowel' }
            ],
            correct: 0,
            explain: 'Visarga (ः) is a gentle breathy echo of the vowel before it. You just unlocked one of the most iconic sounds of Sanskrit chanting!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 2: THE SCIENTIFIC CONSONANT GRID (VYAÑJANA)
  // =========================================================================
  {
    id: 'mod-2',
    number: 2,
    title: 'The Scientific Consonant Grid',
    sanskritTitle: 'व्यञ्जन-वर्गाः',
    subtitle: 'Discover how ancient sages arranged consonants anatomically from throat to lips.',
    icon: '🧭',
    color: '#B85D19',
    badgeId: null,
    flashcards: [
      { front: 'क ख ग घ', sub: 'Throat (Ka-varga)', back: 'ka kha ga gha', detail: 'Unvoiced / Aspirated / Voiced / Voiced Aspirated' },
      { front: 'च छ ज झ', sub: 'Palate (Ca-varga)', back: 'ca cha ja jha', detail: 'Like ch / chh / j / jh' },
      { front: 'त थ द ध न', sub: 'Dental (Ta-varga)', back: 'ta tha da dha na', detail: 'Tongue touches upper front teeth' },
      { front: 'प फ ब भ म', sub: 'Lips (Pa-varga)', back: 'pa pha ba bha ma', detail: 'Both lips close together' },
      { front: 'य र ल व', sub: 'Semi-Vowels', back: 'ya ra la va', detail: 'Found in योग, राम, लोक, वेद' },
      { front: 'श ष स ह', sub: 'Sibilants & H', back: 'śa ṣa sa ha', detail: 'Found in शिव, विष्णु, सत्य, हरि' }
    ],
    lessons: [
      {
        id: 'm2-l1',
        title: 'Throat & Palate Sounds (क-वर्ग & च-वर्ग)',
        xp: 40,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'Mouth Map: Back to Front',
            heading: 'Ka-varga (Throat) & Ca-varga (Palate)',
            sanskrit: 'क ख ग घ · च छ ज झ',
            iast: 'ka kha ga gha · ca cha ja jha',
            body: 'Sanskrit organizes 25 consonants into 5 rows by WHERE your tongue touches! Each row follows the exact same 5-step rhythm: plain, breathy (+h), voiced, voiced-breathy (+h), nasal.',
            cards: [
              { dev: 'क', iast: 'ka', hint: 'k (as in karma)' },
              { dev: 'ग', iast: 'ga', hint: 'g (as in guru / gaṅgā)' },
              { dev: 'च', iast: 'ca', hint: 'ch (as in cakra)' },
              { dev: 'ज', iast: 'ja', hint: 'j (as in jala — water)' },
              { dev: 'ख / घ', iast: 'kha / gha', hint: 'Same with a puff of breath!' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Which letter starts the word गुरुः (guruḥ — teacher)?',
            highlight: 'गुरुः',
            speakText: 'गुरुः',
            options: [
              { label: 'ग (ga)' },
              { label: 'क (ka)' },
              { label: 'ज (ja)' },
              { label: 'च (ca)' }
            ],
            correct: 0,
            explain: 'ग (ga) + ु (u) = गु (gu)! You just read the first syllable of गुरुः!'
          },
          {
            type: 'match',
            prompt: 'Match these Throat and Palate consonants:',
            pairs: [
              { left: 'क', right: 'ka' },
              { left: 'ग', right: 'ga' },
              { left: 'च', right: 'ca (ch)' },
              { left: 'ज', right: 'ja' }
            ]
          },
          {
            type: 'matra-builder',
            prompt: 'Build the syllable "gī" (as in गीता — Bhagavad Gītā!):',
            baseConsonant: 'ग',
            targetResult: 'गी',
            targetIast: 'gī',
            choices: [
              { label: 'ि (short i)', matra: 'ि' },
              { label: 'ी (long ī)', matra: 'ी' },
              { label: 'ा (long ā)', matra: 'ा' },
              { label: 'े (e)', matra: 'े' }
            ],
            explain: 'ग + ी = गी (gī)! गीता literally means "Sung / Song"!'
          }
        ]
      },
      {
        id: 'm2-l2',
        title: 'Teeth, Roof & Lips (ट, त & प Vargas)',
        xp: 45,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'From Teeth to Lips',
            heading: 'The Everyday Heroes of Sanskrit',
            sanskrit: 'त द ध न · प ब भ म',
            iast: 'ta da dha na · pa ba bha ma',
            body: 'Moving forward in the mouth: curled-tongue ट ठ ड ढ ण (retroflex), soft-teeth त थ द ध न (dental — think देव deva, धर्म dharma, नमः namaḥ), and lips प फ ब भ म (labial — think परम parama, भक्ति bhakti, मनस् manas)!',
            cards: [
              { dev: 'त / द', iast: 'ta / da', hint: 'Soft dental t & d (देवः devaḥ)' },
              { dev: 'ध / न', iast: 'dha / na', hint: 'Breathy dh (धर्म) & n (नमः)' },
              { dev: 'प / म', iast: 'pa / ma', hint: 'Lip sounds p & m (परम)' },
              { dev: 'भ', iast: 'bha', hint: 'Breathy bh (भगवान् / भक्ति)' },
              { dev: 'ण', iast: 'ṇa', hint: 'Curled-tongue n (नारायण / पुराण!)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Try reading this real Sanskrit word! What does "मन" sound like?',
            highlight: 'मन',
            speakText: 'मन',
            options: [
              { label: 'mana (mind)' },
              { label: 'napa' },
              { label: 'dama' },
              { label: 'tana' }
            ],
            correct: 0,
            explain: 'म (ma) + न (na) = मन (mana, as in मनस् — mind)! You are reading Devanagari words!'
          },
          {
            type: 'mcq',
            prompt: 'Spot the consonant that starts देवः (devaḥ — god / shining one):',
            highlight: 'देवः',
            speakText: 'देवः',
            options: [
              { label: 'द (da) + े (e) = दे' },
              { label: 'त (ta) + े (e) = ते' },
              { label: 'न (na) + े (e) = ने' },
              { label: 'प (pa) + े (e) = पे' }
            ],
            correct: 0,
            explain: 'द (da) with the े (e) flag on top makes दे (de)!'
          },
          {
            type: 'match',
            prompt: 'Match each consonant to its sound:',
            pairs: [
              { left: 'द', right: 'da (as in deva)' },
              { left: 'ध', right: 'dha (as in dharma)' },
              { left: 'न', right: 'na (as in namaḥ)' },
              { left: 'म', right: 'ma (as in mantra)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Look at the word पुराण (Purāṇa)! Which curled-tongue nasal is at the end?',
            highlight: 'पुराण',
            speakText: 'पुराण',
            options: [
              { label: 'ण (ṇa)' },
              { label: 'न (na)' },
              { label: 'म (ma)' },
              { label: 'ग (ga)' }
            ],
            correct: 0,
            explain: 'पुराण (Purāṇa — "ancient / timeless chronicle") ends with retroflex ण (ṇa)!'
          }
        ]
      },
      {
        id: 'm2-l3',
        title: 'Flowing Semi-Vowels & Sibilants (य र ल व · श ष स ह)',
        xp: 45,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'The Final 8 Letters!',
            heading: 'You Can Now Read the Entire Alphabet!',
            sanskrit: 'य र ल व · श ष स ह',
            iast: 'ya ra la va · śa ṣa sa ha',
            body: 'These 8 letters appear in the most beloved words of Sanskrit: योग (yoga), राम (Rāma), लोक (loka — world), वेद (Veda), शिव (Śiva), विष्णु (Viṣṇu), सत्य (satya — truth), and हरि (Hari)!',
            cards: [
              { dev: 'य / र', iast: 'ya / ra', hint: 'योग (yoga) · रामः (rāmaḥ)' },
              { dev: 'ल / व', iast: 'la / va', hint: 'लोकः (world) · वेदः (Veda)' },
              { dev: 'श / ष', iast: 'śa / ṣa', hint: 'Soft sh (शिव) · Curled sh (विष्णु)' },
              { dev: 'स / ह', iast: 'sa / ha', hint: 's (सत्य truth) · h (हरिः Hari)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Read this famous name completely on your own!',
            highlight: 'रामः',
            speakText: 'रामः',
            options: [
              { label: 'rāmaḥ (Rāma)' },
              { label: 'yamaḥ' },
              { label: 'vāmaḥ' },
              { label: 'lābhaḥ' }
            ],
            correct: 0,
            explain: 'र + ा = रा (rā), म (ma), ः (ḥ) → रामः (rāmaḥ)! Bravo!'
          },
          {
            type: 'mcq',
            prompt: 'Now read this sacred word: वेदः',
            highlight: 'वेदः',
            speakText: 'वेदः',
            options: [
              { label: 'vedaḥ (Veda / knowledge)' },
              { label: 'devaḥ (god)' },
              { label: 'śivaḥ (Śiva)' },
              { label: 'hariḥ (Hari)' }
            ],
            correct: 0,
            explain: 'व + े = वे (ve), द (da), ः (ḥ) → वेदः (vedaḥ)! Compare वेदः (vedaḥ) vs देवः (devaḥ) — same two letters swapped!'
          },
          {
            type: 'match',
            prompt: 'Read these 4 real Sanskrit words and match their meanings!',
            pairs: [
              { left: 'शिवः', right: 'Śivaḥ (auspicious Lord)' },
              { left: 'हरिः', right: 'Hariḥ (Lord Viṣṇu)' },
              { left: 'वनम्', right: 'vanam (forest)' },
              { left: 'जलम्', right: 'jalam (water)' }
            ]
          },
          {
            type: 'matra-builder',
            prompt: 'Complete the first syllable of योगः (yogaḥ) by adding the "o" mātrā to य:',
            baseConsonant: 'य',
            targetResult: 'यो',
            targetIast: 'yo',
            choices: [
              { label: 'ो (o)', matra: 'ो' },
              { label: 'े (e)', matra: 'े' },
              { label: 'ौ (au)', matra: 'ौ' },
              { label: 'ा (ā)', matra: 'ा' }
            ],
            explain: 'य + ो = यो (yo) → योगः (yogaḥ — union / discipline)!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 3: CONJUNCTS & SACRED VOCABULARY
  // =========================================================================
  {
    id: 'mod-3',
    number: 3,
    title: 'Conjuncts & Sacred Vocabulary',
    sanskritTitle: 'संयुक्ताक्षर-अभ्यासः',
    subtitle: 'Crack stacked consonant clusters (like धर्म, श्री, ज्ञान, विष्णु) and master 20 essential shloka words.',
    icon: '🪶',
    color: '#9C3D54',
    badgeId: 'script-scribe',
    flashcards: [
      { front: 'धर्मः', sub: 'Noun (m.)', back: 'dharmaḥ', detail: 'Righteousness, cosmic order, duty (र् sits on top as repha!)' },
      { front: 'कर्म', sub: 'Noun (n.)', back: 'karma', detail: 'Action, deed' },
      { front: 'सत्यम्', sub: 'Noun (n.)', back: 'satyam', detail: 'Truth (त् + य = त्य)' },
      { front: 'भक्तिः', sub: 'Noun (f.)', back: 'bhaktiḥ', detail: 'Devotion (क् + त = क्त)' },
      { front: 'ज्ञानम्', sub: 'Noun (n.)', back: 'jñānam', detail: 'Wisdom, spiritual knowledge (ज् + ञ = ज्ञ)' },
      { front: 'विद्या', sub: 'Noun (f.)', back: 'vidyā', detail: 'Learning, knowledge (द् + य = द्य)' },
      { front: 'श्रीः', sub: 'Noun (f.)', back: 'śrīḥ', detail: 'Radiance, fortune, auspiciousness (श् + र = श्र)' },
      { front: 'विष्णुः', sub: 'Noun (m.)', back: 'viṣṇuḥ', detail: 'Lord Viṣṇu (ष् + ण = ष्ण)' }
    ],
    lessons: [
      {
        id: 'm3-l1',
        title: 'How Half-Letters & "R" Hooks Work (धर्म, सत्य, प्र)',
        xp: 50,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'Reading Real Shlokas',
            heading: 'When Two Consonants Touch Without a Vowel',
            sanskrit: 'सत्यम् · धर्मः · प्राणः',
            iast: 'satyam · dharmaḥ · prāṇaḥ',
            body: 'When two consonants sit side-by-side with no vowel between them, the first consonant drops its vertical bar and fuses to the next (त् + य = त्य in सत्यम्). Watch out for the magical letter र (r): BEFORE a consonant it floats as a hook on top (धर्मः = dha-r-maḥ); AFTER a consonant it becomes a diagonal leg underneath (प्राणः = p-r-āṇaḥ)!',
            cards: [
              { dev: 'त्य', iast: 'tya', hint: 'त् + य → सत्यम् (satyam — truth)' },
              { dev: 'र्म', iast: 'rma', hint: 'र् on top + म → धर्मः (dharmaḥ)' },
              { dev: 'प्र', iast: 'pra', hint: 'प + ्र leg → प्राणः (prāṇaḥ — breath)' },
              { dev: 'स्त', iast: 'sta', hint: 'स् + त → नमस्ते (namaste)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Look at the floating "r" hook (repha) on top of म in कर्म! How do you pronounce it?',
            highlight: 'कर्म',
            speakText: 'कर्म',
            options: [
              { label: 'karma (action)' },
              { label: 'krama (order)' },
              { label: 'kama' },
              { label: 'mara' }
            ],
            correct: 0,
            explain: 'The hook on top is ALWAYS pronounced BEFORE the letter it sits on: क + र् + म = karma! Whereas a diagonal leg underneath (क्रम) is pronounced AFTER: krama!'
          },
          {
            type: 'mcq',
            prompt: 'Which word has the diagonal "r" leg AFTER प to spell "prāṇaḥ" (life-force)?',
            options: [
              { label: 'प्राणः' },
              { label: 'पार्णः' },
              { label: 'पाणः' },
              { label: 'राणः' }
            ],
            correct: 0,
            explain: 'प् + र = प्र, plus ा = प्रा → प्राणः (prāṇaḥ)!'
          },
          {
            type: 'match',
            prompt: 'Decode these 4 iconic Sanskrit words containing conjuncts:',
            pairs: [
              { left: 'सत्यम्', right: 'satyam (truth)' },
              { left: 'धर्मः', right: 'dharmaḥ (righteousness)' },
              { left: 'नमस्ते', right: 'namaste (I bow to you)' },
              { left: 'शान्तिः', right: 'śāntiḥ (peace)' }
            ]
          }
        ]
      },
      {
        id: 'm3-l2',
        title: 'The Big 4 Special Ligatures (क्ष त्र ज्ञ श्र)',
        xp: 50,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'Must-Know Ligatures',
            heading: 'Four Shapes That Look Completely New',
            sanskrit: 'क्ष · त्र · ज्ञ · श्र',
            iast: 'kṣa · tra · jña · śra',
            body: 'Four super-common clusters transform into unique shapes you should memorize like new letters. Once you know क्ष, त्र, ज्ञ, श्र, plus द्य (विद्या) and ष्ण (विष्णु), you can read 95%+ of Devanagari fluently!',
            cards: [
              { dev: 'क्ष', iast: 'kṣa', hint: 'क्+ष → क्षेत्रम् (kṣetram — sacred field)' },
              { dev: 'त्र', iast: 'tra', hint: 'त्+र → मन्त्रः (mantraḥ — sacred chant)' },
              { dev: 'ज्ञ', iast: 'jña', hint: 'ज्+ञ → ज्ञानम् (jñānam — wisdom)' },
              { dev: 'श्र', iast: 'śra', hint: 'श्+र → श्रीः (śrīḥ — sacred radiance)' },
              { dev: 'द्य', iast: 'dya', hint: 'द्+य → विद्या (vidyā — learning)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Read this word that begins the Bhagavad Gītā ("धर्मक्षेत्रे"): what is क्षेत्रम्?',
            highlight: 'क्षेत्रम्',
            speakText: 'क्षेत्रम्',
            options: [
              { label: 'kṣetram (field / sacred ground)' },
              { label: 'jñānam (wisdom)' },
              { label: 'śrīḥ (auspiciousness)' },
              { label: 'mantraḥ (chant)' }
            ],
            correct: 0,
            explain: 'क्षे (kṣe) + त्र (tra) + म् (m) = क्षेत्रम् (kṣetram)! Notice it uses TWO of the Big 4 ligatures (क्ष and त्र)!'
          },
          {
            type: 'match',
            prompt: 'Match each special ligature to its famous word:',
            pairs: [
              { left: 'ज्ञानम्', right: 'jñānam (wisdom)' },
              { left: 'श्रीः', right: 'śrīḥ (auspiciousness)' },
              { left: 'मन्त्रः', right: 'mantraḥ (sacred verse)' },
              { left: 'विद्या', right: 'vidyā (knowledge)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Final Script Boss! Read this real 3-word Sanskrit motto:',
            highlight: 'सत्यम् एव जयते',
            speakText: 'सत्यम् एव जयते',
            options: [
              { label: 'satyam eva jayate ("Truth alone triumphs")' },
              { label: 'dharmam eva bhavati' },
              { label: 'śāntim eva dadāti' },
              { label: 'jñānam eva gacchati' }
            ],
            correct: 0,
            explain: 'सत्यम् (truth) एव (alone) जयते (triumphs)! From the Muṇḍaka Upaniṣad — you just read genuine classical Sanskrit script!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 4: FIRST SENTENCES, GENDER & VERBS (KRIYĀPADA & LIṄGA)
  // =========================================================================
  {
    id: 'mod-4',
    number: 4,
    title: 'First Sentences, Genders & Verbs',
    sanskritTitle: 'प्रथमवाक्यानि क्रियापदानि च',
    subtitle: 'Move from reading letters to understanding living Sanskrit sentences! Master 3 genders, 3 numbers, and Present Tense verbs.',
    icon: '🌿',
    color: '#2D7A5E',
    badgeId: 'sentence-weaver',
    flashcards: [
      { front: 'अस्ति', sub: 'Verb (√अस्)', back: 'asti', detail: 'is / exists (3rd Person Singular)' },
      { front: 'भवति', sub: 'Verb (√भू)', back: 'bhavati', detail: 'becomes / happens / is' },
      { front: 'गच्छति', sub: 'Verb (√गम्)', back: 'gacchati', detail: 'goes (3rd Person Singular)' },
      { front: 'पठति', sub: 'Verb (√पठ्)', back: 'paṭhati', detail: 'reads / recites' },
      { front: 'वदति', sub: 'Verb (√वद्)', back: 'vadati', detail: 'speaks / says' },
      { front: 'पश्यति', sub: 'Verb (√दृश्)', back: 'paśyati', detail: 'sees / beholds' },
      { front: 'नमति', sub: 'Verb (√नम्)', back: 'namati', detail: 'bows / salutes' },
      { front: 'अहम् / त्वम् / सः', sub: 'Pronouns', back: 'aham / tvam / saḥ', detail: 'I / You / He' }
    ],
    lessons: [
      {
        id: 'm4-l1',
        title: '3 Genders & The Magic Dual (पुंलिङ्ग, स्त्रीलिङ्ग, नपुंसकलिङ्ग)',
        xp: 50,
        duration: '4 min',
        steps: [
          {
            type: 'teach',
            badge: 'Noun Patterns',
            heading: 'Spot a Noun’s Gender at a Glance!',
            sanskrit: 'रामः (m.) · सीता (f.) · फलम् (n.)',
            iast: 'rāmaḥ · sītā · phalam',
            body: 'Most Sanskrit nouns fall into three super-recognizable ending families: Masculine ends in -अः (-aḥ, e.g., रामः, देवः), Feminine ends in -आ or -ई (-ā/-ī, e.g., सीता, विद्या, देवी), and Neuter ends in -अम् (-am, e.g., फलम् fruit, वनम् forest, ज्ञानम् wisdom).',
            cards: [
              { dev: 'देवः / बालकः', iast: 'devaḥ / bālakaḥ', hint: 'Masculine (-अः)' },
              { dev: 'सीता / देवी', iast: 'sītā / devī', hint: 'Feminine (-आ / -ई)' },
              { dev: 'फलम् / ज्ञानम्', iast: 'phalam / jñānam', hint: 'Neuter (-अम्)' }
            ]
          },
          {
            type: 'teach',
            badge: 'Unique to Sanskrit!',
            heading: 'Singular, DUAL (Two!), and Plural',
            sanskrit: 'रामः (1) · रामौ (2) · रामाः (3+)',
            iast: 'rāmaḥ · rāmau · rāmāḥ',
            body: 'Sanskrit has a special grammatical number just for PAIRS — called Dvivacana (Dual)! You see it everywhere in shlokas: नेत्रे (two eyes), हस्तौ (two hands), चरणौ (two feet), रामलक्ष्मणौ (Rāma and Lakṣmaṇa)!',
            cards: [
              { dev: 'देवः', iast: 'devaḥ', hint: 'One god (Singular)' },
              { dev: 'देवौ', iast: 'devau', hint: 'Two gods (Dual: -औ!)' },
              { dev: 'देवाः', iast: 'devāḥ', hint: 'Many gods (Plural: -आः!)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Looking at the ending, what gender is वनम् (vanam — forest)?',
            highlight: 'वनम्',
            speakText: 'वनम्',
            options: [
              { label: 'Neuter (Napuṃsakaliṅga: ends in -अम्)' },
              { label: 'Masculine (ends in -अः)' },
              { label: 'Feminine (ends in -आ)' },
              { label: 'Dual Masculine (ends in -औ)' }
            ],
            correct: 0,
            explain: 'Words ending in -अम् like वनम् (forest), जलम् (water), सत्यम् (truth), and ज्ञानम् (wisdom) are classic Neuter singular nouns!'
          },
          {
            type: 'mcq',
            prompt: 'In a shloka you see the word "हस्तौ" (hastau — from हस्त = hand). How many hands?',
            highlight: 'हस्तौ',
            speakText: 'हस्तौ',
            options: [
              { label: 'Two hands (Dual -औ)' },
              { label: 'One hand (Singular)' },
              { label: 'Many hands (Plural)' },
              { label: 'No hands' }
            ],
            correct: 0,
            explain: 'The -औ (-au) ending is the signature Masculine Dual — always meaning EXACTLY TWO!'
          },
          {
            type: 'match',
            prompt: 'Match each noun form to its meaning:',
            pairs: [
              { left: 'देवः', right: 'One god (m. sg.)' },
              { left: 'देवौ', right: 'Two gods (m. dual)' },
              { left: 'देवाः', right: 'Many gods (m. pl.)' },
              { left: 'देवी', right: 'Goddess (f. sg.)' }
            ]
          }
        ]
      },
      {
        id: 'm4-l2',
        title: 'Living Verbs: Present Tense (-ति / -तः / -न्ति)',
        xp: 55,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Dhātu (Verb Roots)',
            heading: 'One Ending Unlocks Hundreds of Verbs!',
            sanskrit: 'पठति · गच्छति · वदति · भवति',
            iast: 'paṭhati · gacchati · vadati · bhavati',
            body: 'In Sanskrit, verbs grow from roots (Dhātus). Add -ति for "he/she does", -सि for "you do", and -आमि for "I do"! And for plural ("they do"), swap -ति to -न्ति!',
            cards: [
              { dev: 'सः पठति', iast: 'saḥ paṭhati', hint: 'He reads (-ति)' },
              { dev: 'त्वम् पठसि', iast: 'tvam paṭhasi', hint: 'You read (-सि)' },
              { dev: 'अहम् पठामि', iast: 'aham paṭhāmi', hint: 'I read (-आमि)' },
              { dev: 'ते पठन्ति', iast: 'te paṭhanti', hint: 'They read (-न्ति)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'If गच्छति means "he/she goes", what does "अहं गच्छामि" mean?',
            highlight: 'अहं गच्छामि',
            speakText: 'अहं गच्छामि',
            options: [
              { label: 'I go' },
              { label: 'You go' },
              { label: 'They go' },
              { label: 'He reads' }
            ],
            correct: 0,
            explain: 'अहम् = I, and the -आमि ending ALWAYS means "I"! (Think of "शरणं गच्छामि" — "I go to refuge"!).'
          },
          {
            type: 'match',
            prompt: 'Match these 4 high-frequency shloka verbs:',
            pairs: [
              { left: 'भवति', right: 'becomes / happens' },
              { left: 'पश्यति', right: 'sees / beholds' },
              { left: 'वदति', right: 'speaks / says' },
              { left: 'नमति', right: 'bows / salutes' }
            ]
          },
          {
            type: 'tile-builder',
            prompt: 'Build the Sanskrit sentence: "Rāma speaks truth." (Note: Sanskrit loves Subject–Object–Verb order!)',
            hint: 'Rāma (रामः) + truth (सत्यम्) + speaks (वदति)',
            tiles: ['वदति', 'सत्यम्', 'रामः', 'गच्छति'],
            answer: ['रामः', 'सत्यम्', 'वदति'],
            explain: 'रामः सत्यम् वदति (Rāmaḥ satyam vadati) — "Rāma speaks truth!" You just constructed an authentic Sanskrit sentence!'
          },
          {
            type: 'tile-builder',
            prompt: 'Build: "I read the Veda."',
            hint: 'I (अहम्) + Veda (वेदम्) + read (पठामि)',
            tiles: ['पठति', 'वेदम्', 'अहम्', 'पठामि'],
            answer: ['अहम्', 'वेदम्', 'पठामि'],
            explain: 'अहम् वेदम् पठामि — notice how अहम् ("I") pairs with पठामि (-आमि)!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 5: THE 8 CASES (VIBHAKTI) — THE BACKBONE OF SHLOKAS
  // =========================================================================
  {
    id: 'mod-5',
    number: 5,
    title: 'The 8 Cases: Unlocking Free Word Order',
    sanskritTitle: 'विभक्ति-विज्ञानम्',
    subtitle: 'Shlokas scramble word order for poetic rhythm. Learn the 8 Case endings so you ALWAYS know who did what to whom!',
    icon: '⚖️',
    color: '#2B59C3',
    badgeId: 'case-detective',
    flashcards: [
      { front: 'रामः (1st)', sub: 'Prathamā (Nominative)', back: 'Rāma (subject)', detail: 'Who does the action (-अः)' },
      { front: 'रामम् (2nd)', sub: 'Dvitīyā (Accusative)', back: 'to Rāma / Rāma (object)', detail: 'Direct object or destination (-अम्)' },
      { front: 'रामेण (3rd)', sub: 'Tṛtīyā (Instrumental)', back: 'by / with Rāma', detail: 'Instrument or agent (-एन / -एण)' },
      { front: 'रामाय (4th)', sub: 'Caturthī (Dative)', back: 'for / to Rāma', detail: 'Recipient — used with नमः! (-आय)' },
      { front: 'रामात् (5th)', sub: 'Pañcamī (Ablative)', back: 'from Rāma', detail: 'Source or origin (-आत्)' },
      { front: 'रामस्य (6th)', sub: 'Ṣaṣṭhī (Genitive)', back: 'of Rāma / Rāma’s', detail: 'Possession (-अस्य)' },
      { front: 'रामे (7th)', sub: 'Saptamī (Locative)', back: 'in / on Rāma', detail: 'Location — e.g. वने "in the forest" (-ए)' },
      { front: 'हे राम (8th)', sub: 'Sambodhana (Vocative)', back: 'O Rāma!', detail: 'Direct address in prayer & dialogue' }
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: 'Cases 1–4: Subject, Object, By/With, & To/For',
        xp: 55,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Why Cases Matter for Shlokas',
            heading: 'Endings Replace English Prepositions!',
            sanskrit: 'रामः · रामम् · रामेण · रामाय',
            iast: 'rāmaḥ · rāmam · rāmeṇa · rāmāya',
            body: 'In English, "The king sees Rāma" vs "Rāma sees the king" depends on word order. In Sanskrit poetry, words move freely to fit the rhythm — instead, the ENDING tells you each word’s job!',
            cards: [
              { dev: '1. देवः (-अः)', iast: 'devaḥ', hint: 'Subject: "God [does X]"' },
              { dev: '2. देवम् (-अम्)', iast: 'devam', hint: 'Object: "[sees] God" / "to [forest]"' },
              { dev: '3. देवेन (-एन/एण)', iast: 'devena', hint: 'Instrumental: "by / with God"' },
              { dev: '4. देवाय (-आय)', iast: 'devāya', hint: 'Dative: "to / for God" (नमः शिवाय!)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Look at the famous mantra "ॐ नमः शिवाय" (Om namaḥ śivāya). Why does शिव end in -आय (शिवाय)?',
            highlight: 'नमः शिवाय',
            speakText: 'नमः शिवाय',
            options: [
              { label: '4th Case (Dative: "to Śiva") — always paired with नमः!' },
              { label: '1st Case (Subject)' },
              { label: '3rd Case ("with Śiva")' },
              { label: '2nd Case (Object)' }
            ],
            correct: 0,
            explain: 'Now you understand "नमः शिवाय", "नमो नारायणाय", "गणेशाय नमः"! The -आय ending literally means "to / for" (4th Case / Caturthī)!'
          },
          {
            type: 'mcq',
            prompt: 'Even though the words are scrambled like a shloka, WHO sees WHOM in: "हरिम् पश्यति गुरुः"?',
            highlight: 'हरिम् पश्यति गुरुः',
            speakText: 'हरिम् पश्यति गुरुः',
            options: [
              { label: 'The Guru sees Hari (गुरुः = subject, हरिम् = object)' },
              { label: 'Hari sees the Guru' },
              { label: 'Both see each other' },
              { label: 'The Guru goes with Hari' }
            ],
            correct: 0,
            explain: 'Brilliant! गुरुः (-ः) is 1st Case (the Subject doing the seeing), and हरिम् (-म्) is 2nd Case (the Object being seen) — regardless of word order!'
          },
          {
            type: 'match',
            prompt: 'Match each case of धर्म (dharma) to its meaning:',
            pairs: [
              { left: 'धर्मः', right: 'Dharma (subject)' },
              { left: 'धर्मम्', right: 'Dharma (object)' },
              { left: 'धर्मेण', right: 'by / through dharma' },
              { left: 'धर्माय', right: 'for dharma' }
            ]
          }
        ]
      },
      {
        id: 'm5-l2',
        title: 'Cases 5–8: From, Of, In/On, & O! (The Purāṇa Favorites)',
        xp: 60,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'The Remaining 4 Cases',
            heading: 'Origin, Possession, Location & Direct Address',
            sanskrit: 'वनात् · वनस्य · वने · हे राम',
            iast: 'vanāt · vanasya · vane · he rāma',
            body: 'These 4 endings appear in practically EVERY shloka you will ever read! Memorize -आत् ("from"), -अस्य ("of"), -ए ("in/on"), and bare stem ("O...!").',
            cards: [
              { dev: '5. धनात् (-आत्)', iast: 'dhanāt', hint: 'Ablative: "from wealth"' },
              { dev: '6. धर्मस्य (-अस्य)', iast: 'dharmasya', hint: 'Genitive: "of dharma" (Gītā 4.7!)' },
              { dev: '7. वने / क्षेत्रे (-ए)', iast: 'vane / kṣetre', hint: 'Locative: "in the forest / on the field"' },
              { dev: '8. पार्थ / भारत', iast: 'pārtha / bhārata', hint: 'Vocative: "O Pārtha! / O Bhārata!"' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'The very first word of the Bhagavad Gītā is "धर्मक्षेत्रे" (dharma-kṣetre). What does the -ए ending tell you?',
            highlight: 'धर्मक्षेत्रे',
            speakText: 'धर्मक्षेत्रे',
            options: [
              { label: '"In / on the field of dharma" (7th Case Locative)' },
              { label: '"From the field of dharma" (5th Case)' },
              { label: '"Of the field of dharma" (6th Case)' },
              { label: '"By the field of dharma" (3rd Case)' }
            ],
            correct: 0,
            explain: 'Spot on! -ए is the 7th Case (Saptamī / Locative = "in/on"). So "धर्मक्षेत्रे कुरुक्षेत्रे" = "On the field of dharma, on the field of the Kurus!"'
          },
          {
            type: 'mcq',
            prompt: 'In the Gītā verse "यदा यदा हि धर्मस्य ग्लानिः भवति भारत", what does "धर्मस्य" mean?',
            highlight: 'धर्मस्य',
            speakText: 'धर्मस्य',
            options: [
              { label: 'of dharma (6th Case Genitive)' },
              { label: 'in dharma (7th Case)' },
              { label: 'from dharma (5th Case)' },
              { label: 'for dharma (4th Case)' }
            ],
            correct: 0,
            explain: '-अस्य (-asya) is the unmistakable 6th Case (Ṣaṣṭhī = "of"): धर्मस्य ग्लानिः = "decline OF dharma"!'
          },
          {
            type: 'match',
            prompt: 'Match all 4 endings using वन (forest):',
            pairs: [
              { left: 'वनात्', right: 'from the forest (5th)' },
              { left: 'वनस्य', right: 'of the forest (6th)' },
              { left: 'वने', right: 'in the forest (7th)' },
              { left: 'वनम्', right: 'to the forest (2nd)' }
            ]
          },
          {
            type: 'tile-builder',
            prompt: 'Translate into Sanskrit: "Rāma dwells in the forest."',
            hint: 'रामः (Rāma) + वने (in the forest) + वसति (dwells)',
            tiles: ['वसति', 'वनात्', 'वने', 'रामः'],
            answer: ['रामः', 'वने', 'वसति'],
            explain: 'रामः वने वसति (Rāmaḥ vane vasati)! Notice how वने (-ए) naturally means "in the forest" with no extra word needed for "in"!'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 6: PURĀṆA STORYTELLING GRAMMAR
  // =========================================================================
  {
    id: 'mod-6',
    number: 6,
    title: 'Purāṇa Storytelling Grammar',
    sanskritTitle: 'पुराणकथा-व्याकरणम्',
    subtitle: 'Unlock the exact narrative tools used across all 18 Mahāpurāṇas: "spoke" (उवाच), past participles, and "having done..." (-त्वा)!',
    icon: '📜',
    color: '#7B3F8C',
    badgeId: 'story-listener',
    flashcards: [
      { front: 'उवाच', sub: 'Narrative Past', back: 'uvāca', detail: 'spoke / said (the #1 Purāṇa speaker tag!)' },
      { front: 'दृष्ट्वा', sub: 'Absolutive (-त्वा)', back: 'dṛṣṭvā', detail: 'having seen (√दृश्)' },
      { front: 'श्रुत्वा', sub: 'Absolutive (-त्वा)', back: 'śrutvā', detail: 'having heard (√श्रु)' },
      { front: 'गत्वा', sub: 'Absolutive (-त्वा)', back: 'gatvā', detail: 'having gone (√गम्)' },
      { front: 'नत्वा', sub: 'Absolutive (-त्वा)', back: 'natvā', detail: 'having bowed (√नम्)' },
      { front: 'गतः / गता', sub: 'Past Participle', back: 'gataḥ / gatā', detail: 'went / gone (m. / f.)' },
      { front: 'उक्तम्', sub: 'Past Participle', back: 'uktam', detail: 'was spoken / said' },
      { front: 'तदा / यदा', sub: 'Correlatives', back: 'tadā / yadā', detail: 'then / when' }
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: 'The Purāṇa Formula: उवाच ("Spoke") & -त्वा ("Having Done")',
        xp: 60,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Purāṇa Narrative Secret',
            heading: 'Chaining Actions Together with -त्वा (-tvā)',
            sanskrit: 'श्रुत्वा · दृष्ट्वा · गत्वा · नत्वा',
            iast: 'śrutvā · dṛṣṭvā · gatvā · natvā',
            body: 'Open any chapter of the Bhāgavata, Viṣṇu, or Śiva Purāṇa and you will instantly see two things: (1) "सूत उवाच / श्रीभगवानुवाच" (uvāca = "spoke"), and (2) verbs ending in -त्वा ("having done X") that chain an entire scene together before the main verb!',
            cards: [
              { dev: 'उवाच', iast: 'uvāca', hint: 'spoke / said (e.g. व्यास उवाच)' },
              { dev: 'दृष्ट्वा', iast: 'dṛṣṭvā', hint: 'having seen' },
              { dev: 'श्रुत्वा', iast: 'śrutvā', hint: 'having heard' },
              { dev: 'नत्वा', iast: 'natvā', hint: 'having bowed' },
              { dev: 'कृत्वा', iast: 'kṛtvā', hint: 'having done / made' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'You open the Bhagavad Gītā and see: "श्रीभगवान् उवाच". What does it mean?',
            highlight: 'श्रीभगवान् उवाच',
            speakText: 'श्रीभगवान् उवाच',
            options: [
              { label: 'The Blessed Lord spoke' },
              { label: 'The Blessed Lord went to the forest' },
              { label: 'The Blessed Lord sees' },
              { label: 'Salutations to the Blessed Lord' }
            ],
            correct: 0,
            explain: 'उवाच (uvāca) is the classic epic/Purāṇic perfect tense of √वच् ("to speak"). You will recognize every speaker change in the Purāṇas now!'
          },
          {
            type: 'match',
            prompt: 'Match these 4 Purāṇa storytelling -त्वा verbs:',
            pairs: [
              { left: 'श्रुत्वा', right: 'having heard' },
              { left: 'दृष्ट्वा', right: 'having seen' },
              { left: 'गत्वा', right: 'having gone' },
              { left: 'नत्वा', right: 'having bowed' }
            ]
          },
          {
            type: 'tile-builder',
            prompt: 'Read & assemble this real Purāṇa-style sentence: "Having seen the Guru, the student bowed."',
            hint: 'शिष्यः (student) + गुरुम् (Guru) + दृष्ट्वा (having seen) + अनमत् (bowed)',
            tiles: ['अनमत्', 'गुरुम्', 'दृष्ट्वा', 'शिष्यः'],
            answer: ['शिष्यः', 'गुरुम्', 'दृष्ट्वा', 'अनमत्'],
            explain: 'शिष्यः गुरुम् दृष्ट्वा अनमत्! Notice how clean Purāṇic narrative flow is: Subject → Object → "having seen" → Final past verb!'
          }
        ]
      },
      {
        id: 'm6-l2',
        title: 'Easy Past Tense (-तः) & Correlative Pairs (यदा–तदा, यत्र–तत्र)',
        xp: 60,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Super-Useful Shortcut',
            heading: 'Past Participles (-तः) & When/Then Pairs',
            sanskrit: 'रामः वनं गतः । यदा ... तदा ...',
            iast: 'rāmaḥ vanaṃ gataḥ | yadā ... tadā ...',
            body: 'Classical Sanskrit loves using the simple Past Participle (-तः masc., -ता fem., -तम् neut.) instead of complex past verbs! "रामः वनं गतः" literally means "Rāma (is) gone to the forest" = "Rāma went to the forest." And watch for Y-words paired with T-words: यदा–तदा (when–then), यत्र–तत्र (where–there), यः–सः (who–he)!',
            cards: [
              { dev: 'गतः / गता', iast: 'gataḥ / gatā', hint: 'went (he / she)' },
              { dev: 'दृष्टः / उक्तम्', iast: 'dṛṣṭaḥ / uktam', hint: 'was seen / was said' },
              { dev: 'यदा ... तदा', iast: 'yadā ... tadā', hint: 'when ... then' },
              { dev: 'यत्र ... तत्र', iast: 'yatra ... tatra', hint: 'where ... there' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'Translate this simple epic line: "सीता वनं गता"',
            highlight: 'सीता वनं गता',
            speakText: 'सीता वनं गता',
            options: [
              { label: 'Sītā went to the forest' },
              { label: 'Sītā lives in the forest' },
              { label: 'Rāma came from the forest' },
              { label: 'Sītā saw a tree' }
            ],
            correct: 0,
            explain: 'गता (feminine past participle) agrees with सीता, and वनं (2nd Case) means "to the forest"!'
          },
          {
            type: 'mcq',
            prompt: 'What does this famous proverb mean? "यत्र धर्मः तत्र जयः"',
            highlight: 'यत्र धर्मः तत्र जयः',
            speakText: 'यत्र धर्मः तत्र जयः',
            options: [
              { label: 'Where there is dharma, there is victory!' },
              { label: 'When there is dharma, there is water' },
              { label: 'Who has dharma goes to the forest' },
              { label: 'From dharma comes fear' }
            ],
            correct: 0,
            explain: 'यत्र (where) ... तत्र (there)! This echoes the climactic motto of the Mahābhārata: "यतो धर्मस्ततो जयः"!'
          },
          {
            type: 'match',
            prompt: 'Pair each Sanskrit Y-relative word with its T-correlative partner:',
            pairs: [
              { left: 'यदा (when)', right: 'तदा (then)' },
              { left: 'यत्र (where)', right: 'तत्र (there)' },
              { left: 'यः (he who)', right: 'सः (that one)' },
              { left: 'यथा (just as)', right: 'तथा (so too)' }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 7: SANDHI & SAMĀSA (THE SECRET CODE OF SHLOKAS)
  // =========================================================================
  {
    id: 'mod-7',
    number: 7,
    title: 'The Secret Code: Sandhi & Samāsa',
    sanskritTitle: 'सन्धि-समास-रहस्यम्',
    subtitle: 'Conquer the #1 barrier to reading shlokas! Learn to split fused words (Sandhi) and decode epic compound epithets (Samāsa).',
    icon: '⚡',
    color: '#C76D00',
    badgeId: 'sandhi-breaker',
    flashcards: [
      { front: 'अ/आ + अ/आ = आ', sub: 'Dīrgha Sandhi', back: 'हिम + आलयः = हिमालयः', detail: 'Same vowels merge into one long vowel' },
      { front: 'अ/आ + इ/ई = ए', sub: 'Guṇa Sandhi', back: 'महा + ईश्वरः = महेश्वरः', detail: 'Also देव + इन्द्रः = देवेन्द्रः' },
      { front: 'अ/आ + उ/ऊ = ओ', sub: 'Guṇa Sandhi', back: 'सूर्य + उदयः = सूर्योदयः', detail: 'Also नर + उत्तमः = नरोत्तमः' },
      { front: 'इ + अ = य', sub: 'Yaṇ Sandhi', back: 'इति + आदि = इत्यादि', detail: 'i turns into y before another vowel' },
      { front: 'ः + त = स्त', sub: 'Visarga Sandhi', back: 'नमः + ते = नमस्ते', detail: 'Visarga turns to स before त!' },
      { front: 'ः → ओ / र्', sub: 'Visarga Sandhi', back: 'नमो नमः / गुरुर्ब्रह्मा', detail: 'Visarga becomes ओ or र् before voiced sounds' },
      { front: 'तत्पुरुषः (Tatpuruṣa)', sub: 'Samāsa Compound', back: 'राजपुत्रः / देवालयः', detail: 'King’s son / Abode of gods (last word is main)' },
      { front: 'बहुव्रीहिः (Bahuvrīhi)', sub: 'Samāsa Epithet', back: 'पीताम्बरः / चतुर्मुखः', detail: 'Describes someone else ("yellow-robed one" = Viṣṇu)' }
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: 'Vowel Sandhi: Splitting Merged Shloka Words',
        xp: 65,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Why Words Glue Together',
            heading: 'Sandhi = Natural Sound Blending',
            sanskrit: 'हिमालयः · महेश्वरः · सूर्योदयः · इत्यादि',
            iast: 'himālayaḥ · maheśvaraḥ · sūryodayaḥ · ityādi',
            body: 'When you speak fast, neighboring vowels blend naturally! Sanskrit actually WRITES that blend down. Learn just 4 Vowel Sandhi rules and half the mystery of shlokas vanishes instantly:',
            cards: [
              { dev: 'अ + आ → आ', iast: 'Dīrgha (Long)', hint: 'हिम + आलयः = हिमालयः (Abode of Snow)' },
              { dev: 'अ/आ + इ/ई → ए', iast: 'Guṇa (e)', hint: 'महा + ईश्वरः = महेश्वरः (Great Lord)' },
              { dev: 'अ/आ + उ/ऊ → ओ', iast: 'Guṇa (o)', hint: 'सूर्य + उदयः = सूर्योदयः (Sunrise)' },
              { dev: 'इ + अ/आ → य', iast: 'Yaṇ (y)', hint: 'इति + आदि = इत्यादि (and so forth)' }
            ]
          },
          {
            type: 'sandhi-split',
            prompt: 'Use Guṇa Sandhi (आ + ई = ए) to split this famous divine name from Gurur Brahmā:',
            fusedWord: 'महेश्वरः',
            fusedIast: 'maheśvaraḥ',
            options: [
              { label: 'महा + ईश्वरः', sub: 'Great + Supreme Lord' },
              { label: 'महे + श्वरः', sub: '' },
              { label: 'महा + उश्वरः', sub: '' },
              { label: 'महि + अश्वरः', sub: '' }
            ],
            correct: 0,
            explain: 'महा (great) + ईश्वरः (Lord) → आ + ई merges into ए → महेश्वरः (Maheśvaraḥ)!'
          },
          {
            type: 'sandhi-split',
            prompt: 'Split this Purāṇic title from Nārāyaṇaṃ Namaskṛtya: "नरोत्तमम्" (highest among humans):',
            fusedWord: 'नरोत्तमम्',
            fusedIast: 'narottamam',
            options: [
              { label: 'नर + उत्तमम्', sub: 'human + highest (अ+उ=ओ)' },
              { label: 'नरो + त्तमम्', sub: '' },
              { label: 'नर + इत्तमम्', sub: '' },
              { label: 'नार + आत्तमम्', sub: '' }
            ],
            correct: 0,
            explain: 'नर (man/human) + उत्तमम् (supreme) → अ + उ merges into ओ → नरोत्तमम्!'
          },
          {
            type: 'sandhi-split',
            prompt: 'Split this classic word using Dīrgha Sandhi (अ + अ = आ):',
            fusedWord: 'रामायणम्',
            fusedIast: 'rāmāyaṇam',
            options: [
              { label: 'राम + अयनम्', sub: 'Rāma + journey/path' },
              { label: 'रामा + यणम्', sub: '' },
              { label: 'राम + उयनम्', sub: '' },
              { label: 'रम + आयनम्', sub: '' }
            ],
            correct: 0,
            explain: 'राम + अयनम् ("The Journey of Rāma") merges अ+अ into आ → रामायणम्!'
          }
        ]
      },
      {
        id: 'm7-l2',
        title: 'Visarga Sandhi: The Chameleon Two Dots (ः → ओ / र् / स्)',
        xp: 65,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Essential for Every Shloka',
            heading: 'Why Does नमः Become नमो, नमस्, and गुरुः Become गुरुर्?',
            sanskrit: 'नमस्ते · नमो नमः · गुरुर्ब्रह्मा',
            iast: 'namaste · namo namaḥ · gurur brahmā',
            body: 'The Visarga (ः) is a chameleon that adapts to the sound right after it! Memorize its 3 favorite disguises:',
            cards: [
              { dev: 'ः + त → स्त', iast: 'नमः + ते = नमस्ते', hint: 'Before त/थ, ः becomes स!' },
              { dev: 'अः + voiced → ओ', iast: 'नमः + नमः = नमो नमः', hint: 'Before soft voiced letters, अः becomes ओ!' },
              { dev: 'इः/उः + voiced → र्', iast: 'गुरुः + ब्रह्मा = गुरुर्ब्रह्मा', hint: 'After i/u, ः becomes र् (top hook)!' }
            ]
          },
          {
            type: 'sandhi-split',
            prompt: 'Split the opening word of Gurur Brahmā!',
            fusedWord: 'गुरुर्विष्णुः',
            fusedIast: 'gurur viṣṇuḥ',
            options: [
              { label: 'गुरुः + विष्णुः', sub: 'The Guru (is) Viṣṇu' },
              { label: 'गुरुर् + इष्णुः', sub: '' },
              { label: 'गुरु + र विष्णुः', sub: '' },
              { label: 'गुरोः + विष्णुः', sub: '' }
            ],
            correct: 0,
            explain: 'गुरुः (after उ) + विष्णुः (voiced व) turns ः into the floating र् hook on top of वि → गुरुर्विष्णुः!'
          },
          {
            type: 'sandhi-split',
            prompt: 'Split this refrain from Devī Māhātmyam (Mārkaṇḍeya Purāṇa):',
            fusedWord: 'नमस्तस्यै',
            fusedIast: 'namas tasyai',
            options: [
              { label: 'नमः + तस्यै', sub: 'salutations + to Her' },
              { label: 'नमस् + अस्यै', sub: '' },
              { label: 'नमा + स्तस्यै', sub: '' },
              { label: 'नम + तस्यै', sub: '' }
            ],
            correct: 0,
            explain: 'नमः + तस्यै → before त, Visarga (ः) turns into स → नमस्तस्यै ("salutations to Her")!'
          },
          {
            type: 'sandhi-split',
            prompt: 'Split this Gītā 4.7 word: "ग्लानिर्भवति" (decline arises):',
            fusedWord: 'ग्लानिर्भवति',
            fusedIast: 'glānir bhavati',
            options: [
              { label: 'ग्लानिः + भवति', sub: 'decline + arises/becomes' },
              { label: 'ग्लानि + रभवति', sub: '' },
              { label: 'ग्लानिर् + अवति', sub: '' },
              { label: 'ग्लानः + भवति', sub: '' }
            ],
            correct: 0,
            explain: 'ग्लानिः (after इ) + भवति (voiced भ) turns ः into र् on top of भ → ग्लानिर्भवति!'
          }
        ]
      },
      {
        id: 'm7-l3',
        title: 'Samāsa: Decoding Long Compound Words in Purāṇas',
        xp: 65,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Sanskrit Super-Words',
            heading: 'Four Compound Types That Pack Poetry with Meaning',
            sanskrit: 'देवालयः · महादेवः · रामलक्ष्मणौ · पीताम्बरः',
            iast: 'devālayaḥ · mahādevaḥ · rāma-lakṣmaṇau · pītāmbaraḥ',
            body: 'Instead of writing lots of little case endings, shlokas glue stems together into compounds called Samāsas! Only the LAST word gets a case ending. Here are the 4 main types:',
            cards: [
              { dev: 'देवालयः (Tatpuruṣa)', iast: 'deva + ālayaḥ', hint: '"Abode OF gods" (case relation hidden inside!)' },
              { dev: 'महादेवः (Karmadhāraya)', iast: 'mahā + devaḥ', hint: '"Great God" (Adjective + Noun)' },
              { dev: 'रामलक्ष्मणौ (Dvandva)', iast: 'rāma + lakṣmaṇau', hint: '"Rāma AND Lakṣmaṇa" (notice Dual -औ!)' },
              { dev: 'पीताम्बरः (Bahuvrīhi)', iast: 'pīta + ambaraḥ', hint: '"One whose robe is yellow" → Epithet of Viṣṇu!' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'In the Purāṇas, Lord Brahmā is called "चतुर्मुखः" (four + face = "he who has four faces"). Which Samāsa creates poetic epithets like this?',
            highlight: 'चतुर्मुखः',
            speakText: 'चतुर्मुखः',
            options: [
              { label: 'Bahuvrīhi (possessive epithet referring to someone else)' },
              { label: 'Dvandva ("A and B")' },
              { label: 'Tatpuruṣa ("B of A")' },
              { label: 'Not a compound' }
            ],
            correct: 0,
            explain: 'Bahuvrīhi compounds are everywhere in Stotras and Purāṇas: पीताम्बरः (Viṣṇu), नीलकण्ठः (Blue-throated = Śiva), चतुर्मुखः (Four-faced = Brahmā), दशाननः (Ten-faced = Rāvaṇa)!'
          },
          {
            type: 'match',
            prompt: 'Decode these 4 common Purāṇa compounds:',
            pairs: [
              { left: 'राजपुत्रः', right: 'Son of the king (Tatpuruṣa)' },
              { left: 'सुखदुःखे', right: 'Joy and sorrow (Dvandva)' },
              { left: 'महामुनिः', right: 'Great sage (Karmadhāraya)' },
              { left: 'नीलकण्ठः', right: 'Blue-throated One / Śiva (Bahuvrīhi)' }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // MODULE 8: READING REAL SHLOKAS & PURĀṆAS (ŚLOKA-PĀṬHA)
  // =========================================================================
  {
    id: 'mod-8',
    number: 8,
    title: 'Reading Real Shlokas & Purāṇas',
    sanskritTitle: 'श्लोक-पुराण-पाठः',
    subtitle: 'Put everything together! Master Anuṣṭubh meter, build Anvaya (prose order), and read authentic verses from the Gītā, Viṣṇu Purāṇa & Bhāgavata Purāṇa!',
    icon: '👑',
    color: '#8E2A2A',
    badgeId: 'purana-reader',
    flashcards: [
      { front: 'अनुष्टुभ् (Anuṣṭubh)', sub: 'Meter (Chandas)', back: '8 syllables × 4 quarters', detail: 'The primary 32-syllable meter of Purāṇas, Rāmāyaṇa & Mahābhārata' },
      { front: 'अन्वयः (Anvaya)', sub: 'Reading Strategy', back: 'Natural Prose Order', detail: 'Rearrange a poetic verse into Subject → Object → Verb to understand instantly' },
      { front: 'गुरुः साक्षात् परब्रह्म', sub: 'Guru Gītā', back: 'The Guru is directly the Supreme Reality', detail: 'Equational sentence with implied अस्ति' },
      { front: 'विद्या ददाति विनयम्', sub: 'Hitopadeśa', back: 'Knowledge gives humility', detail: 'Subject (विद्या) + Verb (ददाति) + Object (विनयम्)' },
      { front: 'उत्तरं यत्समुद्रस्य', sub: 'Viṣṇu Purāṇa 2.3.1', back: 'That which is north of the ocean', detail: 'यत् (which) + समुद्रस्य (of the ocean) + उत्तरम् (north)' },
      { front: 'या देवी सर्वभूतेषु', sub: 'Devī Māhātmyam', back: 'That Goddess who in all beings...', detail: 'सर्वभूतेषु = Locative Plural (-एषु = "in all")' }
    ],
    lessons: [
      {
        id: 'm8-l1',
        title: 'The 3-Step Shloka Decoder: Split → Cases → Anvaya',
        xp: 75,
        duration: '5 min',
        steps: [
          {
            type: 'teach',
            badge: 'Your Lifetime Method',
            heading: 'How Scholars Read Any Purāṇa Verse',
            sanskrit: 'विद्या ददाति विनयं विनयाद्याति पात्रताम्',
            iast: 'vidyā dadāti vinayaṃ vinayād yāti pātratām',
            body: 'Every time you meet a new shloka, use this 3-step method: (1) Split Sandhi (विनयाद्याति → विनयात् + याति), (2) Spot the Verb & Case Endings (विद्या 1st = subject, ददाति = gives, विनयम् 2nd = object, विनयात् 5th = "from humility"), (3) Arrange in Anvaya (natural prose order)!',
            cards: [
              { dev: 'Step 1: Padaccheda', iast: 'Split Sandhi', hint: 'Break fused words apart' },
              { dev: 'Step 2: Vibhakti', iast: 'Find Verb & Cases', hint: 'Who (-ः)? Whom (-म्)? Where (-ए)?' },
              { dev: 'Step 3: Anvaya', iast: 'Prose Order', hint: 'Subject → Modifiers → Object → Verb' }
            ]
          },
          {
            type: 'sandhi-split',
            prompt: 'Step 1 (Split Sandhi) on this line from Hitopadeśa: "पात्रत्वाद्धनमाप्नोति"',
            fusedWord: 'धनाद्धर्मम्',
            fusedIast: 'dhanād dharmam',
            options: [
              { label: 'धनात् + धर्मम्', sub: 'from wealth (5th) + dharma (2nd)' },
              { label: 'धनाद् + अर्मम्', sub: '' },
              { label: 'धन + आद्धर्मम्', sub: '' },
              { label: 'धना + धर्मम्', sub: '' }
            ],
            correct: 0,
            explain: 'धनात् ("from wealth", 5th case Ablative) + धर्मम् ("dharma", 2nd case) fuse into धनाद्धर्मम्!'
          },
          {
            type: 'tile-builder',
            prompt: 'Step 3 (Build Anvaya!): Rearrange this real Guru Gītā line into clear Subject → Object/Complement order: "तस्मै श्रीगुरवे नमः"',
            hint: 'To that (तस्मै) + revered Guru (श्रीगुरवे) + salutations (नमः)',
            tiles: ['नमः', 'श्रीगुरवे', 'तस्मै'],
            answer: ['तस्मै', 'श्रीगुरवे', 'नमः'],
            explain: 'तस्मै श्रीगुरवे नमः — "To that revered Guru, salutations!" Both तस्मै and श्रीगुरवे are in the 4th Case (Dative) governed by नमः!'
          },
          {
            type: 'mcq',
            prompt: 'In "विद्या ददाति विनयम्", what is the role of each word?',
            highlight: 'विद्या ददाति विनयम्',
            speakText: 'विद्या ददाति विनयम्',
            options: [
              { label: 'विद्या (Subject: Knowledge) · ददाति (Verb: gives) · विनयम् (Object: humility)' },
              { label: 'विनयम् gives विद्या' },
              { label: 'From knowledge comes humility' },
              { label: 'In knowledge dwells humility' }
            ],
            correct: 0,
            explain: 'You just read and parsed an authentic classical Sanskrit subhāṣita without needing a translation!'
          }
        ]
      },
      {
        id: 'm8-l2',
        title: 'Boss Trial: Reading the Viṣṇu & Bhāgavata Purāṇas!',
        xp: 100,
        duration: '6 min',
        steps: [
          {
            type: 'teach',
            badge: 'Purāṇa Boss Challenge',
            heading: 'Viṣṇu Purāṇa 2.3.1 — In Original Sanskrit',
            sanskrit: 'उत्तरं यत्समुद्रस्य हिमाद्रेश्चैव दक्षिणम् । वर्षं तद्भारतं नाम भारती यत्र सन्ततिः ॥',
            iast: 'uttaraṃ yat samudrasya himādreś caiva dakṣiṇam | varṣaṃ tad bhārataṃ nāma bhāratī yatra santatiḥ ||',
            body: 'Look at that real Purāṇa verse — and notice how MUCH you already recognize! समुद्रस्य (6th case: "of the ocean"), चैव (च+एव = "and indeed"), तद्भारतम् (तत्+भारतम् = "that Bhārata"), यत्र ("where")!',
            cards: [
              { dev: 'उत्तरम् / दक्षिणम्', iast: 'uttaram / dakṣiṇam', hint: 'north / south' },
              { dev: 'समुद्रस्य', iast: 'samudrasya', hint: 'of the ocean (6th Case -स्य!)' },
              { dev: 'वर्षम्', iast: 'varṣam', hint: 'land / region' },
              { dev: 'यत् ... तत्', iast: 'yat ... tat', hint: 'that which ... that (correlative!)' }
            ]
          },
          {
            type: 'mcq',
            prompt: 'In the Viṣṇu Purāṇa verse, what does "समुद्रस्य उत्तरम्" mean?',
            highlight: 'समुद्रस्य उत्तरम्',
            speakText: 'समुद्रस्य उत्तरम्',
            options: [
              { label: 'North of the ocean' },
              { label: 'South of the ocean' },
              { label: 'In the northern ocean' },
              { label: 'From the ocean to the mountain' }
            ],
            correct: 0,
            explain: 'समुद्रस्य (-स्य = 6th case "of the ocean") + उत्तरम् ("north") = "north of the ocean"!'
          },
          {
            type: 'sandhi-split',
            prompt: 'Split "सृजाम्यहम्" from Bhagavad Gītā 4.7 ("तदात्मानं सृजाम्यहम्" — "then I manifest Myself"):',
            fusedWord: 'सृजाम्यहम्',
            fusedIast: 'sṛjāmy aham',
            options: [
              { label: 'सृजामि + अहम्', sub: 'I create/manifest (-आमि) + I (Yaṇ इ+अ=य)' },
              { label: 'सृजाम् + यहम्', sub: '' },
              { label: 'सृजा + म्यहम्', sub: '' },
              { label: 'सृजति + अहम्', sub: '' }
            ],
            correct: 0,
            explain: 'सृजामि (1st Person Sg. "I manifest") + अहम् ("I") → इ before अ turns into य (Yaṇ Sandhi) → सृजाम्यहम्!'
          },
          {
            type: 'tile-builder',
            prompt: 'Final Boss! Arrange this Bhāgavata-style Purāṇa narrative into natural Anvaya order: "The king, having heard the dharma-story, bowed."',
            hint: 'राजा (The king) + धर्मकथाम् (dharma-story) + श्रुत्वा (having heard) + अनमत् (bowed)',
            tiles: ['अनमत्', 'श्रुत्वा', 'राजा', 'धर्मकथाम्'],
            answer: ['राजा', 'धर्मकथाम्', 'श्रुत्वा', 'अनमत्'],
            explain: 'राजा धर्मकथाम् श्रुत्वा अनमत्! Congratulations — you have graduated from zero knowledge to decoding genuine Purāṇic Sanskrit! Head to the Shloka & Purāṇa Reader tab to explore full interactive verses!'
          }
        ]
      }
    ]
  }
];

export function getAllLessons() {
  const list = [];
  for (const mod of CURRICULUM) {
    for (const lesson of mod.lessons) {
      list.push({ ...lesson, moduleId: mod.id, moduleNumber: mod.number, moduleTitle: mod.title, moduleColor: mod.color });
    }
  }
  return list;
}

export function findLesson(lessonId) {
  for (const mod of CURRICULUM) {
    const lesson = mod.lessons.find(l => l.id === lessonId);
    if (lesson) return { module: mod, lesson };
  }
  return null;
}
