// Interactive Shloka & Purāṇa Reader Library
// Every shloka has:
// - verseLines (original Devanagari with sandhi)
// - iastLines (standard scholarly IAST)
// - meter (Chandas)
// - source & difficulty tier (linked to curriculum modules)
// - words: word-by-word breakdown with sandhiSplit, base/root, grammar tag, iast, meaning
// - anvaya: natural prose order (SVO / easy-to-read sequence) with glosses
// - translation & puranicNote

import { VISHNU_SAHASRANAMAM } from './vishnuSahasranamam.js';
import { SHIVA_SAHASRANAMAM } from './shivaSahasranamam.js';
import { LALITA_SAHASRANAMAM } from './lalitaSahasranamam.js';
import { BHAGAVAD_GITA } from './bhagavadGita.js';
import { ADITYA_HRIDAYAM } from './adityaHridayam.js';
import { NARASIMHA_KAVACHAM } from './narasimhaKavacham.js';
import { NARAYANA_KAVACHAM } from './narayanaKavacham.js';
import { HANUMAN_CHALISA } from './hanumanChalisa.js';
import { SRI_RUDRAM } from './sriRudram.js';

export const SHLOKAS = [
  VISHNU_SAHASRANAMAM,
  SHIVA_SAHASRANAMAM,
  LALITA_SAHASRANAMAM,
  BHAGAVAD_GITA,
  ADITYA_HRIDAYAM,
  NARASIMHA_KAVACHAM,
  NARAYANA_KAVACHAM,
  HANUMAN_CHALISA,
  SRI_RUDRAM,
  {
    id: 'guru-vandana',
    title: 'Gurur Brahmā — Invocation to the Teacher',
    source: 'Guru Gītā (Skanda Purāṇa tradition)',
    difficulty: 'Starter (After Module 4)',
    moduleRequired: 1,
    meter: 'Anuṣṭubh (8 syllables × 4 quarters)',
    xpReward: 40,
    verseLines: [
      'गुरुर्ब्रह्मा गुरुर्विष्णुः',
      'गुरुर्देवो महेश्वरः ।',
      'गुरुः साक्षात् परब्रह्म',
      'तस्मै श्रीगुरवे नमः ॥'
    ],
    iastLines: [
      'gurur brahmā gurur viṣṇuḥ',
      'gurur devo maheśvaraḥ |',
      'guruḥ sākṣāt parabrahma',
      'tasmai śrī-gurave namaḥ ||'
    ],
    words: [
      { surface: 'गुरुर्ब्रह्मा', split: 'गुरुः + ब्रह्मा', iast: 'guruḥ + brahmā', root: 'गुरु / ब्रह्मन्', grammar: 'Visarga Sandhi (ः→र्) · Nom. Sg.', meaning: 'The Guru (is) Brahmā (Creator)' },
      { surface: 'गुरुर्विष्णुः', split: 'गुरुः + विष्णुः', iast: 'guruḥ + viṣṇuḥ', root: 'गुरु / विष्णु', grammar: 'Visarga Sandhi (ः→र्) · Nom. Sg.', meaning: 'The Guru (is) Viṣṇu (Preserver)' },
      { surface: 'गुरुर्देवो', split: 'गुरुः + देवः', iast: 'guruḥ + devaḥ', root: 'गुरु / देव', grammar: 'Visarga Sandhi (ः→र्, ः→ओ) · Nom. Sg.', meaning: 'The Guru (is) Lord' },
      { surface: 'महेश्वरः', split: 'महा + ईश्वरः', iast: 'mahā + īśvaraḥ', root: 'महेश्वर (Karmadhāraya)', grammar: 'Guṇa Sandhi (आ+ई=ए) · Nom. Sg.', meaning: 'the Great Lord (Śiva)' },
      { surface: 'गुरुः', split: 'गुरुः', iast: 'guruḥ', root: 'गुरु (m.)', grammar: 'Prathamā (Nom. Sg.)', meaning: 'The Guru' },
      { surface: 'साक्षात्', split: 'साक्षात्', iast: 'sākṣāt', root: 'अव्यय (Indeclinable)', grammar: 'Adverb', meaning: 'directly / visibly / truly' },
      { surface: 'परब्रह्म', split: 'पर + ब्रह्म', iast: 'para + brahma', root: 'परब्रह्मन् (n.)', grammar: 'Karmadhāraya · Nom. Sg.', meaning: 'the Supreme Reality' },
      { surface: 'तस्मै', split: 'तस्मै', iast: 'tasmai', root: 'तद् (Pronoun)', grammar: 'Caturthī (Dat. Sg.) — "to that"', meaning: 'to that (one)' },
      { surface: 'श्रीगुरवे', split: 'श्री + गुरवे', iast: 'śrī-gurave', root: 'श्रीगुरु (m.)', grammar: 'Caturthī (Dat. Sg.) — used with नमः', meaning: 'to the revered Guru' },
      { surface: 'नमः', split: 'नमः', iast: 'namaḥ', root: 'अव्यय (Indeclinable)', grammar: 'Governs Dative (4th Case)', meaning: 'salutations / bow' }
    ],
    anvaya: [
      { dev: 'गुरुः ब्रह्मा (अस्ति)', gloss: 'The Guru is Brahmā' },
      { dev: 'गुरुः विष्णुः (अस्ति)', gloss: 'the Guru is Viṣṇu' },
      { dev: 'गुरुः देवः महेश्वरः (अस्ति)', gloss: 'the Guru is Lord Maheśvara' },
      { dev: 'गुरुः साक्षात् परब्रह्म (अस्ति)', gloss: 'the Guru is directly the Supreme Brahman' },
      { dev: 'तस्मै श्रीगुरवे नमः', gloss: 'salutations to that revered Guru.' }
    ],
    translation: 'The Guru is Brahmā, the Guru is Viṣṇu, the Guru is Lord Maheśvara (Śiva). The Guru is truly the Supreme Reality itself; to that revered Guru, I offer my salutations.',
    puranicNote: 'Notice how Sanskrit often omits the verb "is" (अस्ति) in poetic equational sentences! Also notice how नमः ("salutations") ALWAYS pairs with the 4th Case (Dative): तस्मै श्रीगुरवे ("to that revered Guru").'
  },
  {
    id: 'vidya-vinaya',
    title: 'Vidyā Dadāti Vinayam — The Fruit of Learning',
    source: 'Hitopadeśa (Classical Subhāṣita)',
    difficulty: 'Beginner (After Module 5)',
    moduleRequired: 4,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 45,
    verseLines: [
      'विद्या ददाति विनयं',
      'विनयाद्याति पात्रताम् ।',
      'पात्रत्वाद्धनमाप्नोति',
      'धनाद्धर्मं ततः सुखम् ॥'
    ],
    iastLines: [
      'vidyā dadāti vinayaṃ',
      'vinayād yāti pātratām |',
      'pātratvād dhanam āpnoti',
      'dhanād dharmaṃ tataḥ sukham ||'
    ],
    words: [
      { surface: 'विद्या', split: 'विद्या', iast: 'vidyā', root: 'विद्या (f.)', grammar: 'Prathamā (Nom. Sg.)', meaning: 'Knowledge / learning' },
      { surface: 'ददाति', split: 'ददाति', iast: 'dadāti', root: '√दा (to give)', grammar: 'Laṭ Lakāra (Present 3rd Sg.)', meaning: 'gives' },
      { surface: 'विनयं', split: 'विनयम्', iast: 'vinayam', root: 'विनय (m.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'humility / discipline' },
      { surface: 'विनयाद्याति', split: 'विनयात् + याति', iast: 'vinayāt + yāti', root: 'विनय (Abl.) + √या', grammar: 'Consonant Sandhi (त्+य→द्य)', meaning: 'from humility, one attains' },
      { surface: 'पात्रताम्', split: 'पात्रताम्', iast: 'pātratām', root: 'पात्रता (f.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'worthiness / capability' },
      { surface: 'पात्रत्वाद्धनमाप्नोति', split: 'पात्रत्वात् + धनम् + आप्नोति', iast: 'pātratvāt + dhanam + āpnoti', root: 'पात्रत्व + धन + √आप्', grammar: 'Ablative + Accusative + Present Verb', meaning: 'from worthiness, one obtains wealth' },
      { surface: 'धनाद्धर्मं', split: 'धनात् + धर्मम्', iast: 'dhanāt + dharmam', root: 'धन (Abl.) + धर्म (Acc.)', grammar: 'Consonant Sandhi (त्+ध→द्ध)', meaning: 'from wealth, dharma (righteous action)' },
      { surface: 'ततः', split: 'ततः', iast: 'tataḥ', root: 'अव्यय', grammar: 'Indeclinable ("from that")', meaning: 'and from that / thence' },
      { surface: 'सुखम्', split: 'सुखम्', iast: 'sukham', root: 'सुख (n.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'happiness / peace' }
    ],
    anvaya: [
      { dev: 'विद्या विनयं ददाति', gloss: 'Knowledge gives humility;' },
      { dev: 'विनयात् पात्रतां याति', gloss: 'from humility one reaches worthiness;' },
      { dev: 'पात्रत्वात् धनम् आप्नोति', gloss: 'from worthiness one obtains wealth;' },
      { dev: 'धनात् धर्मम् (आप्नोति)', gloss: 'from wealth, righteous duty (dharma);' },
      { dev: 'ततः सुखम् (आप्नोति)', gloss: 'and from that, true happiness.' }
    ],
    translation: 'True knowledge bestows humility; from humility comes worthiness; from worthiness one attains wealth; from wealth comes righteous action (dharma), and from that flows true happiness.',
    puranicNote: 'This verse is a masterclass in the 5th Case (Pañcamī / Ablative = "from"): विनयात् (from humility), पात्रत्वात् (from worthiness), धनात् (from wealth) — all ending in -आत् (-āt)!'
  },
  {
    id: 'narayanam-namaskritya',
    title: 'Nārāyaṇaṃ Namaskṛtya — The Classic Purāṇa Opening',
    source: 'Mahābhārata & Multiple Purāṇas (Opening Maṅgalācaraṇa)',
    difficulty: 'Intermediate (After Module 6)',
    moduleRequired: 6,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 55,
    verseLines: [
      'नारायणं नमस्कृत्य',
      'नरं चैव नरोत्तमम् ।',
      'देवीं सरस्वतीं व्यासं',
      'ततो जयमुदीरयेत् ॥'
    ],
    iastLines: [
      'nārāyaṇaṃ namaskṛtya',
      'naraṃ caiva narottamam |',
      'devīṃ sarasvatīṃ vyāsaṃ',
      'tato jayam udīrayet ||'
    ],
    words: [
      { surface: 'नारायणं', split: 'नारायणम्', iast: 'nārāyaṇam', root: 'नारायण (m.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'to Lord Nārāyaṇa' },
      { surface: 'नमस्कृत्य', split: 'नमस् + कृत्य', iast: 'namaskṛtya', root: 'नमस् + √कृ (Lyap)', grammar: 'Absolutive ("having bowed")', meaning: 'having bowed down / offered obeisance' },
      { surface: 'नरं', split: 'नरम्', iast: 'naram', root: 'नर (m.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'to Nara (the primal sage)' },
      { surface: 'चैव', split: 'च + एव', iast: 'ca + eva', root: 'Indeclinables', grammar: 'Vṛddhi Sandhi (अ+ए=ऐ)', meaning: 'and indeed' },
      { surface: 'नरोत्तमम्', split: 'नर + उत्तमम्', iast: 'nara + uttamam', root: 'नरोत्तम (Tatpuruṣa)', grammar: 'Guṇa Sandhi (अ+उ=ओ) · Acc. Sg.', meaning: 'the highest among human beings' },
      { surface: 'देवीं', split: 'देवीम्', iast: 'devīm', root: 'देवी (f.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'the Goddess' },
      { surface: 'सरस्वतीं', split: 'सरस्वतीम्', iast: 'sarasvatīm', root: 'सरस्वती (f.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'Sarasvatī (Goddess of learning)' },
      { surface: 'व्यासं', split: 'व्यासम्', iast: 'vyāsam', root: 'व्यास (m.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'Sage Vyāsa (compiler of Purāṇas)' },
      { surface: 'ततो', split: 'ततः', iast: 'tataḥ', root: 'अव्यय', grammar: 'Visarga Sandhi (ः→ओ)', meaning: 'then / thereafter' },
      { surface: 'जयमुदीरयेत्', split: 'जयम् + उदीरयेत्', iast: 'jayam + udīrayet', root: 'जय + उद्-√ईर्', grammar: 'Acc. Sg. + Vidhiliṅ (Optative "should utter")', meaning: 'one should recite "Jaya" (the sacred epic/Purāṇa)' }
    ],
    anvaya: [
      { dev: 'नारायणं च एव नरोत्तमं नरं', gloss: 'Nārāyaṇa and indeed Nara, the best of humans,' },
      { dev: 'देवीं सरस्वतीं व्यासं (च) नमस्कृत्य', gloss: 'Goddess Sarasvatī, and Vyāsa — having bowed to them,' },
      { dev: 'ततः जयम् उदीरयेत्', gloss: 'thereafter one should recite the Jaya (epic/Purāṇa).' }
    ],
    translation: 'Having bowed down to Nārāyaṇa, to Nara the supreme among men, to Goddess Sarasvatī, and to Sage Vyāsa, one should then commence reciting the sacred epic (Jaya).',
    puranicNote: 'You will encounter THIS EXACT VERSE at the start of the Mahābhārata and numerous Purāṇas! Spot the storytelling gem: नमस्कृत्य ("having bowed") links all four objects (ending in -म्) into one sweeping opening gesture.'
  },
  {
    id: 'vishnu-purana-bharata',
    title: 'Uttaraṃ Yat Samudrasya — Geography of Bhārata',
    source: 'Viṣṇu Purāṇa (2.3.1)',
    difficulty: 'Intermediate (After Module 7)',
    moduleRequired: 7,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 60,
    verseLines: [
      'उत्तरं यत्समुद्रस्य',
      'हिमाद्रेश्चैव दक्षिणम् ।',
      'वर्षं तद्भारतं नाम',
      'भारती यत्र सन्ततिः ॥'
    ],
    iastLines: [
      'uttaraṃ yat samudrasya',
      'himādreś caiva dakṣiṇam |',
      'varṣaṃ tad bhārataṃ nāma',
      'bhāratī yatra santatiḥ ||'
    ],
    words: [
      { surface: 'उत्तरं', split: 'उत्तरम्', iast: 'uttaram', root: 'उत्तर (n.)', grammar: 'Nom. Sg. ("north")', meaning: 'north' },
      { surface: 'यत्समुद्रस्य', split: 'यत् + समुद्रस्य', iast: 'yat + samudrasya', root: 'यद् + समुद्र (m.)', grammar: 'Rel. Pronoun + Ṣaṣṭhī (Gen. Sg. "of")', meaning: 'which (lies) of the ocean' },
      { surface: 'हिमाद्रेश्चैव', split: 'हिमाद्रेः + च + एव', iast: 'himādreḥ + ca + eva', root: 'हिम + अद्रि (Snow-Mountain)', grammar: 'Visarga (ः→श्) + Vṛddhi (अ+ए=ऐ) · Gen. Sg.', meaning: 'and indeed of the Himālaya' },
      { surface: 'दक्षिणम्', split: 'दक्षिणम्', iast: 'dakṣiṇam', root: 'दक्षिण (n.)', grammar: 'Nom. Sg. ("south")', meaning: 'south' },
      { surface: 'वर्षं', split: 'वर्षम्', iast: 'varṣam', root: 'वर्ष (n.)', grammar: 'Prathamā (Nom. Sg.)', meaning: 'region / land / continent' },
      { surface: 'तद्भारतं', split: 'तत् + भारतम्', iast: 'tat + bhāratam', root: 'तद् + भारत (n.)', grammar: 'Consonant Sandhi (त्+भ→द्भ)', meaning: 'that (is) Bhārata' },
      { surface: 'नाम', split: 'नाम', iast: 'nāma', root: 'अव्यय', grammar: 'Indeclinable', meaning: 'by name / called' },
      { surface: 'भारती', split: 'भारती', iast: 'bhāratī', root: 'भारती (f. adj.)', grammar: 'Nom. Sg. Fem.', meaning: 'Bhāratī (descendants of Bharata)' },
      { surface: 'यत्र', split: 'यत्र', iast: 'yatra', root: 'अव्यय', grammar: 'Relative Adverb', meaning: 'where' },
      { surface: 'सन्ततिः', split: 'सन्ततिः', iast: 'santatiḥ', root: 'सन्तति (f.)', grammar: 'Prathamā (Nom. Sg.)', meaning: 'progeny / people / lineage' }
    ],
    anvaya: [
      { dev: 'यत् समुद्रस्य उत्तरं', gloss: 'That which is north of the ocean' },
      { dev: 'हिमाद्रेः दक्षिणं च एव (अस्ति)', gloss: 'and south of the snowy mountains (Himālayas),' },
      { dev: 'तत् भारतं नाम वर्षम् (अस्ति)', gloss: 'that land is called Bhārata,' },
      { dev: 'यत्र भारती सन्ततिः (वसति)', gloss: 'where dwell the descendants of Bharata.' }
    ],
    translation: 'The land that lies north of the ocean and south of the snowy Himālayas is called Bhārata, and there dwell the descendants of Bharata.',
    puranicNote: 'One of the most famous verses in all of Purāṇic literature! Look at the elegant यत् ... तत् ("which ... that") correlative pair — you will see यत्/तत् and यत्र/तत्र on almost every page of the Purāṇas.'
  },
  {
    id: 'gita-dharma',
    title: 'Yadā Yadā Hi Dharmasya — The Descent of the Divine',
    source: 'Bhagavad Gītā (4.7 · Mahābhārata)',
    difficulty: 'Intermediate (After Module 7)',
    moduleRequired: 7,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 60,
    verseLines: [
      'यदा यदा हि धर्मस्य',
      'ग्लानिर्भवति भारत ।',
      'अभ्युत्थानमधर्मस्य',
      'तदात्मानं सृजाम्यहम् ॥'
    ],
    iastLines: [
      'yadā yadā hi dharmasya',
      'glānir bhavati bhārata |',
      'abhyutthānam adharmasya',
      'tadātmānaṃ sṛjāmy aham ||'
    ],
    words: [
      { surface: 'यदा यदा', split: 'यदा यदा', iast: 'yadā yadā', root: 'अव्यय', grammar: 'Doubled adverb = "whenever"', meaning: 'Whenever' },
      { surface: 'हि', split: 'हि', iast: 'hi', root: 'अव्यय', grammar: 'Emphatic particle', meaning: 'indeed / surely' },
      { surface: 'धर्मस्य', split: 'धर्मस्य', iast: 'dharmasya', root: 'धर्म (m.)', grammar: 'Ṣaṣṭhī (Gen. Sg. -स्य)', meaning: 'of dharma (righteousness)' },
      { surface: 'ग्लानिर्भवति', split: 'ग्लानिः + भवति', iast: 'glāniḥ + bhavati', root: 'ग्लानि (f.) + √भू', grammar: 'Visarga Sandhi (ः→र्) · Present 3rd Sg.', meaning: 'decline arises / happens' },
      { surface: 'भारत', split: 'भारत', iast: 'bhārata', root: 'भारत (m.)', grammar: 'Sambodhana (Vocative Sg.)', meaning: 'O descendant of Bharata (Arjuna)!' },
      { surface: 'अभ्युत्थानमधर्मस्य', split: 'अभ्युत्थानम् + अधर्मस्य', iast: 'abhyutthānam + adharmasya', root: 'अभि-उत्-√स्था + अधर्म', grammar: 'Nom. Sg. + Gen. Sg. (अ- = "non-")', meaning: 'uprising of unrighteousness (adharma)' },
      { surface: 'तदात्मानं', split: 'तदा + आत्मानम्', iast: 'tadā + ātmānam', root: 'तदा + आत्मन् (m.)', grammar: 'Dīrgha Sandhi (आ+आ=आ) · Acc. Sg.', meaning: 'then, Myself' },
      { surface: 'सृजाम्यहम्', split: 'सृजामि + अहम्', iast: 'sṛjāmi + aham', root: '√सृज् + अस्मद्', grammar: 'Yaṇ Sandhi (इ+अ=य) · 1st Sg. Present', meaning: 'I manifest / create' }
    ],
    anvaya: [
      { dev: 'हे भारत!', gloss: 'O descendant of Bharata!' },
      { dev: 'यदा यदा हि धर्मस्य ग्लानिः', gloss: 'Whenever indeed decline of dharma' },
      { dev: 'अधर्मस्य अभ्युत्थानम् (च) भवति', gloss: 'and uprising of adharma occurs,' },
      { dev: 'तदा अहम् आत्मानं सृजामि', gloss: 'then I manifest Myself.' }
    ],
    translation: 'Whenever there is a decline of righteousness, O Bhārata, and a rise of unrighteousness, then I manifest Myself.',
    puranicNote: 'Look how many core grammar lessons click together here! धर्मस्य ("of dharma" — 6th case), भवति ("becomes" — Module 4 verb!), भारत ("O Bhārata" — Vocative), तदा+आत्मानम् (Long vowel Sandhi), and सृजामि+अहम् (Yaṇ Sandhi इ+अ=य)!'
  },
  {
    id: 'devi-mahatmya',
    title: 'Yā Devī Sarvabhūteṣu — Hymn to the Cosmic Mother',
    source: 'Devī Māhātmyam (Mārkaṇḍeya Purāṇa 5.14–16)',
    difficulty: 'Purāṇa Mastery (Module 8)',
    moduleRequired: 8,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 70,
    verseLines: [
      'या देवी सर्वभूतेषु',
      'विद्यारूपेण संस्थिता ।',
      'नमस्तस्यै नमस्तस्यै',
      'नमस्तस्यै नमो नमः ॥'
    ],
    iastLines: [
      'yā devī sarva-bhūteṣu',
      'vidyā-rūpeṇa saṃsthitā |',
      'namas tasyai namas tasyai',
      'namas tasyai namo namaḥ ||'
    ],
    words: [
      { surface: 'या', split: 'या', iast: 'yā', root: 'यद् (f.)', grammar: 'Prathamā (Nom. Sg. Fem.)', meaning: 'She who' },
      { surface: 'देवी', split: 'देवी', iast: 'devī', root: 'देवी (f.)', grammar: 'Prathamā (Nom. Sg. Fem.)', meaning: 'Goddess' },
      { surface: 'सर्वभूतेषु', split: 'सर्व + भूतेषु', iast: 'sarva-bhūteṣu', root: 'सर्वभूत (Karmadhāraya)', grammar: 'Saptamī (Loc. Pl. -एषु = "in all")', meaning: 'in all living beings' },
      { surface: 'विद्यारूपेण', split: 'विद्या + रूपेण', iast: 'vidyā-rūpeṇa', root: 'विद्यारूप (Tatpuruṣa)', grammar: 'Tṛtīyā (Instr. Sg. -एन/एण = "in the form of")', meaning: 'in the form of wisdom/knowledge' },
      { surface: 'संस्थिता', split: 'सम् + स्थिता', iast: 'saṃsthitā', root: 'सम्-√स्था (Kta Participle)', grammar: 'Past Participle Fem. Nom. Sg.', meaning: 'abides / is established' },
      { surface: 'नमस्तस्यै', split: 'नमः + तस्यै', iast: 'namaḥ + tasyai', root: 'नमः + तद् (f. Dat.)', grammar: 'Visarga Sandhi (ः+त→स्त) · Dative Fem.', meaning: 'salutations to Her' },
      { surface: 'नमो नमः', split: 'नमः + नमः', iast: 'namaḥ + namaḥ', root: 'नमः', grammar: 'Visarga Sandhi (ः→ओ before न)', meaning: 'salutations again and again!' }
    ],
    anvaya: [
      { dev: 'या देवी सर्वभूतेषु', gloss: 'That Goddess who, in all beings,' },
      { dev: 'विद्यारूपेण संस्थिता (अस्ति)', gloss: 'abides in the form of knowledge —' },
      { dev: 'तस्यै नमः, तस्यै नमः, तस्यै नमः, नमः नमः', gloss: 'to Her salutations, to Her salutations, to Her salutations, again and again!' }
    ],
    translation: 'To that Goddess who abides in all beings in the form of wisdom — salutations to Her, salutations to Her, salutations to Her, again and again!',
    puranicNote: 'In the Mārkaṇḍeya Purāṇa, the Devas chant this refrain replacing विद्यारूपेण with शक्तिरूपेण (power), शान्तिरूपेण (peace), दयारूपेण (compassion), and मातृरूपेण (mother). Once you know this pattern, you can immediately read over 20 verses of the Purāṇa!'
  },
  {
    id: 'bhagavata-narrator',
    title: 'Śrī-Śuka Uvāca — Reading Purāṇic Storytelling',
    source: 'Śrīmad Bhāgavata Purāṇa (Narrative Dialogue Pattern)',
    difficulty: 'Purāṇa Mastery (Module 8)',
    moduleRequired: 8,
    meter: 'Anuṣṭubh (Śloka)',
    xpReward: 75,
    verseLines: [
      'श्रीशुक उवाच —',
      'श्रुत्वा धर्मकथां पुण्यां',
      'राजा दृष्ट्वा महामुनिम् ।',
      'नत्वा च चरणौ तस्य',
      'पप्रच्छ विनयान्वितः ॥'
    ],
    iastLines: [
      'śrī-śuka uvāca —',
      'śrutvā dharma-kathāṃ puṇyāṃ',
      'rājā dṛṣṭvā mahā-munim |',
      'natvā ca caraṇau tasya',
      'papraccha vinayānvitaḥ ||'
    ],
    words: [
      { surface: 'श्रीशुक उवाच', split: 'श्रीशुकः + उवाच', iast: 'śrī-śukaḥ + uvāca', root: 'शुक + √वच् (Liṭ Perfect)', grammar: 'Classic Purāṇa speaker tag', meaning: 'Śrī Śuka spoke:' },
      { surface: 'श्रुत्वा', split: 'श्रुत्वा', iast: 'śrutvā', root: '√श्रु (to hear) + क्त्वा', grammar: 'Absolutive ("having heard")', meaning: 'having heard' },
      { surface: 'धर्मकथां', split: 'धर्म + कथाम्', iast: 'dharma-kathām', root: 'धर्मकथा (Tatpuruṣa f.)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'the story of dharma' },
      { surface: 'पुण्यां', split: 'पुण्याम्', iast: 'puṇyām', root: 'पुण्य (adj. f.)', grammar: 'Dvitīyā (Acc. Sg. Fem.)', meaning: 'sacred / purifying' },
      { surface: 'राजा', split: 'राजा', iast: 'rājā', root: 'राजन् (m.)', grammar: 'Prathamā (Nom. Sg.)', meaning: 'the King' },
      { surface: 'दृष्ट्वा', split: 'दृष्ट्वा', iast: 'dṛṣṭvā', root: '√दृश् (to see) + क्त्वा', grammar: 'Absolutive ("having seen")', meaning: 'having seen' },
      { surface: 'महामुनिम्', split: 'महा + मुनिम्', iast: 'mahā-munim', root: 'महामुनि (Karmadhāraya)', grammar: 'Dvitīyā (Acc. Sg.)', meaning: 'the great sage' },
      { surface: 'नत्वा', split: 'नत्वा', iast: 'natvā', root: '√नम् (to bow) + क्त्वा', grammar: 'Absolutive ("having bowed")', meaning: 'having bowed to' },
      { surface: 'चरणौ', split: 'चरणौ', iast: 'caraṇau', root: 'चरण (m.)', grammar: 'Dvivacana (Dual Acc. -औ!)', meaning: 'the two feet' },
      { surface: 'तस्य', split: 'तस्य', iast: 'tasya', root: 'तद् (m.)', grammar: 'Ṣaṣṭhī (Gen. Sg.)', meaning: 'his / of him' },
      { surface: 'पप्रच्छ', split: 'पप्रच्छ', iast: 'papraccha', root: '√प्रच्छ् (to ask · Liṭ)', grammar: 'Narrative Past 3rd Sg.', meaning: 'asked' },
      { surface: 'विनयान्वितः', split: 'विनय + अन्वितः', iast: 'vinaya + anvitaḥ', root: 'विनयान्वित (adj.)', grammar: 'Dīrgha Sandhi · Nom. Sg. Masc.', meaning: 'filled with humility' }
    ],
    anvaya: [
      { dev: 'श्रीशुकः उवाच —', gloss: 'Śrī Śuka spoke:' },
      { dev: 'विनयान्वितः राजा पुण्यां धर्मकथां श्रुत्वा', gloss: 'The humble king, having heard the sacred tale of dharma,' },
      { dev: 'महामुनिम् दृष्ट्वा', gloss: 'having seen the great sage,' },
      { dev: 'तस्य चरणौ च नत्वा', gloss: 'and having bowed to his two feet,' },
      { dev: 'पप्रच्छ', gloss: 'asked...' }
    ],
    translation: 'Śrī Śuka spoke: Having heard the sacred story of dharma, having seen the great sage, and having bowed to his two feet, the humble king inquired...',
    puranicNote: 'This single blueprint powers thousands of chapters across the 18 Mahāpurāṇas! Notice the chain of -त्वा (-tvā) absolutives (श्रुत्वा, दृष्ट्वा, नत्वा) leading up to the final past tense verb (पप्रच्छ), plus the Sanskrit Dual (चरणौ = two feet)!'
  }
];
