// Complete Śrī Nārāyaṇa Kavacam (श्रीनारायणकवचम्) — Śrīmad Bhāgavatam, Skandha 6, Chapter 8 (Verses 1–42)
// Taught by Sage Viśvarūpa to Indra · Every verse includes authentic Devanagari, IAST,
// section grouping, clear English meaning, word-by-word Sandhi splits, and study notes.

export const NARAYANA_KAVACHAM = {
  id: 'narayana-kavacham',
  isMultiVerse: true,
  title: 'Śrī Nārāyaṇa Kavacam — The Divine Armor of Nārāyaṇa',
  sanskritTitle: 'श्रीनारायणकवचम्',
  source: 'Śrīmad Bhāgavatam (Skandha 6 · Chapter 8 · 42 Verses)',
  difficulty: 'Complete Kavacam (42 Verses)',
  moduleRequired: 1,
  meter: 'Anuṣṭubh, Upajāti, Vasantatilakā & Śārdūlavikrīḍita',
  xpReward: 150,
  localMaster: {
    id: 'narayana-perfect-uchharanam-local',
    src: 'audio/masters/narayana-kavacham.m4a',
    artist: 'Perfect Ucchāraṇam · Studio Chant',
    shortLabel: 'Studio Chant',
    subLabel: 'Ad-Free Local Audio',
    durationSec: 637,
    omitLeadingOmVerses: [12],
    // Exact 10ms vocal-formant breath-valley cut points across all 42 verses (ear-verified)
    verseEnds: {
      1: 26.59, 2: 39.18, 3: 55.66, 4: 71.84, 5: 84.07, 6: 97.01,
      7: 109.07, 8: 121.12, 9: 133.71, 10: 143.85, 11: 157.81, 12: 173.97,
      13: 189.99, 14: 205.93, 15: 222.99, 16: 239.94, 17: 256.85, 18: 273.50,
      19: 289.16, 20: 305.88, 21: 322.70, 22: 339.57, 23: 354.67, 24: 370.54,
      25: 385.74, 26: 400.65, 27: 413.80, 28: 426.80, 29: 439.38, 30: 452.63,
      31: 464.49, 32: 477.48, 33: 489.95, 34: 505.39, 35: 517.43, 36: 529.76,
      37: 542.72, 38: 554.45, 39: 565.48, 40: 585.91, 41: 597.65, 42: 613.73
    },
    verseMidpoints: {
      1: 20.93, 2: 33.61, 3: 49.67, 4: 65.26, 5: 78.03, 6: 91.12,
      7: 103.67, 8: 115.22, 9: 127.99, 10: 140.19, 11: 151.53, 27: 407.23,
      28: 420.73, 29: 433.59, 30: 446.06, 31: 458.26, 32: 470.99, 33: 483.58,
      35: 512.17, 36: 523.54, 37: 536.37, 38: 549.17, 39: 560.26, 41: 591.97,
      42: 608.10
    },
    // Speaker intro windows (chanted before Line 0 starts)
    verseSpeakerTimes: {
      1: [11.94, 14.19], 3: [39.52, 42.37],
      4: [56.02, 59.06], 42: [598.17, 600.96]
    },
    // Per-line [startSec, endSec] windows for all 42 verses (25 x 2L, 16 x 4L Upajāti, 1 x 3L)
    verseLineTimes: {
      1: [[14.91, 20.41], [20.97, 26.35]],
      2: [[26.87, 32.84], [33.62, 38.94]],
      3: [[43.05, 49.04], [49.73, 55.42]],
      4: [[59.55, 64.72], [65.33, 71.60]],
      5: [[72.36, 77.57], [78.14, 83.83]],
      6: [[84.58, 90.57], [91.19, 96.77]],
      7: [[97.42, 103.31], [103.69, 108.83]],
      8: [[109.47, 114.72], [115.30, 120.88]],
      9: [[121.49, 127.24], [128.03, 133.47]],
      10: [[134.26, 139.51], [140.21, 143.61]],
      11: [[144.19, 150.71], [151.65, 157.57]],
      12: [[158.16, 161.76], [161.76, 165.98], [166.57, 169.80], [169.80, 173.73]],
      13: [[174.36, 177.82], [177.82, 181.95], [182.91, 186.07], [186.07, 189.75]],
      14: [[190.55, 194.03], [194.03, 197.84], [198.45, 201.70], [201.70, 205.69]],
      15: [[206.47, 209.94], [209.94, 213.88], [214.73, 218.45], [218.45, 222.75]],
      16: [[223.70, 227.10], [227.10, 231.12], [231.90, 235.38], [235.38, 239.70]],
      17: [[240.42, 243.59], [243.59, 247.60], [248.43, 252.38], [252.38, 256.61]],
      18: [[257.34, 260.95], [260.95, 265.13], [265.78, 269.27], [269.27, 273.26]],
      19: [[274.05, 277.33], [277.33, 281.16], [281.97, 285.17], [285.17, 288.92]],
      20: [[289.83, 293.40], [293.40, 297.47], [298.38, 301.71], [301.71, 305.64]],
      21: [[306.63, 310.16], [310.16, 314.29], [315.21, 318.59], [318.59, 322.46]],
      22: [[323.43, 326.72], [326.72, 330.84], [331.70, 335.41], [335.41, 339.33]],
      23: [[340.03, 343.07], [343.07, 346.79], [347.66, 350.70], [350.70, 354.43]],
      24: [[355.25, 358.34], [358.34, 361.84], [362.45, 366.09], [366.09, 370.30]],
      25: [[371.07, 374.13], [374.13, 377.44], [378.17, 381.63], [381.63, 385.50]],
      26: [[386.37, 389.06], [389.06, 392.34], [393.13, 396.50], [396.50, 400.41]],
      27: [[401.19, 406.60], [407.34, 413.56]],
      28: [[414.26, 419.89], [420.88, 426.56]],
      29: [[427.32, 432.74], [433.65, 439.14]],
      30: [[440.19, 445.39], [446.12, 452.39]],
      31: [[453.15, 457.61], [458.43, 464.25]],
      32: [[465.00, 470.42], [471.35, 477.24]],
      33: [[477.98, 482.92], [483.84, 489.71]],
      34: [[490.37, 493.60], [493.60, 497.40], [498.00, 501.30], [501.30, 505.15]],
      35: [[505.95, 511.35], [512.21, 517.19]],
      36: [[517.93, 522.83], [523.62, 529.52]],
      37: [[530.23, 535.62], [536.45, 542.48]],
      38: [[543.19, 548.58], [549.42, 554.21]],
      39: [[554.93, 559.35], [560.33, 565.24]],
      40: [[565.84, 571.45], [572.55, 577.64], [578.36, 585.67]],
      41: [[586.28, 591.42], [592.11, 597.41]],
      42: [[601.80, 607.26], [608.12, 613.49]]
    },
    anchors: [
      [1, 11.82], [2, 26.75], [3, 39.40], [4, 55.90], [5, 72.24],
      [6, 84.46], [7, 97.30], [8, 109.35], [9, 121.37], [10, 134.14],
      [11, 144.07], [12, 158.04], [13, 174.24], [14, 190.43], [15, 206.35],
      [16, 223.58], [17, 240.30], [18, 257.22], [19, 273.93], [20, 289.71],
      [21, 306.51], [22, 323.31], [23, 339.91], [24, 355.13], [25, 370.95],
      [26, 386.25], [27, 401.07], [28, 414.14], [29, 427.20], [30, 440.07],
      [31, 453.03], [32, 464.88], [33, 477.86], [34, 490.25], [35, 505.83],
      [36, 517.81], [37, 530.11], [38, 543.07], [39, 554.81], [40, 565.72],
      [41, 586.16], [42, 598.05], [43, 613.73]
    ]
  },
  verseLines: [
    'ॐ हरिर्विदध्यान्मम सर्वरक्षां न्यस्ताङ्घ्रिपद्मः पतगेन्द्रपृष्ठे ।',
    'दरारिचर्मासिगदेषुचापपाशान् दधानोऽष्टगुणोऽष्टबाहुः ॥'
  ],
  iastLines: [
    'oṃ harirvidadhyānmama sarvarakṣāṃ nyastāṅghripadmaḥ patagendrapṛṣṭhe |',
    'darāricarmāsigadeṣucāpapāśān dadhāno’ṣṭaguṇo’ṣṭabāhuḥ ||'
  ],
  intro: 'Imparted by Sage Viśvarūpa to Indra in the Śrīmad Bhāgavatam (6.8), the Śrī Nārāyaṇa Kavacam is the archetypal shield-hymn (kavaca) of Vedic literature. Beginning with purification and Aṣṭākṣara/Dvādaśākṣara Nyāsa, it invokes Lord Nārāyaṇa’s Avatāras, hourly guardians, cosmic weapons, and Narasiṃha’s roar for complete fearless protection across all realms.',
  sections: [
    { id: 'intro', title: 'I. Parīkṣit’s Question & Śuka’s Introduction', range: [1, 3], displayRange: '1–3' },
    { id: 'nyasa', title: 'II. Purification & Sacred Nyāsa', range: [4, 11], displayRange: '4–11' },
    { id: 'avatar-shield', title: 'III. Core Kavaca — Avatāra & Hourly Protection', range: [12, 21], displayRange: '12–21' },
    { id: 'weapons', title: 'IV. Divine Weapons & Banishing All Fear', range: [22, 34], displayRange: '22–34' },
    { id: 'phala', title: 'V. Phalaśruti & The Legend of Sage Kauśika', range: [35, 40], displayRange: '35–40' },
    { id: 'victory', title: 'VI. Śuka’s Blessing & Indra’s Victory', range: [41, 42], displayRange: '41–42' }
  ],
  verses: [
    {
      num: 1,
      section: 'intro',
      speaker: 'Śrī Rājovāca · श्रीराजोवाच',
      lines: [
        'येन गुप्तः सहस्राक्षः सवाहानरिसैनिकान् ।',
        'क्रीडन्निव विनिर्जित्य त्रैलोक्यं बुभुजे श्रियम् ॥'
      ],
      iast: [
        'yena guptaḥ sahasrākṣaḥ savāhānarisainikān |',
        'krīḍanniva vinirjitya trailokyaṃ bubhuje śriyam ||'
      ],
      meaning: 'King Parīkṣit inquired: Protected by which sacred shield did the thousand-eyed Indra conquer the enemy armies along with their mounts as though merely at play, and enjoy the sovereignty and splendour of the three worlds?',
      words: [
        { surface: 'येन गुप्तः', split: 'येन + गुप्तः', meaning: 'protected by which (instrumental referring to kavaca/varma)' },
        { surface: 'सहस्राक्षः', split: 'सहस्र + अक्षः', meaning: 'the thousand-eyed Lord Indra' },
        { surface: 'सवाहानरिसैनिकान्', split: 'सवाहान् + अरि + सैनिकान्', meaning: 'enemy soldiers together with their steeds/chariots' },
        { surface: 'क्रीडन्निव विनिर्जित्य', split: 'क्रीडन् + इव + विनिर्जित्य', meaning: 'having utterly conquered as if playfully' },
        { surface: 'बुभुजे श्रियम्', split: 'बुभुजे + श्रियम्', meaning: 'enjoyed the royal glory (Perfect tense of √भुज्)' }
      ],
      note: 'Opens Canto 6, Chapter 8 of the Śrīmad Bhāgavatam with King Parīkṣit’s eager request to Śukadeva Gosvāmī.'
    },
    {
      num: 2,
      section: 'intro',
      speaker: '',
      lines: [
        'भगवंस्तन्ममाख्याहि वर्म नारायणात्मकम् ।',
        'यथाऽऽततायिनः शत्रून् येन गुप्तोऽजयन्मृधे ॥'
      ],
      iast: [
        'bhagavaṃstanmamākhyāhi varma nārāyaṇātmakam |',
        'yathā’’tatāyinaḥ śatrūn yena gupto’jayanmṛdhe ||'
      ],
      meaning: 'O revered Sage, please recount to me that divine armor imbued with the power of Lord Nārāyaṇa, safeguarded by which Indra vanquished his fierce aggressors in battle.',
      words: [
        { surface: 'भगवंस्तन्ममाख्याहि', split: 'भगवन् + तत् + मम + आख्याहि', meaning: 'O revered one, please tell me that' },
        { surface: 'वर्म नारायणात्मकम्', split: 'वर्म + नारायण + आत्मकम्', meaning: 'the armor whose very essence is Nārāyaṇa' },
        { surface: 'आततायिनः शत्रून्', split: 'आततायिनः + शत्रून्', meaning: 'violent, aggressive foes' },
        { surface: 'अजयन्मृधे', split: 'अजयत् + मृधे', meaning: 'he conquered in battle (Imperfect tense)' }
      ],
      note: 'वर्म (varma) is neuter (“armor/mail”), synonymous with कवचम् (kavacam).'
    },
    {
      num: 3,
      section: 'intro',
      speaker: 'Śrī Śuka Uvāca · श्रीशुक उवाच',
      lines: [
        'वृतः पुरोहितस्त्वाष्ट्रो महेन्द्रायानुपृच्छते ।',
        'नारायणाख्यं वर्माहं तदिहैकमनाः शृणु ॥'
      ],
      iast: [
        'vṛtaḥ purohitastvāṣṭro mahendrāyānupṛcchate |',
        'nārāyaṇākhyaṃ varmāhaṃ tadihaikamanāḥ śṛṇu ||'
      ],
      meaning: 'Śrī Śuka spoke: Chosen as the royal priest of the gods, Viśvarūpa (son of Tvaṣṭṛ) taught this armor named Nārāyaṇa to Indra when he humbly inquired. Listen to it now with a focused, single-pointed mind.',
      words: [
        { surface: 'वृतः पुरोहितः', split: 'वृतः + पुरोहितः', meaning: 'appointed as royal preceptor/priest' },
        { surface: 'त्वाष्ट्रो', split: 'त्वाष्ट्रः', meaning: 'Viśvarūpa, son of Tvaṣṭṛ' },
        { surface: 'महेन्द्रायानुपृच्छते', split: 'महेन्द्राय + अनुपृच्छते', meaning: 'to Mahendra (Indra) who was inquiring (Dative)' },
        { surface: 'एकमनाः शृणु', split: 'एकमनाः + शृणु', meaning: 'listen with one-pointed attention (Imperative)' }
      ],
      note: 'Notice how अनुपृच्छते (“inquiring”) is in the Dative singular matching महेन्द्राय.'
    },
    {
      num: 4,
      section: 'nyasa',
      speaker: 'Śrī Viśvarūpa Uvāca · श्रीविश्वरूप उवाच',
      lines: [
        'धौताङ्घ्रिपाणिराचम्य सपवित्र उदङ्मुखः ।',
        'कृतस्वाङ्गकरन्यासो मन्त्राभ्यां वाग्यतः शुचिः ॥'
      ],
      iast: [
        'dhautāṅghripāṇirācamya sapavitra udaṅmukhaḥ |',
        'kṛtasvāṅgakaranyāso mantrābhyāṃ vāgyataḥ śuciḥ ||'
      ],
      meaning: 'Viśvarūpa instructed: Having washed feet and hands, sipped purifying water (ācamana), worn a kuśa-grass pavitra ring, and seated facing north in silence and purity, one should perform Nyāsa on the body and hands using the two sacred mantras.',
      words: [
        { surface: 'धौताङ्घ्रिपाणिः', split: 'धौत + अङ्घ्रि + पाणिः', meaning: 'with washed feet and hands' },
        { surface: 'आचम्य', split: 'आ + चम्य (gerund)', meaning: 'having performed ceremonial water sipping' },
        { surface: 'उदङ्मुखः', split: 'उदक् + मुखः', meaning: 'facing north' },
        { surface: 'कृतस्वाङ्गकरन्यासो', split: 'कृत + स्व + अङ्ग + कर + न्यासः', meaning: 'having performed limb and hand Nyāsa' },
        { surface: 'वाग्यतः शुचिः', split: 'वाक् + यतः + शुचिः', meaning: 'restrained in speech and inwardly pure' }
      ],
      note: 'मन्त्राभ्याम् (Dual Instrumental) refers to the 8-syllable (Aṣṭākṣara) and 12-syllable (Dvādaśākṣara) mantras introduced in vv. 6–7.'
    },
    {
      num: 5,
      section: 'nyasa',
      speaker: '',
      lines: [
        'नारायणमयं वर्म सन्नह्येद् भय आगते ।',
        'पादयोर्जानुनोरूर्वोरुदरे हृद्यथोरसि ॥'
      ],
      iast: [
        'nārāyaṇamayaṃ varma sannahyed bhaya āgate |',
        'pādayorjānunorūrvorudare hṛdyathorasi ||'
      ],
      meaning: 'Whenever peril approaches, one should put on the supreme Nārāyaṇa armor by placing the syllables of the Aṣṭākṣara mantra successively on the feet, knees, thighs, abdomen, heart, and chest—',
      words: [
        { surface: 'सन्नह्येत्', split: 'सम् + नह्येत् (Potential)', meaning: 'should gird on / put on as armor' },
        { surface: 'भय आगते', split: 'भये + आगते', meaning: 'when fear or danger arrives (Locative Absolute)' },
        { surface: 'पादयोर्जानुनोः', split: 'पादयोः + जानुनोः', meaning: 'on both feet and both knees (Dual Loc.)' },
        { surface: 'ऊर्वोरुदरे हृद्यथोरसि', split: 'ऊर्वोः + उदरे + हृदि + अथ + उरसि', meaning: 'on the thighs, belly, heart, and then chest' }
      ],
      note: 'Pairs seamlessly with v. 6 to trace the ascending placement of the eight syllables of “ॐ नमो नारायणाय”.'
    },
    {
      num: 6,
      section: 'nyasa',
      speaker: '',
      lines: [
        'मुखे शिरस्यानुपूर्व्यादोंङ्कारादीनि विन्यसेत् ।',
        'ॐ नमो नारायणायेति विपर्ययमथापि वा ॥'
      ],
      iast: [
        'mukhe śirasyānupūrvyādoṃkārādīni vinyaset |',
        'oṃ namo nārāyaṇāyeti viparyayamathāpi vā ||'
      ],
      meaning: '—and then on the mouth and head, placing the syllables beginning with Oṃ in order (“oṃ namo nārāyaṇāya”), or else in the reverse order (descending from head to feet).',
      words: [
        { surface: 'मुखे शिरसि', split: 'मुखे + शिरसि', meaning: 'on the mouth/face and on the head' },
        { surface: 'आनुपूर्व्यात्', split: 'आनुपूर्व्यात्', meaning: 'in proper sequence' },
        { surface: 'ओंकारादीनि विन्यसेत्', split: 'ओंकार + आदीनि + विन्यसेत्', meaning: 'should place (the syllables) beginning with Oṃ' },
        { surface: 'विपर्ययमथापि वा', split: 'विपर्ययम् + अथ + अपि + वा', meaning: 'or indeed in reverse sequence' }
      ],
      note: 'The 8 syllables (Aṣṭākṣara): 1. ॐ, 2. न, 3. मो, 4. ना, 5. रा, 6. य, 7. णा, 8. य correspond to the 8 body centers in vv. 5–6.'
    },
    {
      num: 7,
      section: 'nyasa',
      speaker: '',
      lines: [
        'करन्यासं ततः कुर्याद्द्वादशाक्षरविद्यया ।',
        'प्रणवादियकारान्तमङ्गुल्यङ्गुष्ठपर्वसु ॥'
      ],
      iast: [
        'karanyāsaṃ tataḥ kuryāddvādaśākṣaravidyayā |',
        'praṇavādiyakārāntamaṅgulyaṅguṣṭhaparvasu ||'
      ],
      meaning: 'Next, perform hand-consecration (kara-nyāsa) with the twelve-syllable mantra (oṃ namo bhagavate vāsudevāya), placing its syllables from Oṃ to ya across the joints of the fingers and thumbs.',
      words: [
        { surface: 'करन्यासं', split: 'कर + न्यासम्', meaning: 'placement of syllables on the hands' },
        { surface: 'द्वादशाक्षरविद्यया', split: 'द्वादश + अक्षर + विद्यया', meaning: 'by the 12-syllable sacred mantra' },
        { surface: 'प्रणवादियकारान्तम्', split: 'प्रणव + आदि + यकार + अन्तम्', meaning: 'beginning with Oṃ (praṇava) and ending with “ya”' },
        { surface: 'अङ्गुल्यङ्गुष्ठपर्वसु', split: 'अङ्गुलि + अङ्गुष्ठ + पर्वसु', meaning: 'on the finger and thumb joints' }
      ],
      note: 'The 12 syllables (Dvādaśākṣara) are: ॐ न मो भ ग व ते वा सु दे वा य.'
    },
    {
      num: 8,
      section: 'nyasa',
      speaker: '',
      lines: [
        'न्यसेद्धृदय ओङ्कारं विकारमनु मूर्धनि ।',
        'षकारं तु भ्रुवोर्मध्ये णकारं शिखया न्यसेत् ॥'
      ],
      iast: [
        'nyaseddhṛdaya oṅkāraṃ vikāramanu mūrdhani |',
        'ṣakāraṃ tu bhruvormadhye ṇakāraṃ śikhayā nyaset ||'
      ],
      meaning: 'Then place Oṃ at the heart, the syllable “vi” upon the crown of the head, “ṣa” between the eyebrows, and “ṇa” at the tuft (śikhā) of the head—',
      words: [
        { surface: 'न्यसेद्धृदये', split: 'न्यसेत् + हृदये', meaning: 'should place upon the heart' },
        { surface: 'विकारमनु मूर्धनि', split: 'वि-कारम् + अनु + मूर्धनि', meaning: 'thereafter the syllable “vi” on the head' },
        { surface: 'भ्रुवोर्मध्ये', split: 'भ्रुवोः + मध्ये', meaning: 'in the center between the eyebrows' },
        { surface: 'शिखया न्यसेत्', split: 'शिखया + न्यसेत्', meaning: 'should place/direct at the crown tuft (śikhā)' }
      ],
      note: 'Verses 8–9 perform ṣaḍaṅga-nyāsa using the 6-syllable mantra “ॐ विष्णवे नमः” (ॐ · वि · ष् · ण · वे · न · मः).'
    },
    {
      num: 9,
      section: 'nyasa',
      speaker: '',
      lines: [
        'वेकारं नेत्रयोर्युञ्ज्यान्नकारं सर्वसन्धिषु ।',
        'मकारमस्त्रमुद्दिश्य मन्त्रमूर्तिर्भवेद्बुधः ॥'
      ],
      iast: [
        'vekāraṃ netrayoryuñjyānnakāraṃ sarvasandhiṣu |',
        'makāramastramuddiśya mantramūrtirbhavedbudhaḥ ||'
      ],
      meaning: '—apply “ve” upon both eyes, “na” across all the body’s joints, and “ma” as the protective weapon (astra) on the palms; thus the wise seeker becomes an embodied form of the sacred mantra.',
      words: [
        { surface: 'नेत्रयोर्युञ्ज्यात्', split: 'नेत्रयोः + युञ्ज्यात्', meaning: 'should place upon both eyes' },
        { surface: 'सर्वसन्धिषु', split: 'सर्व + सन्धिषु', meaning: 'at every joint of the body' },
        { surface: 'अस्त्रमुद्दिश्य', split: 'अस्त्रम् + उद्दिश्य', meaning: 'intending it as the protective weapon-seal' },
        { surface: 'मन्त्रमूर्तिर्भवेद्बुधः', split: 'मन्त्रमूर्तिः + भवेत् + बुधः', meaning: 'the wise practitioner becomes the living embodiment of the mantra' }
      ],
      note: 'Notice the beautiful spiritual ideal: through Nyāsa, the body itself becomes consecrated as a temple of the mantra.'
    },
    {
      num: 10,
      section: 'nyasa',
      speaker: '',
      lines: [
        'सविसर्गं फडन्तं तत् सर्वदिक्षु विनिर्दिशेत् ।',
        'ॐ विष्णवे नमः ॥'
      ],
      iast: [
        'savisargaṃ phaḍantaṃ tat sarvadikṣu vinirdiśet |',
        'oṃ viṣṇave namaḥ ||'
      ],
      meaning: 'With the visarga added (“maḥ”) and ending in “phaṭ”, direct that weapon-mantra toward all directions (dig-bandhana), bowing with “oṃ viṣṇave namaḥ”.',
      words: [
        { surface: 'सविसर्गं फडन्तं', split: 'स + विसर्गम् + फट् + अन्तम्', meaning: 'accompanied by visarga (ḥ) and ending with the seed “phaṭ”' },
        { surface: 'सर्वदिक्षु विनिर्दिशेत्', split: 'सर्व + दिक्षु + विनिर्दिशेत्', meaning: 'should project/point toward all directions' },
        { surface: 'ॐ विष्णवे नमः', split: 'ॐ + विष्णवे + नमः', meaning: 'salutations unto Lord Viṣṇu (Dative)' }
      ],
      note: 'Line 2 contains the concise concluding seal formula “oṃ viṣṇave namaḥ” (4th case Dative with नमः). Note: Some recitations (including this studio recording) pronounce the variant “ṣaḍantaṃ” and attach “iti” to the opening of verse 11 (ityātmānaṃ).'
    },
    {
      num: 11,
      section: 'nyasa',
      speaker: '',
      lines: [
        'इत्यात्मानं परं ध्यायेद्ध्येयं षट्शक्तिभिर्युतम् ।',
        'विद्यातेजस्तपोमूर्तिमिमं मन्त्रमुदाहरेत् ॥'
      ],
      iast: [
        'ityātmānaṃ paraṃ dhyāyeddhyeyaṃ ṣaṭśaktibhiryutam |',
        'vidyātejastapomūrtimimaṃ mantramudāharet ||'
      ],
      meaning: 'Thus meditating upon the Supreme Self—the sole worthy object of contemplation, endowed with the six divine opulences and embodying knowledge, radiance, and austerity—one should now chant this sacred shield-mantra:',
      words: [
        { surface: 'इत्यात्मानं परं ध्यायेत्', split: 'इति + आत्मानम् + परम् + ध्यायेत्', meaning: 'thus should meditate upon the Supreme Self' },
        { surface: 'षट्शक्तिभिर्युतम्', split: 'षट् + शक्तिभिः + युतम्', meaning: 'endowed with the six divine powers (aiśvarya, vīrya, yaśas, śrī, jñāna, vairāgya)' },
        { surface: 'विद्यातेजस्तपोमूर्तिम्', split: 'विद्या + तेजः + तपः + मूर्तिम्', meaning: 'embodiment of wisdom, splendour, and spiritual austerity' },
        { surface: 'मन्त्रमुदाहरेत्', split: 'मन्त्रम् + उदाहरेत्', meaning: 'should utter/recite this mantra' }
      ],
      note: 'The six opulences (ṣaḍguṇa-aiśvarya) define “Bhagavān” in classical Vedānta and Purāṇas.'
    },
    {
      num: 12,
      section: 'avatar-shield',
      speaker: 'Śrī Nārāyaṇa Kavacam · मूलकवचम्',
      lines: [
        'ॐ हरिर्विदध्यान्मम सर्वरक्षां',
        'न्यस्ताङ्घ्रिपद्मः पतगेन्द्रपृष्ठे ।',
        'दरारिचर्मासिगदेषुचाप-',
        'पाशान् दधानोऽष्टगुणोऽष्टबाहुः ॥'
      ],
      iast: [
        'oṃ harirvidadhyānmama sarvarakṣāṃ',
        'nyastāṅghripadmaḥ patagendrapṛṣṭhe |',
        'darāricarmāsigadeṣucāpa-',
        'pāśān dadhāno’ṣṭaguṇo’ṣṭabāhuḥ ||'
      ],
      meaning: 'Oṃ! May Lord Hari—His lotus feet resting on the back of Garuḍa, king of birds; endowed with the eight mystic perfections and eight arms wielding conch, discus, shield, sword, mace, arrows, bow, and noose—grant me complete protection from every side!',
      words: [
        { surface: 'विदध्यान्मम सर्वरक्षां', split: 'विदध्यात् + मम + सर्वरक्षाम्', meaning: 'may He accomplish/bestow my complete protection' },
        { surface: 'न्यस्ताङ्घ्रिपद्मः', split: 'न्यस्त + अङ्घ्रि + पद्मः', meaning: 'whose lotus feet are placed' },
        { surface: 'पतगेन्द्रपृष्ठे', split: 'पतग + इन्द्र + पृष्ठे', meaning: 'upon the back of Garuḍa, king of birds' },
        { surface: 'दरारिचर्मासिगदेषुचापपाशान्', split: 'दर + अरि + चर्म + असि + गदा + इषु + चाप + पाशान्', meaning: 'conch, discus, shield, sword, mace, arrows, bow, and noose' },
        { surface: 'अष्टगुणोऽष्टबाहुः', split: 'अष्टगुणः + अष्टबाहुः', meaning: 'master of the eight siddhis, having eight arms' }
      ],
      note: 'Upajāti meter (11 syllables per pāda). This iconic verse opens the actual protective shield (mūla-kavacam).'
    },
    {
      num: 13,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'जलेषु मां रक्षतु मत्स्यमूर्ति-',
        'र्यादोगणेभ्यो वरुणस्य पाशात् ।',
        'स्थलेषु मायावटुवामनोऽव्यात्',
        'त्रिविक्रमः सोऽवतु विश्वरूपः ॥'
      ],
      iast: [
        'jaleṣu māṃ rakṣatu matsyamūrti-',
        'ryādogaṇebhyo varuṇasya pāśāt |',
        'sthaleṣu māyāvaṭuvāmano’vyāt',
        'trivikramaḥ so’vatu viśvarūpaḥ ||'
      ],
      meaning: 'In the waters, may Lord Matsya guard me from fierce aquatic creatures and Varuṇa’s noose; on land, may Lord Vāmana (in His enchanting young celibate form) protect me; and in the sky, may that cosmic Trivikrama shield me!',
      words: [
        { surface: 'मत्स्यमूर्तिः', split: 'मत्स्य + मूर्तिः', meaning: 'Lord Viṣṇu in the Matsya (Fish) incarnation' },
        { surface: 'यादोगणेभ्यो', split: 'यादस् + गणेभ्यः', meaning: 'from sea monsters / aquatic creatures (Ablative)' },
        { surface: 'मायावटुवामनोऽव्यात्', split: 'माया + वटु + वामनः + अव्यात्', meaning: 'may the wondrous young celibate Vāmana protect' },
        { surface: 'त्रिविक्रमः सोऽवतु', split: 'त्रिविक्रमः + सः + अवतु', meaning: 'may that Trivikrama guard me (also read as खेऽवतु, “in the sky”)' }
      ],
      note: 'Upajāti meter — notice three synonyms for “may He protect” across the kavaca: रक्षतु (rakṣatu), अव्यात् (avyāt), and अवतु (avatu).'
    },
    {
      num: 14,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'दुर्गेष्वटव्याजिमुखादिषु प्रभुः',
        'पायान्नृसिंहोऽसुरयूथपारिः ।',
        'विमुञ्चतो यस्य महाट्टहासं',
        'दिशो विनेदुर्न्यपतंश्च गर्भाः ॥'
      ],
      iast: [
        'durgeṣvaṭavyājimukhādiṣu prabhuḥ',
        'pāyānnṛsiṃho’surayūthapāriḥ |',
        'vimuñcato yasya mahāṭṭahāsaṃ',
        'diśo vinedurnyapataṃśca garbhāḥ ||'
      ],
      meaning: 'In forts, dense forests, battlefronts, and perilous places, may Lord Nṛsiṃha—foe of the demonic commanders—protect me! At His thunderous roar of laughter, all quarters echoed and demonic wombs trembled and fell.',
      words: [
        { surface: 'दुर्गेष्वटव्याजिमुखादिषु', split: 'दुर्गेषु + अटवी + आजिमुख + आदिषु', meaning: 'in fortresses, jungles, battle-fronts, and the like' },
        { surface: 'असुरयूथपारिः', split: 'असुर + यूथप + अरिः', meaning: 'enemy of the commanders of asura hosts' },
        { surface: 'महाट्टहासं', split: 'महा + अट्टहासम्', meaning: 'deafening, world-shaking roar' },
        { surface: 'दिशो विनेदुः', split: 'दिशः + विनेदुः', meaning: 'the directions resounded (Perfect tense)' }
      ],
      note: 'Upajāti meter — adds a fourth verb of protection: पायात् (pāyāt, “may He guard”).'
    },
    {
      num: 15,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'रक्षत्वसौ मेऽध्वनि यज्ञकल्पः',
        'स्वदंष्ट्रयोन्नीतधरो वराहः ।',
        'रामोऽद्रिकूटेष्वथ विप्रवासे',
        'सलक्ष्मणोऽव्याद्भरताग्रजो माम् ॥'
      ],
      iast: [
        'rakṣatvasau me’dhvani yajñakalpaḥ',
        'svadaṃṣṭrayonītadharo varāhaḥ |',
        'rāmo’drikūṭeṣvatha vipravāse',
        'salakṣmaṇo’vyādbharatāgrajo mām ||'
      ],
      meaning: 'On the road, may Lord Varāha—the very embodiment of Yajña who lifted the Earth on His tusks—protect me. On mountain peaks, may Paraśurāma guard me; and during exile or travel in distant lands, may Śrī Rāma (elder brother of Bharata), accompanied by Lakṣmaṇa, shelter me!',
      words: [
        { surface: 'मेऽध्वनि', split: 'मे + अध्वनि', meaning: 'for me (मे) on the road / journey (अध्वनि)' },
        { surface: 'स्वदंष्ट्रयोन्नीतधरो', split: 'स्वदंष्ट्रया + उन्नीत + धरः', meaning: 'who raised up the Earth upon His own tusk' },
        { surface: 'अद्रिकूटेषु', split: 'अद्रि + कूटेषु', meaning: 'upon mountain summits (Locative Pl.)' },
        { surface: 'सलक्ष्मणोऽव्याद्भरताग्रजो माम्', split: 'स + लक्ष्मणः + अव्यात् + भरत + अग्रजः + माम्', meaning: 'may Rāma, Bharata’s elder brother with Lakṣmaṇa, protect me' }
      ],
      note: 'Notice the Sandhi मे + अध्वनि = मेऽध्वनि (variant reading: मा + अध्वनि = माध्वनि).'
    },
    {
      num: 16,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'मामुग्रधर्मादखिलात्प्रमादा-',
        'न्नारायणः पातु नरश्च हासात् ।',
        'दत्तस्त्वयोगादथ योगनाथः',
        'पायाद्गुणेशः कपिलः कर्मबन्धात् ॥'
      ],
      iast: [
        'māmugradharmādakhilātpramādā-',
        'nnārāyaṇaḥ pātu naraśca hāsāt |',
        'dattastvayogādatha yoganāthaḥ',
        'pāyādguṇeśaḥ kapilaḥ karmabandhāt ||'
      ],
      meaning: 'May Lord Nārāyaṇa shield me from harsh false duties and every heedless lapse; may Nara protect me from arrogance and mockery; may Lord Dattātreya, master of Yoga, guard me from straying off the path; and may Kapila, Lord of virtues, free me from the bondage of karma!',
      words: [
        { surface: 'उग्रधर्मात्', split: 'उग्र + धर्मात्', meaning: 'from cruel / unrighteous doctrines' },
        { surface: 'अखिलात्प्रमादात्', split: 'अखिलात् + प्रमादात्', meaning: 'from every kind of spiritual carelessness' },
        { surface: 'दत्तस्त्वयोगात्', split: 'दत्तः + तु + अयोगात्', meaning: 'may Dattātreya protect from failure in yoga' },
        { surface: 'कपिलः कर्मबन्धात्', split: 'कपिलः + कर्मबन्धात्', meaning: 'may Sage Kapila protect from the knots of action (karma)' }
      ],
      note: 'Four great teacher-avatāras are invoked in sequence: Nārāyaṇa, Nara, Dattātreya, and Kapila.'
    },
    {
      num: 17,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'सनत्कुमारोऽवतु कामदेवा-',
        'द्धयशीर्षा मां पथि देवहेलनात् ।',
        'देवर्षिवर्यः पुरुषार्चनान्तरात्',
        'कूर्मो हरिर्मां निरयादशेषात् ॥'
      ],
      iast: [
        'sanatkumāro’vatu kāmadevā-',
        'ddhayaśīrṣā māṃ pathi devahelanāt |',
        'devarṣivaryaḥ puruṣārcanāntarāt',
        'kūrmo harirmāṃ nirayādaśeṣāt ||'
      ],
      meaning: 'May Sanatkumāra guard me from lust; may Hayagrīva protect me from irreverence toward deities along life’s path; may Devarṣi Nārada shield me from lapses in divine worship; and may Lord Kūrma (the Tortoise) deliver me from every kind of downfall and hell!',
      words: [
        { surface: 'कामदेवात्', split: 'कामदेवात्', meaning: 'from lust / unchecked desire' },
        { surface: 'देवहेलनात्', split: 'देव + हेलनात्', meaning: 'from disrespect or neglect toward the Divine' },
        { surface: 'देवर्षिवर्यः', split: 'देवर्षि + वर्यः', meaning: 'Nārada, foremost among divine sages' },
        { surface: 'निरयादशेषात्', split: 'निरयात् + अशेषात्', meaning: 'from all hellish realms without exception' }
      ],
      note: 'Sandhi spot: कामदेवात् + हयशीर्षा = कामदेवाद्धयशीर्षा (त् + ह् → द्ध्).'
    },
    {
      num: 18,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'धन्वन्तरिर्भगवान् पात्वपथ्याद्',
        'द्वन्द्वाद् भयादृषभो निर्जितात्मा ।',
        'यज्ञश्च लोकादवताज्जनान्ताद्',
        'बलो गणात् क्रोधवशादहीन्द्रः ॥'
      ],
      iast: [
        'dhanvantarirbhagavān pātvapathyād',
        'dvandvād bhayādṛṣabho nirjitātmā |',
        'yajñaśca lokādavatājjanāntād',
        'balo gaṇāt krodhavaśādahīndraḥ ||'
      ],
      meaning: 'May Lord Dhanvantari protect me from unwholesome diets and illness; may self-mastered Ṛṣabhadeva guard me from the fear of dualities; may Yajña protect me from public slander; may Balarāma shield me from hostile crowds; and may Śeṣa (king of serpents) save me from fiery anger!',
      words: [
        { surface: 'धन्वन्तरिः अपथ्यात्', split: 'धन्वन्तरिः + पातु + अपथ्यात्', meaning: 'may Dhanvantari protect from harmful food/disease' },
        { surface: 'द्वन्द्वाद् भयात्', split: 'द्वन्द्वात् + भयात्', meaning: 'from fear arising from dualities (heat/cold, gain/loss)' },
        { surface: 'निर्जितात्मा', split: 'निर्जित + आत्मा', meaning: 'whose mind and senses are completely conquered' },
        { surface: 'क्रोधवशादहीन्द्रः', split: 'क्रोध + वशात् + अहि + इन्द्रः', meaning: 'from the sway of anger, Śeṣa (lord of serpents)' }
      ],
      note: 'Notice how every single Avatāra’s defining virtue aligns with the exact threat He neutralizes!'
    },
    {
      num: 19,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'द्वैपायनो भगवानप्रबोधाद्',
        'बुद्धस्तु पाषण्डगणप्रमादात् ।',
        'कल्किः कलेः कालमलात् प्रपातु',
        'धर्मावनायोरुकृतावतारः ॥'
      ],
      iast: [
        'dvaipāyano bhagavānaprabodhād',
        'buddhastu pāṣaṇḍagaṇapramādāt |',
        'kalkiḥ kaleḥ kālamalāt prapātu',
        'dharmāvanāyorukṛtāvatāraḥ ||'
      ],
      meaning: 'May Sage Vedavyāsa (Dvaipāyana) protect me from ignorance; may Lord Buddha shield me from the errors of deceitful heretics; and may Lord Kalki—who descends in majesty to protect Dharma—deliver me from the dark impurities of the Kali Age!',
      words: [
        { surface: 'द्वैपायनः अप्रबोधात्', split: 'द्वैपायनः + अप्रबोधात्', meaning: 'may Vyāsa protect from spiritual ignorance' },
        { surface: 'पाषण्डगणप्रमादात्', split: 'पाषण्डगण + प्रमादात्', meaning: 'from delusion spread by hypocrites' },
        { surface: 'कलेः कालमलात्', split: 'कलेः + कालमलात्', meaning: 'from the temporal stain of the Kali Yuga' },
        { surface: 'धर्मावनायोरुकृतावतारः', split: 'धर्म + अवनाय + उरु + कृत + अवतारः', meaning: 'who takes a mighty incarnation to protect Dharma' }
      ],
      note: 'Upajāti meter — beautifully spans the cosmic sweep of ages up to Kalki.'
    },
    {
      num: 20,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'मां केशवो गदया प्रातरव्याद्',
        'गोविन्द आसङ्गवमात्तवेणुः ।',
        'नारायणः प्राह्ण उदात्तशक्ति-',
        'र्मध्यन्दिने विष्णुररीन्द्रपाणिः ॥'
      ],
      iast: [
        'māṃ keśavo gadayā prātaravyād',
        'govinda āsaṅgavamāttaveṇuḥ |',
        'nārāyaṇaḥ prāhṇa udāttaśakti-',
        'rmadhyandine viṣṇurarīndrapāṇiḥ ||'
      ],
      meaning: 'At dawn may Keśava guard me with His mace; in mid-morning may Govinda holding His flute protect me; in late morning may almighty Nārāyaṇa shield me; and at midday may Viṣṇu bearing the discus protect me!',
      words: [
        { surface: 'प्रातः', split: 'प्रातः', meaning: 'early morning (first watch of the day)' },
        { surface: 'आसङ्गवमात्तवेणुः', split: 'आसङ्गवम् + आत्तवेणुः', meaning: 'during mid-morning, holding the flute' },
        { surface: 'प्राह्णे उदात्तशक्तिः', split: 'प्राह्णे + उदात्तशक्तिः', meaning: 'in late morning, of exalted power' },
        { surface: 'मध्यन्दिने अरीन्द्रपाणिः', split: 'मध्यन्दिने + अरीन्द्र + पाणिः', meaning: 'at noon, holding the Sudarśana discus in hand' }
      ],
      note: 'Verses 20–22 assign a guardian form of Lord Viṣṇu to every single watch (yāma) of the 24-hour cycle.'
    },
    {
      num: 21,
      section: 'avatar-shield',
      speaker: '',
      lines: [
        'देवोऽपराह्णे मधुहोग्रधन्वा',
        'सायं त्रिधामावतु माधवो माम् ।',
        'दोषे हृषीकेश उतार्धरात्रे',
        'निशीथ एकोऽवतु पद्मनाभः ॥'
      ],
      iast: [
        'devo’parāhṇe madhuhogradhanvā',
        'sāyaṃ tridhāmāvatu mādhavo mām |',
        'doṣe hṛṣīkeśa utārdharātre',
        'niśītha eko’vatu padmanābhaḥ ||'
      ],
      meaning: 'In the afternoon may Madhusūdana bearing His mighty bow protect me; at dusk may tri-form Mādhava guard me; at nightfall may Hṛṣīkeśa watch over me; and through midnight and the deep still watches of the night may Padmanābha alone shelter me!',
      words: [
        { surface: 'अपराह्णे मधुहोग्रधन्वा', split: 'अपराह्णे + मधुहा + उग्रधन्वा', meaning: 'in the afternoon, Madhusūdana with the mighty bow' },
        { surface: 'सायं त्रिधामा', split: 'सायं + त्रिधामा', meaning: 'at evening, manifesting as the three (Brahmā-Viṣṇu-Śiva)' },
        { surface: 'दोषे हृषीकेशः', split: 'दोषे + हृषीकेशः', meaning: 'in early night, Lord Hṛṣīkeśa' },
        { surface: 'निशीथ एकोऽवतु पद्मनाभः', split: 'निशीथे + एकः + अवतु + पद्मनाभः', meaning: 'in deep midnight, may Padmanābha alone protect' }
      ],
      note: 'Notice how निशीथ (deep night) invokes the serene solitary protection of Padmanābha resting on the cosmic ocean.'
    },
    {
      num: 22,
      section: 'weapons',
      speaker: '',
      lines: [
        'श्रीवत्सधामापररात्र ईशः',
        'प्रत्यूष ईशोऽसिधरो जनार्दनः ।',
        'दामोदरोऽव्यादनुसन्ध्यं प्रभाते',
        'विश्वेश्वरो भगवान् कालमूर्तिः ॥'
      ],
      iast: [
        'śrīvatsadhāmāpararātra īśaḥ',
        'pratyūṣa īśo’sidharo janārdanaḥ |',
        'dāmodaro’vyādanusandhyaṃ prabhāte',
        'viśveśvaro bhagavān kālamūrtiḥ ||'
      ],
      meaning: 'In the fourth watch before dawn may the Śrīvatsa-marked Lord protect me; at first light may sword-bearing Janārdana guard me; in the bright morning may Dāmodara shield me; and at every twilight junction may Viśveśvara, Lord of Time itself, protect me!',
      words: [
        { surface: 'श्रीवत्सधामा', split: 'श्रीवत्स + धामा', meaning: 'whose chest bears the sacred Śrīvatsa mark' },
        { surface: 'प्रत्यूषे असिधरः', split: 'प्रत्यूषे + असिधरः', meaning: 'at daybreak, wielding the sword' },
        { surface: 'अनुसन्ध्यं प्रभाते', split: 'अनुसन्ध्यम् + प्रभाते', meaning: 'at every twilight and in early dawn' },
        { surface: 'कालमूर्तिः', split: 'काल + मूर्तिः', meaning: 'the very embodiment of eternal Time' }
      ],
      note: 'Completes the unbroken 24-hour protective circle before invoking the Lord’s five blazing weapons in vv. 23–26.'
    },
    {
      num: 23,
      section: 'weapons',
      speaker: '',
      lines: [
        'चक्रं युगान्तानलतिग्मनेमि',
        'भ्रमत्समन्ताद् भगवत्प्रयुक्तम् ।',
        'दन्दग्धि दन्दग्ध्यरिसैन्यमाशु',
        'कक्षं यथा वातसखो हुताशः ॥'
      ],
      iast: [
        'cakraṃ yugāntānalatigmanemi',
        'bhramatsamantād bhagavatprayuktam |',
        'dandagdhi dandagdhyarisainyamāśu',
        'kakṣaṃ yathā vātasakho hutāśaḥ ||'
      ],
      meaning: 'O Sudarśana Discus, whose razor rim blazes like the fire at the end of a cosmic age—whirling on all sides at the Lord’s command, swiftly burn, burn completely the armies of our foes, just as a wind-fanned fire consumes dry grass!',
      words: [
        { surface: 'युगान्तानलतिग्मनेमि', split: 'युगान्त + अनल + तिग्म + नेमि', meaning: 'with sharp rim hot as the cosmic dissolution fire' },
        { surface: 'दन्दग्धि दन्दग्धि', split: 'दन्दग्धि (√दह् intensive)', meaning: 'burn intensely! consume completely!' },
        { surface: 'कक्षं यथा', split: 'कक्षम् + यथा', meaning: 'like dry brushwood / grass' },
        { surface: 'वातसखो हुताशः', split: 'वातसखः + हुताशः', meaning: 'fire, the close ally of the wind' }
      ],
      note: 'Powerful intensive imperative verb: दन्दग्धि (“burn fiercely!”) repeated twice for resonant mantra energy.'
    },
    {
      num: 24,
      section: 'weapons',
      speaker: '',
      lines: [
        'गदेऽशनिस्पर्शविनिस्फुलिङ्गे',
        'निष्पिण्ढि निष्पिण्ढ्यजितप्रियासि ।',
        'कूष्माण्डवैनायकयक्षरक्षो-',
        'भूतग्रहांश्चूर्णय चूर्णयारीन् ॥'
      ],
      iast: [
        'gade’śanisparśavinisphuliṅge',
        'niṣpiṇḍhi niṣpiṇḍhyajitapriyāsi |',
        'kūṣmāṇḍavaināyakayakṣarakṣo-',
        'bhūtagrahāṃścūrṇaya cūrṇayārīn ||'
      ],
      meaning: 'O Kaumodakī Mace, beloved of the invincible Lord, scattering sparks at the touch of thunderbolts—crush, crush thoroughly and pulverize, pulverize all hostile forces: Kuṣmāṇḍas, Vaināyakas, Yakṣas, Rākṣasas, Bhūtas, and malevolent Grahas!',
      words: [
        { surface: 'अशनिस्पर्शविनिस्फुलिङ्गे', split: 'अशनि + स्पर्श + विनिस्फुलिङ्गे', meaning: 'whose thunderbolt touch showers blazing sparks' },
        { surface: 'निष्पिण्ढि', split: 'निस् + पिण्ढि (√पिष्)', meaning: 'grind / crush to powder (Imperative)' },
        { surface: 'अजितप्रियासि', split: 'अजित + प्रिया + असि', meaning: 'You are dear to Ajita (the unconquerable Lord)' },
        { surface: 'चूर्णय चूर्णयारीन्', split: 'चूर्णय + चूर्णय + अरीन्', meaning: 'pulverize, pulverize all enemies' }
      ],
      note: 'Kaumodakī symbolizes buddhi (discriminative intellect) shattering inner and outer darkness.'
    },
    {
      num: 25,
      section: 'weapons',
      speaker: '',
      lines: [
        'त्वं यातुधानप्रमथप्रेतमातृ-',
        'पिशाचविप्रग्रहघोरदृष्टीन् ।',
        'दरेन्द्र विद्रावय कृष्णपूरितो',
        'भीमस्वनोऽरेर्हृदयानि कम्पयन् ॥'
      ],
      iast: [
        'tvaṃ yātudhānapramathapretamātṛ-',
        'piśācavipragrahaghoradṛṣṭīn |',
        'darendra vidrāvaya kṛṣṇapūrito',
        'bhīmasvano’rerhṛdayāni kampayan ||'
      ],
      meaning: 'O Pāñcajanya, foremost of conches, ever filled with Lord Kṛṣṇa’s own breath—with your awe-inspiring roar that shakes the hearts of foes, drive far away all fierce-eyed Yātudhānas, Pramathas, Pretas, Piśācas, and menacing spirits!',
      words: [
        { surface: 'दरेन्द्र', split: 'दर + इन्द्र', meaning: 'O king of conches (Pāñcajanya)' },
        { surface: 'कृष्णपूरितः', split: 'कृष्ण + पूरितः', meaning: 'filled with the divine breath of Śrī Kṛṣṇa' },
        { surface: 'भीमस्वनः', split: 'भीम + स्वनः', meaning: 'of awesome, thunderous resonance' },
        { surface: 'विद्रावय', split: 'विद्रावय (√द्रु caus.)', meaning: 'put to flight / scatter away' }
      ],
      note: 'दर (dara) is a poetic synonym for conch (śaṅkha); also echoes Bhagavad Gītā 1.19.'
    },
    {
      num: 26,
      section: 'weapons',
      speaker: '',
      lines: [
        'त्वं तिग्मधारासिवरारिसैन्य-',
        'मीशप्रयुक्तो मम छिन्धि छिन्धि ।',
        'चक्षूंषि चर्मञ्छतचन्द्र छादय',
        'द्विषामघोनां हर पापचक्षुषाम् ॥'
      ],
      iast: [
        'tvaṃ tigmadhārāsivarārisainyam',
        'īśaprayukto mama chindhi chindhi |',
        'cakṣūṃṣi carmañchatacandra chādaya',
        'dviṣāmaghonāṃ hara pāpacakṣuṣām ||'
      ],
      meaning: 'O Nandaka, razor-edged sovereign sword wielded by the Lord, cleave, cleave through my foes’ armies! And O Śatacandra Shield adorned with a hundred moons, veil and blind the gaze of hateful, wicked-eyed adversaries!',
      words: [
        { surface: 'तिग्मधारासिवर', split: 'तिग्म + धार + असि + वर', meaning: 'O finest sword of razor-sharp edge (Nandaka)' },
        { surface: 'छिन्धि छिन्धि', split: 'छिन्धि (√छिद्)', meaning: 'cut asunder! sever completely!' },
        { surface: 'चर्मञ्छतचन्द्र', split: 'चर्मन् + शतचन्द्र', meaning: 'O shield marked with a hundred luminous moons' },
        { surface: 'पापचक्षुषाम्', split: 'पाप + चक्षुषाम्', meaning: 'of those casting malefic, sinful glances' }
      ],
      note: 'Notice the Sandhi चर्मन् + शतचन्द्र = चर्मञ्छतचन्द्र (न् + श् → ञ्छ्).'
    },
    {
      num: 27,
      section: 'weapons',
      speaker: '',
      lines: [
        'यन्नो भयं ग्रहेभ्योऽभूत् केतुभ्यो नृभ्य एव च ।',
        'सरीसृपेभ्यो दंष्ट्रिभ्यो भूतेभ्योऽघेभ्य एव च ॥'
      ],
      iast: [
        'yanno bhayaṃ grahebhyo’bhūt ketubhyo nṛbhya eva ca |',
        'sarīsṛpebhyo daṃṣṭribhyo bhūtebhyo’ghebhya eva ca ||'
      ],
      meaning: 'Whatever fear may arise for us from unfavorable planets, omens and meteors, hostile people, venomous reptiles, fanged beasts, restless spirits, or our own past misdeeds—',
      words: [
        { surface: 'ग्रहेभ्योऽभूत्', split: 'ग्रहेभ्यः + अभूत्', meaning: 'has arisen from planets (Ablative Pl.)' },
        { surface: 'सरीसृपेभ्यः', split: 'सरीसृपेभ्यः', meaning: 'from creeping creatures / serpents' },
        { surface: 'दंष्ट्रिभ्यः', split: 'दंष्ट्रिभ्यः', meaning: 'from fierce fanged animals' },
        { surface: 'अघेभ्यः', split: 'अघेभ्यः', meaning: 'from sins / karmic burdens' }
      ],
      note: 'Transitions back into flowing Anuṣṭubh meter; forms one sentence with v. 28.'
    },
    {
      num: 28,
      section: 'weapons',
      speaker: '',
      lines: [
        'सर्वाण्येतानि भगवन्नामरूपास्त्रकीर्तनात् ।',
        'प्रयान्तु सङ्क्षयं सद्यो ये मे श्रेयःप्रतीपकाः ॥'
      ],
      iast: [
        'sarvāṇyetāni bhagavannāmarūpāstrakīrtanāt |',
        'prayāntu saṅkṣayaṃ sadyo ye me śreyaḥpratīpakāḥ ||'
      ],
      meaning: '—may all of them, and whatever else obstructs my highest spiritual welfare, instantly dissolve and vanish through the glorification of the Supreme Lord’s holy names, forms, and weapons!',
      words: [
        { surface: 'नामरूपास्त्रकीर्तनात्', split: 'नाम + रूप + अस्त्र + कीर्तनात्', meaning: 'through chanting His Name, Form, and divine weapons' },
        { surface: 'प्रयान्तु सङ्क्षयं सद्यः', split: 'प्रयान्तु + सङ्क्षयम् + सद्यः', meaning: 'may they vanish immediately into dissolution' },
        { surface: 'श्रेयःप्रतीपकाः', split: 'श्रेयः + प्रतीपकाः', meaning: 'adversaries obstructing our true highest good' }
      ],
      note: 'A timeless Bhagavata truth: saṅkīrtana (chanting the Lord’s names) itself dissolves fear at its root.'
    },
    {
      num: 29,
      section: 'weapons',
      speaker: '',
      lines: [
        'गरुडो भगवान् स्तोत्रस्तोभश्छन्दोमयः प्रभुः ।',
        'रक्षत्वशेषकृच्छ्रेभ्यो विष्वक्सेनस्य वाहनम् ॥'
      ],
      iast: [
        'garuḍo bhagavān stotrastobhaśchandomayaḥ prabhuḥ |',
        'rakṣatvaśeṣakṛcchrebhyo viṣvaksenasya vāhanam ||'
      ],
      meaning: 'May the glorious Garuḍa—whose very wings resound with Vedic hymns and meters—and Lord Viṣvaksena’s divine host-chariot protect us from every lingering hardship!',
      words: [
        { surface: 'स्तोत्रस्तोभश्छन्दोमयः', split: 'स्तोत्र + स्तोभः + छन्दोमयः', meaning: 'resounding with Sāma chants and embodied in Vedic meters' },
        { surface: 'अशेषकृच्छ्रेभ्यः', split: 'अशेष + कृच्छ्रेभ्यः', meaning: 'from all hardships without exception' },
        { surface: 'विष्वक्सेनस्य वाहनम्', split: 'विष्वक्सेनस्य + वाहनम्', meaning: 'the carrier/vehicle of Viṣvaksena (variant: विष्वक्सेनः स्वनामभिः)' }
      ],
      note: 'Garuḍa is revered in the Vedas as Suparṇa, the living embodiment of Sāmaveda hymns.'
    },
    {
      num: 30,
      section: 'weapons',
      speaker: '',
      lines: [
        'सर्वापद्भ्यो हरेर्नामरूपयानायुधानि वः ।',
        'बुद्धीन्द्रियमनःप्राणान् पान्तु पार्षदभूषणाः ॥'
      ],
      iast: [
        'sarvāpadbhyo harernāmarūpayānāyudhāni vaḥ |',
        'buddhīndriyamanaḥprāṇān pāntu pārṣadabhūṣaṇāḥ ||'
      ],
      meaning: 'May Lord Hari’s holy Names, divine Forms, carrier (Garuḍa), weapons, attendants, and ornaments guard our intellect, senses, mind, and vital breaths from every calamity!',
      words: [
        { surface: 'सर्वापद्भ्यः', split: 'सर्व + आपद्भ्यः', meaning: 'from all calamities / perils' },
        { surface: 'नामरूपयानायुधानि', split: 'नाम + रूप + यान + आयुधानि', meaning: 'names, forms, vehicle, and weapons' },
        { surface: 'बुद्धीन्द्रियमनःप्राणान्', split: 'बुद्धि + इन्द्रिय + मनः + प्राणान्', meaning: 'our intellect, senses, mind, and life-force' },
        { surface: 'पार्षदभूषणाः', split: 'पार्षद + भूषणाः', meaning: 'His eternal associates and divine ornaments' }
      ],
      note: 'Summarizes the entire protective retinue guarding the four subtle faculties of human life.'
    },
    {
      num: 31,
      section: 'weapons',
      speaker: '',
      lines: [
        'यथा हि भगवानेव वस्तुतः सदसच्च यत् ।',
        'सत्येनानेन नः सर्वे यान्तु नाशमुपद्रवाः ॥'
      ],
      iast: [
        'yathā hi bhagavāneva vastutaḥ sadasacca yat |',
        'satyenānena naḥ sarve yāntu nāśamupadravāḥ ||'
      ],
      meaning: 'Just as the Supreme Lord alone is truly all that exists—both cause and effect, subtle and manifest—by the power of this eternal Truth, may all our afflictions perish!',
      words: [
        { surface: 'वस्तुतः सदसच्च', split: 'वस्तुतः + सत् + असत् + च', meaning: 'in ultimate reality, both being/cause and non-being/effect' },
        { surface: 'सत्येनानेन', split: 'सत्येन + अनेन', meaning: 'by this very Truth (Instrumental)' },
        { surface: 'यान्तु नाशमुपद्रवाः', split: 'यान्तु + नाशम् + उपद्रवाः', meaning: 'may all calamities go to destruction' }
      ],
      note: 'A majestic Advaita/Bhāgavata declaration (satya-kriyā): invoking ultimate Truth itself as the supreme shield.'
    },
    {
      num: 32,
      section: 'weapons',
      speaker: '',
      lines: [
        'यथैकात्म्यानुभावानां विकल्परहितः स्वयम् ।',
        'भूषणायुधलिङ्गाख्या धत्ते शक्तीः स्वमायया ॥'
      ],
      iast: [
        'yathaikātmyānubhāvānāṃ vikalparahitaḥ svayam |',
        'bhūṣaṇāyudhaliṅgākhyā dhatte śaktīḥ svamāyayā ||'
      ],
      meaning: 'Even though the Supreme Lord is in Himself utterly free of duality and division—realized by sages of non-dual vision—by His own divine potency (yoga-māyā) He assumes ornaments, weapons, forms, and names.',
      words: [
        { surface: 'यथैकात्म्यानुभावानां', split: 'यथा + ऐकात्म्य + अनुभावानाम्', meaning: 'for those who experience pure Oneness (non-duality)' },
        { surface: 'विकल्परहितः स्वयम्', split: 'विकल्प + रहितः + स्वयम्', meaning: 'free of all differentiation in His own nature' },
        { surface: 'धत्ते शक्तीः स्वमायया', split: 'धत्ते + शक्तीः + स्वमायया', meaning: 'manifests divine energies through His own Māyā' }
      ],
      note: 'Bridges Nirguṇa (formless Oneness) and Saguṇa (loving forms & weapons) seamlessly in one verse.'
    },
    {
      num: 33,
      section: 'weapons',
      speaker: '',
      lines: [
        'तेनैव सत्यमानेन सर्वज्ञो भगवान् हरिः ।',
        'पातु सर्वैः स्वरूपैर्नः सदा सर्वत्र सर्वगः ॥'
      ],
      iast: [
        'tenaiva satyamānena sarvajño bhagavān hariḥ |',
        'pātu sarvaiḥ svarūpairnaḥ sadā sarvatra sarvagaḥ ||'
      ],
      meaning: 'By that very unshakable Truth, may the all-knowing, all-pervading Lord Hari protect us in all His divine forms—always, everywhere, and forever!',
      words: [
        { surface: 'तेनैव सत्यमानेन', split: 'तेन + एव + सत्यमानेन', meaning: 'by that very standard of Truth' },
        { surface: 'सर्वज्ञो भगवान्', split: 'सर्वज्ञः + भगवान्', meaning: 'the omniscient Blessed Lord' },
        { surface: 'सर्वैः स्वरूपैः', split: 'सर्वैः + स्वरूपैः', meaning: 'through all His sacred forms' },
        { surface: 'सदा सर्वत्र सर्वगः', split: 'सदा + सर्वत्र + सर्वगः', meaning: 'always, everywhere, all-pervading' }
      ],
      note: 'Love the triple alliteration: सदा · सर्वत्र · सर्वगः (“always, everywhere, omnipresent”).'
    },
    {
      num: 34,
      section: 'weapons',
      speaker: '',
      lines: [
        'विदिक्षु दिक्षूर्ध्वमधः समन्ता-',
        'दन्तर्बहिर्भगवान्नारसिंहः ।',
        'प्रहापयँल्लोकभयं स्वनेन',
        'स्वतेजसा ग्रस्तसमस्ततेजाः ॥'
      ],
      iast: [
        'vidikṣu dikṣūrdhvamadhaḥ samantā-',
        'dantarbahirbhagavānnārasiṃhaḥ |',
        'prahāpayaṃllokabhayaṃ svanena',
        'svatejasā grastasamastatejāḥ ||'
      ],
      meaning: 'In every corner and cardinal direction, above and below, on all sides, within and without—may Lord Narasiṃha, whose roar banishes all worldly fear and whose splendour eclipses every other light, protect us!',
      words: [
        { surface: 'विदिक्षु दिक्षूर्ध्वमधः', split: 'विदिक्षु + दिक्षु + ऊर्ध्वम् + अधः', meaning: 'in intermediate corners, cardinal directions, above and below' },
        { surface: 'अन्तर्बहिः', split: 'अन्तः + बहिः', meaning: 'inside (within the heart) and outside' },
        { surface: 'प्रहापयँल्लोकभयं स्वनेन', split: 'प्रहापयन् + लोकभयम् + स्वनेन', meaning: 'driving away cosmic fear with His thunderous roar' },
        { surface: 'ग्रस्तसमस्ततेजाः', split: 'ग्रस्त + समस्त + तेजाः', meaning: 'whose radiance outshines all other splendours' }
      ],
      note: 'Upajāti meter — the soaring climax of the core Nārāyaṇa Kavacam.'
    },
    {
      num: 35,
      section: 'phala',
      speaker: '',
      lines: [
        'मघवन्निदमाख्यातं वर्म नारायणात्मकम् ।',
        'विजेष्यस्यञ्जसा येन दंशितोऽसुरयूथपान् ॥'
      ],
      iast: [
        'maghavannidamākhyātaṃ varma nārāyaṇātmakam |',
        'vijeṣyasyañjasā yena daṃśito’surayūthapān ||'
      ],
      meaning: 'Viśvarūpa concluded: O Indra (Maghavan), I have now revealed to you this armor of Nārāyaṇa; clad in this shield, you shall effortlessly conquer all the commanders of the asuras.',
      words: [
        { surface: 'मघवन्निदमाख्यातं', split: 'मघवन् + इदम् + आख्यातम्', meaning: 'O Indra, this has been declared' },
        { surface: 'विजेष्यस्यञ्जसा', split: 'विजेष्यसि + अञ्जसा', meaning: 'you shall easily/straightway conquer (Future)' },
        { surface: 'दंशितः', split: 'दंशितः', meaning: 'armored / clad in spiritual mail' }
      ],
      note: ''
    },
    {
      num: 36,
      section: 'phala',
      speaker: '',
      lines: [
        'एतद्धारयमाणस्तु यं यं पश्यति चक्षुषा ।',
        'पदा वा संस्पृशेत्सद्यः साध्वसात्स विमुच्यते ॥'
      ],
      iast: [
        'etaddhārayamāṇastu yaṃ yaṃ paśyati cakṣuṣā |',
        'padā vā saṃspṛśetsadyaḥ sādhvasātsa vimucyate ||'
      ],
      meaning: 'Whoever wears this spiritual armor radiates such grace that whomever they merely behold with their eyes—or touch with their feet—is instantly freed from all terror and dread.',
      words: [
        { surface: 'धारयमाणः', split: 'धारयमाणः (Pres. Part.)', meaning: 'one who bears/recites this armor' },
        { surface: 'पश्यति चक्षुषा', split: 'पश्यति + चक्षुषा', meaning: 'looks upon with the eyes' },
        { surface: 'सद्यः साध्वसाद्विमुच्यते', split: 'सद्यः + साध्वसात् + विमुच्यते', meaning: 'is immediately released from fear' }
      ],
      note: ''
    },
    {
      num: 37,
      section: 'phala',
      speaker: '',
      lines: [
        'न कुतश्चिद्भयं तस्य विद्यां धारयतो भवेत् ।',
        'राजदस्युग्रहादिभ्यो व्याघ्रादिभ्यश्च कर्हिचित् ॥'
      ],
      iast: [
        'na kutaścidbhayaṃ tasya vidyāṃ dhārayato bhavet |',
        'rājadasyugrahādibhyo vyāghrādibhyaśca karhicit ||'
      ],
      meaning: 'For one who holds this sacred wisdom in the heart, fear can never arise from anywhere—not from kings, thieves, hostile planets, wild tigers, nor any danger at any time.',
      words: [
        { surface: 'न कुतश्चिद्भयं', split: 'न + कुतश्चित् + भयम्', meaning: 'no fear from any quarter' },
        { surface: 'राजदस्युग्रहादिभ्यः', split: 'राज + दस्यु + ग्रह + आदिभ्यः', meaning: 'from rulers, bandits, adverse planets, etc.' },
        { surface: 'व्याघ्रादिभ्यश्च कर्हिचित्', split: 'व्याघ्र + आदिभ्यः + च + कर्हिचित्', meaning: 'nor ever from tigers and fierce beasts' }
      ],
      note: ''
    },
    {
      num: 38,
      section: 'phala',
      speaker: '',
      lines: [
        'इमां विद्यां पुरा कश्चित्कौशिको धारयन्द्विजः ।',
        'योगधारणया स्वाङ्गं जहौ स मरुधन्वनि ॥'
      ],
      iast: [
        'imāṃ vidyāṃ purā kaścitkauśiko dhārayandvijaḥ |',
        'yogadhāraṇayā svāṅgaṃ jahau sa marudhanvani ||'
      ],
      meaning: 'Long ago, a brāhmaṇa of the Kauśika lineage, firmly holding this sacred kavaca, peacefully cast off his mortal body in the desert through yogic absorption.',
      words: [
        { surface: 'कौशिको द्विजः', split: 'कौशिकः + द्विजः', meaning: 'a brāhmaṇa sage named Kauśika' },
        { surface: 'योगधारणया', split: 'योग + धारणया', meaning: 'by deep yogic concentration' },
        { surface: 'स्वाङ्गं जहौ मरुधन्वनि', split: 'स्व + अङ्गम् + जहौ + मरुधन्वनि', meaning: 'left his own body in the desert land' }
      ],
      note: 'Begins the famous narrative proving the kavaca’s potency even long after departure from the body.'
    },
    {
      num: 39,
      section: 'phala',
      speaker: '',
      lines: [
        'तस्योपरि विमानेन गन्धर्वपतिरेकदा ।',
        'ययौ चित्ररथः स्त्रीभिर्वृतो यत्र द्विजक्षयः ॥'
      ],
      iast: [
        'tasyopari vimānena gandharvapatirekadā |',
        'yayau citrarathaḥ strībhirvṛto yatra dvijakṣayaḥ ||'
      ],
      meaning: 'Once, Citraratha, king of the Gandharvas, was flying in his celestial chariot surrounded by companions directly over the desert spot where the sage’s body had been laid to rest.',
      words: [
        { surface: 'तस्योपरि विमानेन', split: 'तस्य + उपरि + विमानेन', meaning: 'above that spot by aerial chariot' },
        { surface: 'गन्धर्वपतिश्चित्ररथः', split: 'गन्धर्वपतिः + चित्ररथः', meaning: 'Citraratha, lord of Gandharvas' },
        { surface: 'यत्र द्विजक्षयः', split: 'यत्र + द्विज + क्षयः', meaning: 'where the brāhmaṇa’s body had passed away' }
      ],
      note: ''
    },
    {
      num: 40,
      section: 'phala',
      speaker: '',
      lines: [
        'गगनान्न्यपतत्सद्यः सविमानो ह्यवाक्शिराः ।',
        'स बालखिल्यवचनादस्थीन्यादाय विस्मितः ।',
        'प्राप्य प्राच्यां सरस्वत्यां स्नात्वा धाम स्वमन्वगात् ॥'
      ],
      iast: [
        'gaganānnyapatatsadyaḥ savimāno hyavākśirāḥ |',
        'sa bālakhilyavacanādasthīnyādāya vismitaḥ |',
        'prāpya prācyāṃ sarasvatyāṃ snātvā dhāma svamanvagāt ||'
      ],
      meaning: 'Instantly he plunged headfirst from the sky along with his chariot! Astonished, guided by the Vālakhilya sages, he reverently gathered the sage’s bones, brought them to the east-flowing Sarasvatī river, bathed there, and returned safely to his heavenly abode.',
      words: [
        { surface: 'गगनान्न्यपतत्सद्यः', split: 'गगनात् + न्यपतत् + सद्यः', meaning: 'fell suddenly from the sky' },
        { surface: 'अवाक्शिराः', split: 'अवाक् + शिराः', meaning: 'head downward' },
        { surface: 'बालखिल्यवचनात्', split: 'बालखिल्य + वचनात्', meaning: 'on the counsel of the Vālakhilya sages' },
        { surface: 'प्राच्यां सरस्वत्यां स्नात्वा', split: 'प्राच्याम् + सरस्वत्याम् + स्नात्वा', meaning: 'having bathed in the east-flowing Sarasvatī' }
      ],
      note: 'A rare 3-line (6-pāda) Anuṣṭubh verse in the Śrīmad Bhāgavatam.'
    },
    {
      num: 41,
      section: 'victory',
      speaker: '',
      lines: [
        'य इदं शृणुयात्काले यो धारयति चादृतः ।',
        'तं नमस्यन्ति भूतानि मुच्यते सर्वतो भयात् ॥'
      ],
      iast: [
        'ya idaṃ śṛṇuyātkāle yo dhārayati cādṛtaḥ |',
        'taṃ namasyanti bhūtāni mucyate sarvato bhayāt ||'
      ],
      meaning: 'Śrī Śuka declared: Whoever listens to this sacred Nārāyaṇa Kavacam in times of need, or upholds and recites it with deep reverence—all beings bow in respect to that person, who is liberated from fear on every side!',
      words: [
        { surface: 'शृणुयात्काले', split: 'शृणुयात् + काले', meaning: 'listens in due time / in hours of peril' },
        { surface: 'धारयति चादृतः', split: 'धारयति + च + आदृतः', meaning: 'and bears/chants it with reverence' },
        { surface: 'तं नमस्यन्ति भूतानि', split: 'तम् + नमस्यन्ति + भूतानि', meaning: 'all creatures pay honor to him' },
        { surface: 'मुच्यते सर्वतो भयात्', split: 'मुच्यते + सर्वतः + भयात्', meaning: 'is freed from fear everywhere' }
      ],
      note: ''
    },
    {
      num: 42,
      section: 'victory',
      speaker: 'Śrī Śuka Uvāca · श्रीशुक उवाच',
      lines: [
        'एतां विद्यामधिगतो विश्वरूपाच्छतक्रतुः ।',
        'त्रैलोक्यलक्ष्मीं बुभुजे विनिर्जित्य मृधेऽसुरान् ॥'
      ],
      iast: [
        'etāṃ vidyāmadhigato viśvarūpācchatakratuḥ |',
        'trailokyalakṣmīṃ bubhuje vinirjitya mṛdhe’surān ||'
      ],
      meaning: 'Receiving this supreme sacred knowledge from Sage Viśvarūpa, Indra (Śatakratu, performer of a hundred sacrifices) vanquished the asuras in battle and enjoyed the radiant glory of all three worlds.',
      words: [
        { surface: 'एतां विद्यामधिगतः', split: 'एताम् + विद्याम् + अधिगतः', meaning: 'having obtained this sacred knowledge (kavaca)' },
        { surface: 'विश्वरूपाच्छतक्रतुः', split: 'विश्वरूपात् + शतक्रतुः', meaning: 'Indra (Śatakratu) from Viśvarūpa' },
        { surface: 'त्रैलोक्यलक्ष्मीं बुभुजे', split: 'त्रैलोक्य + लक्ष्मीम् + बुभुजे', meaning: 'enjoyed the sovereign prosperity of the three worlds' }
      ],
      note: 'Closes Chapter 8 of Canto 6: इति श्रीमद्भागवते महापुराणे षष्ठस्कन्धे नारायणकवचं नाम अष्टमोऽध्यायः ॥'
    }
  ]
};
