// Complete Śrī Hanumān Cālīsā (श्री हनुमान चालीसा) — Gosvāmī Tulasīdāsa
// Canonical Gita Press Gorakhpur edition · 2 Opening Dohās, 40 Caupāīs & 1 Closing Dohā (43 Verses)
// Every verse includes authentic Devanagari, IAST, section grouping, clear English meaning,
// word-by-word splits (with Sanskrit tatsama/tadbhava cognates), and concise study notes.

export const HANUMAN_CHALISA = {
  id: 'hanuman-chalisa',
  isMultiVerse: true,
  title: 'Śrī Hanumān Cālīsā — Forty Verses in Praise of Hanumān',
  sanskritTitle: 'श्री हनुमान चालीसा',
  source: 'Gosvāmī Tulasīdāsa (Awadhi · 2 Opening Dohās, 40 Caupāīs & Closing Dohā)',
  difficulty: 'Complete Cālīsā (43 Verses)',
  moduleRequired: 1,
  meter: 'Dohā & Caupāī (16 mātrās per pāda)',
  xpReward: 150,
  localMaster: {
    id: 'hanuman-hariharan-local',
    src: 'audio/masters/hanuman-chalisa.m4a',
    artist: 'Hariharan · Studio Chant',
    shortLabel: 'Hariharan',
    subLabel: 'Ad-Free Local Audio',
    durationSec: 515,
    // Exact studio 36.00s grid + ear-verified Dohā cuts across all 43/43 verses (zero skipped)
    verseEnds: {
      1: 57.68, 2: 78.70, 3: 110.93, 4: 118.93, 5: 126.93, 6: 135.40,
      7: 146.93, 8: 154.93, 9: 162.93, 10: 171.40, 11: 182.93, 12: 190.93,
      13: 198.93, 14: 207.40, 15: 218.93, 16: 226.93, 17: 234.93, 18: 243.40,
      19: 254.93, 20: 262.93, 21: 270.93, 22: 279.40, 23: 290.93, 24: 298.93,
      25: 306.93, 26: 315.40, 27: 326.93, 28: 334.93, 29: 342.93, 30: 351.40,
      31: 362.93, 32: 370.93, 33: 378.93, 34: 387.40, 35: 398.93, 36: 406.93,
      37: 414.93, 38: 423.40, 39: 434.93, 40: 442.93, 41: 450.93, 42: 459.95,
      43: 486.90
    },
    verseMidpoints: {
      1: 44.70, 2: 68.00, 3: 106.86, 4: 114.87, 5: 122.87, 6: 131.10,
      7: 142.86, 8: 150.87, 9: 158.87, 10: 167.10, 11: 178.86, 12: 186.87,
      13: 194.87, 14: 203.10, 15: 214.86, 16: 222.87, 17: 230.87, 18: 239.10,
      19: 250.86, 20: 258.87, 21: 266.87, 22: 275.10, 23: 286.86, 24: 294.87,
      25: 302.87, 26: 311.10, 27: 322.86, 28: 330.87, 29: 338.87, 30: 347.10,
      31: 358.86, 32: 366.87, 33: 374.87, 34: 383.10, 35: 394.86, 36: 402.87,
      37: 410.87, 38: 419.10, 39: 430.86, 40: 438.87, 41: 446.87, 42: 455.37,
      43: 474.75
    },
    anchors: [
      [1, 31.70], [2, 57.76], [3, 102.95], [4, 110.97], [5, 118.97],
      [6, 126.97], [7, 138.95], [8, 146.97], [9, 154.97], [10, 162.97],
      [11, 174.95], [12, 182.97], [13, 190.97], [14, 198.97], [15, 210.95],
      [16, 218.97], [17, 226.97], [18, 234.97], [19, 246.95], [20, 254.97],
      [21, 262.97], [22, 270.97], [23, 282.95], [24, 290.97], [25, 298.97],
      [26, 306.97], [27, 318.95], [28, 326.97], [29, 334.97], [30, 342.97],
      [31, 354.95], [32, 362.97], [33, 370.97], [34, 378.97], [35, 390.95],
      [36, 398.97], [37, 406.97], [38, 414.97], [39, 426.95], [40, 434.97],
      [41, 442.97], [42, 450.97], [43, 462.80], [44, 486.90]
    ]
  },
  verseLines: [
    'जय हनुमान ज्ञान गुन सागर ।',
    'जय कपीस तिहुँ लोक उजागर ॥'
  ],
  iastLines: [
    'jaya hanumāna jñāna guna sāgara |',
    'jaya kapīsa tihuṁ loka ujāgara ||'
  ],
  intro: 'Composed in the 16th century by Gosvāmī Tulasīdāsa in lyrical Awadhi, the Śrī Hanumān Cālīsā consists of two opening Dohās, forty Caupāīs, and one closing Dohā celebrating the wisdom, courage, and unswerving devotion of Lord Hanumān. Though written in Awadhi, it is woven deeply with Sanskrit vocabulary—both direct tatsama loans (ज्ञान, सागर, अतुलित, सूक्ष्म, अनुग्रह) and musical tadbhava descendants (गुन ← गुण, बिक्रम ← विक्रम, जुग ← युग, जसु ← यशः)—making it an inspiring bridge for Sanskrit learners.',
  sections: [
    { id: 'opening-doha', title: 'Opening Dohās · Guru & Pavanakumāra Invocation', range: [1, 2], displayRange: 'D1–D2' },
    { id: 'glory-virtues', title: 'I. Ocean of Wisdom, Strength & Devotion', range: [3, 10], displayRange: '1–8' },
    { id: 'ramayana-deeds', title: 'II. Heroic Deeds in Laṅkā & Sañjīvanī', range: [11, 18], displayRange: '9–16' },
    { id: 'miracles-grace', title: 'III. Cosmic Leaps & Unrivalled Protector', range: [19, 26], displayRange: '17–24' },
    { id: 'healing-siddhis', title: 'IV. Dispeller of Suffering & Bestower of Siddhis', range: [27, 34], displayRange: '25–32' },
    { id: 'bhakti-phalashruti', title: 'V. Supreme Bhakti & Phalaśruti', range: [35, 42], displayRange: '33–40' },
    { id: 'closing-doha', title: 'Closing Dohā · Indwelling Grace of Śrī Rāma & Hanumān', range: [43, 43], displayRange: 'D3' }
  ],
  verses: [
    {
      num: 1,
      label: 'D1',
      section: 'opening-doha',
      speaker: 'Dohā · दोहा',
      lines: [
        'श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि ।',
        'बरनउँ रघुबर बिमल जसु, जो दायकु फल चारि ॥'
      ],
      iast: [
        'śrīguru carana saroja raja, nija manu mukuru sudhāri |',
        'baranauṁ raghubara bimala jasu, jo dāyaku phala cāri ||'
      ],
      meaning: 'With the dust of my revered Guru’s lotus feet, I cleanse the mirror of my own mind, and then describe the spotless glory of Śrī Rāma (the best of the Raghu lineage), which bestows the four fruits of human life (dharma, artha, kāma, and mokṣa).',
      words: [
        { surface: 'श्रीगुरु', split: 'श्री + गुरु', meaning: 'revered spiritual preceptor' },
        { surface: 'चरन सरोज रज', split: 'चरण + सरोज + रजस्', meaning: 'dust of the lotus feet' },
        { surface: 'निज मनु मुकुरु', split: 'निज + मनः + मुकुरः', meaning: 'the mirror of one’s own mind' },
        { surface: 'बरनउँ रघुबर', split: 'वर्णयामि + रघुवर', meaning: 'I describe the noble scion of Raghu (Rāma)' },
        { surface: 'बिमल जसु', split: 'विमल + यशः', meaning: 'spotless, pure glory' },
        { surface: 'फल चारि', split: 'चत्वारि फलानि (Puruṣārthas)', meaning: 'the four goals: dharma, artha, kāma, mokṣa' }
      ],
      note: 'Classic Awadhi tadbhava sound shifts from Sanskrit appear right away: चरन ← चरण, बिमल ← विमल, जसु ← यशः, बरनउँ ← √वर्ण.'
    },
    {
      num: 2,
      label: 'D2',
      section: 'opening-doha',
      speaker: '',
      lines: [
        'बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार ।',
        'बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार ॥'
      ],
      iast: [
        'buddhihīna tanu jānike, sumirauṁ pavana-kumāra |',
        'bala budhi bidyā dehu mohiṁ, harahu kalesa bikāra ||'
      ],
      meaning: 'Knowing myself to be weak in intellect and frail of body, I meditate upon Hanumān, son of the Wind-god. Grant me strength, wisdom, and true knowledge, and remove all my afflictions and imperfections.',
      words: [
        { surface: 'बुद्धिहीन तनु', split: 'बुद्धि + हीन + तनुः', meaning: 'body/self devoid of intellect' },
        { surface: 'सुमिरौं', split: '√स्मृ (to remember)', meaning: 'I remember / contemplate' },
        { surface: 'पवन-कुमार', split: 'पवन + कुमारः', meaning: 'son of the Wind-god (Vāyu)' },
        { surface: 'बल बुधि बिद्या', split: 'बलम् + बुद्धिः + विद्या', meaning: 'strength, discernment, and spiritual knowledge' },
        { surface: 'कलेस बिकार', split: 'क्लेश + विकार', meaning: 'sufferings/afflictions and mental impurities' }
      ],
      note: 'कलेस splits the Sanskrit conjunct in क्लेश (epenthesis), while बिकार ← विकार and बिद्या ← विद्या show the regular Awadhi v → b shift.'
    },
    {
      num: 3,
      label: '1',
      section: 'glory-virtues',
      speaker: 'Caupāī · चौपाई',
      lines: [
        'जय हनुमान ज्ञान गुन सागर ।',
        'जय कपीस तिहुँ लोक उजागर ॥'
      ],
      iast: [
        'jaya hanumāna jñāna guna sāgara |',
        'jaya kapīsa tihuṁ loka ujāgara ||'
      ],
      meaning: 'Victory to Hanumān, ocean of wisdom and noble virtues! Victory to the Lord of the Vānaras, who illuminates all three worlds!',
      words: [
        { surface: 'जय', split: 'जय (√जि)', meaning: 'victory / glory be to' },
        { surface: 'ज्ञान गुन सागर', split: 'ज्ञान + गुण + सागरः', meaning: 'ocean of knowledge and virtue' },
        { surface: 'कपीस', split: 'कपि + ईशः', meaning: 'lord of the monkeys (Vānaras)' },
        { surface: 'तिहुँ लोक', split: 'त्रि + लोकः', meaning: 'the three worlds (bhūḥ, bhuvaḥ, svaḥ)' },
        { surface: 'उजागर', split: 'उद् + जागर / उज्ज्वल', meaning: 'illuminator / radiant and renowned' }
      ],
      note: 'कपीस reflects Sanskrit Guṇa/Savarna Dīrgha sandhi कपि + ईशः = कपीशः (with s replacing ś in Awadhi).'
    },
    {
      num: 4,
      label: '2',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'राम दूत अतुलित बल धामा ।',
        'अंजनि-पुत्र पवनसुत नामा ॥'
      ],
      iast: [
        'rāma dūta atulita bala dhāmā |',
        'aṁjani-putra pavanasuta nāmā ||'
      ],
      meaning: 'You are the messenger of Śrī Rāma and the abode of immeasurable strength. You are celebrated by the names Añjanī-putra (son of Añjanī) and Pavanasuta (son of the Wind-god).',
      words: [
        { surface: 'राम दूत', split: 'राम + दूतः', meaning: 'messenger / emissary of Śrī Rāma' },
        { surface: 'अतुलित', split: 'अ + तुलित (√तुल्)', meaning: 'incomparable, immeasurable' },
        { surface: 'बल धामा', split: 'बल + धामन्', meaning: 'abode / repository of strength' },
        { surface: 'अंजनि-पुत्र', split: 'अञ्जनी + पुत्रः', meaning: 'son of Mother Añjanī' },
        { surface: 'पवनसुत नामा', split: 'पवन + सुतः + नाम', meaning: 'named son of Vāyu (the Wind)' }
      ],
      note: 'अतुलित (a- + tulita, “unweighed/incomparable”) is a pure Sanskrit negative participle formed with नञ्-तत्पुरुष.'
    },
    {
      num: 5,
      label: '3',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'महाबीर बिक्रम बजरंगी ।',
        'कुमति निवार सुमति के संगी ॥'
      ],
      iast: [
        'mahābīra bikrama bajaraṅgī |',
        'kumati nivāra sumati ke saṅgī ||'
      ],
      meaning: 'Great hero of mighty valour, whose limbs are as firm as a thunderbolt (vajra): you dispel foolish, harmful thoughts and keep company with pure, wise understanding.',
      words: [
        { surface: 'महाबीर', split: 'महा + वीरः', meaning: 'great hero' },
        { surface: 'बिक्रम', split: 'विक्रमः', meaning: 'valour, mighty stride/prowess' },
        { surface: 'बजरंगी', split: 'वज्र + अङ्गी', meaning: 'one whose limbs are like Indra’s thunderbolt' },
        { surface: 'कुमति निवार', split: 'कु + मतिः + निवारकः', meaning: 'remover of ill-minded thoughts' },
        { surface: 'सुमति के संगी', split: 'सु + मतिः + सङ्गिन्', meaning: 'companion of good, lucid intellect' }
      ],
      note: 'Notice the crisp Sanskrit prefix contrast: कुमति (ku-mati, “bad/clouded mind”) vs. सुमति (su-mati, “good/wise mind”).'
    },
    {
      num: 6,
      label: '4',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'कंचन बरन बिराज सुबेसा ।',
        'कानन कुण्डल कुँचित केसा ॥'
      ],
      iast: [
        'kaṁcana barana birāja subesā |',
        'kānana kuṇḍala kuṁcita kesā ||'
      ],
      meaning: 'Golden-hued and radiant in fine adornment, you wear gleaming earrings in your ears and have gracefully curled locks of hair.',
      words: [
        { surface: 'कंचन बरन', split: 'काञ्चन + वर्णः', meaning: 'of golden complexion/radiance' },
        { surface: 'बिराज सुबेसा', split: 'विराजते + सु + वेशः', meaning: 'shining in splendid attire' },
        { surface: 'कानन कुण्डल', split: 'कर्णयोः + कुण्डले', meaning: 'earrings adorning the ears' },
        { surface: 'कुँचित केसा', split: 'कुञ्चित + केशाः', meaning: 'curling, wavy locks of hair' }
      ],
      note: 'बरन ← वर्ण (colour), सुबेसा ← सुवेश (fine attire), and केसा ← केश (hair).'
    },
    {
      num: 7,
      label: '5',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'हाथ बज्र औ ध्वजा बिराजे ।',
        'काँधे मूँज जनेउ साजे ॥'
      ],
      iast: [
        'hātha bajra au dhvajā birāje |',
        'kāṁdhe mūṁja janeu sāje ||'
      ],
      meaning: 'In your hands shine the thunderbolt mace (vajra) and the victory banner; across your shoulder rests the sacred thread woven of muñja grass.',
      words: [
        { surface: 'हाथ बज्र', split: 'हस्त + वज्रम्', meaning: 'mace / thunderbolt in hand' },
        { surface: 'ध्वजा बिराजे', split: 'ध्वजा + विराजते', meaning: 'banner gleams/resplends' },
        { surface: 'काँधे', split: 'स्कन्धे (Loc. Sg.)', meaning: 'across the shoulder' },
        { surface: 'मूँज जनेउ', split: 'मुञ्ज + यज्ञोपवीतम्', meaning: 'sacred thread made of muñja grass' }
      ],
      note: 'मूँज (muñja) grass is traditionally prescribed in Dharmaśāstra texts for the sacred thread (यज्ञोपवीत, Awadhi जनेउ) of a brahmacārin.'
    },
    {
      num: 8,
      label: '6',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'संकर सुवन केसरी नंदन ।',
        'तेज प्रताप महा जग वंदन ॥'
      ],
      iast: [
        'saṁkara suvana kesarī naṁdana |',
        'teja pratāpa mahā jaga vaṁdana ||'
      ],
      meaning: 'O incarnation (son) of Lord Śaṅkara and delight of King Kesarī, your immense radiance and glory are worshipped throughout the entire universe.',
      words: [
        { surface: 'संकर सुवन', split: 'शङ्कर + सूनुः/सुतः', meaning: 'manifestation / son of Lord Śiva (Rudra)' },
        { surface: 'केसरी नंदन', split: 'केसरी + नन्दनः', meaning: 'son and joy of Kesarī' },
        { surface: 'तेज प्रताप', split: 'तेजः + प्रतापः', meaning: 'splendour and commanding majesty' },
        { surface: 'महा जग वंदन', split: 'महा + जगत् + वन्दनः', meaning: 'greatly revered by the whole world' }
      ],
      note: 'Hanumān is revered in the Purāṇas as the eleventh Rudra (Ekādaśa Rudra) born through Vāyu to Añjanī and Kesarī.'
    },
    {
      num: 9,
      label: '7',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'बिद्यावान गुनी अति चातुर ।',
        'राम काज करिबे को आतुर ॥'
      ],
      iast: [
        'bidyāvāna gunī ati cātura |',
        'rāma kāja karibe ko ātura ||'
      ],
      meaning: 'Learned in all sacred sciences, rich in virtue, and extraordinarily astute, you are ever eager to accomplish Śrī Rāma’s mission.',
      words: [
        { surface: 'बिद्यावान', split: 'विद्या + वान् (मतुप्)', meaning: 'possessing supreme knowledge' },
        { surface: 'गुनी', split: 'गुणिन् (गुण + इन्)', meaning: 'endowed with noble qualities' },
        { surface: 'अति चातुर', split: 'अति + चतुरः', meaning: 'exceedingly clever and discerning' },
        { surface: 'राम काज', split: 'राम + कार्यम्', meaning: 'the work / mission of Śrī Rāma' },
        { surface: 'आतुर', split: 'आतुरः', meaning: 'eager, keenly devoted' }
      ],
      note: 'काज ← कार्यम् (work/duty). Notice Sanskrit possessive suffixes preserved in बिद्यावान (-vat) and गुनी (-in).'
    },
    {
      num: 10,
      label: '8',
      section: 'glory-virtues',
      speaker: '',
      lines: [
        'प्रभु चरित्र सुनिबे को रसिया ।',
        'राम लखन सीता मन बसिया ॥'
      ],
      iast: [
        'prabhu caritra sunibe ko rasiyā |',
        'rāma lakhana sītā mana basiyā ||'
      ],
      meaning: 'You delight deeply in hearing the sacred deeds of the Lord; Śrī Rāma, Lakṣmaṇa, and Sītā forever dwell within your heart.',
      words: [
        { surface: 'प्रभु चरित्र', split: 'प्रभु + चरित्रम्', meaning: 'the life and glorious deeds of the Lord' },
        { surface: 'सुनिबे को रसिया', split: 'श्रोतुम् + रसिकः', meaning: 'a connoisseur who relishes listening' },
        { surface: 'राम लखन सीता', split: 'राम + लक्ष्मण + सीता', meaning: 'Śrī Rāma, Lakṣmaṇa, and Mother Sītā' },
        { surface: 'मन बसिया', split: 'मनसि + वसति', meaning: 'ever dwelling in the heart/mind' }
      ],
      note: 'रसिया ← रसिक (from रस, “nectar/aesthetic essence”). लखन is the warm Awadhi form of Sanskrit लक्ष्मण.'
    },
    {
      num: 11,
      label: '9',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'सूक्ष्म रूप धरि सियहिं दिखावा ।',
        'बिकट रूप धरि लंक जरावा ॥'
      ],
      iast: [
        'sūkṣma rūpa dhari siyahiṁ dikhāvā |',
        'bikaṭa rūpa dhari laṁka jarāvā ||'
      ],
      meaning: 'Assuming a tiny form, you revealed yourself to Mother Sītā (in the Aśoka garden); assuming a fearsome, colossal form, you set Laṅkā ablaze.',
      words: [
        { surface: 'सूक्ष्म रूप', split: 'सूक्ष्म + रूपम्', meaning: 'subtle, diminutive form' },
        { surface: 'सियहिं दिखावा', split: 'सीतायै + दर्शितम्', meaning: 'showed (yourself) to Sītā' },
        { surface: 'बिकट रूप', split: 'विकट + रूपम्', meaning: 'tremendous, formidable form' },
        { surface: 'लंक जरावा', split: 'लङ्काम् + ज्वालितवान्', meaning: 'burned the golden city of Laṅkā' }
      ],
      note: 'These two deeds illustrate Hanumān’s mastery of the yogic siddhis Aṇimā (becoming minute) and Mahimā (becoming gigantic).'
    },
    {
      num: 12,
      label: '10',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'भीम रूप धरि असुर संहारे ।',
        'रामचन्द्र के काज संवारे ॥'
      ],
      iast: [
        'bhīma rūpa dhari asura saṁhāre |',
        'rāmacandra ke kāja saṁvāre ||'
      ],
      meaning: 'Taking on an awesome, gigantic form, you vanquished the demons (Rākṣasas) and brought every task of Śrī Rāmacandra to glorious fulfilment.',
      words: [
        { surface: 'भीम रूप धरि', split: 'भीम + रूपम् + धृत्वा', meaning: 'assuming a mighty, terrifying form' },
        { surface: 'असुर संहारे', split: 'असुरान् + संहृतवान्', meaning: 'destroyed the hostile demons' },
        { surface: 'रामचन्द्र के काज', split: 'रामचन्द्रस्य + कार्याणि', meaning: 'the undertakings of Śrī Rāmacandra' },
        { surface: 'संवारे', split: 'सम्यक् कृतवान्', meaning: 'accomplished seamlessly / set right' }
      ],
      note: 'संहर (saṃhāra, “destruction/withdrawal”) derives from सम् + √हृ.'
    },
    {
      num: 13,
      label: '11',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'लाय सजीवन लखन जियाये ।',
        'श्री रघुबीर हरषि उर लाये ॥'
      ],
      iast: [
        'lāya sajīvana lakhana jiyāye |',
        'śrī raghubīra haraṣi ura lāye ||'
      ],
      meaning: 'Bringing the life-restoring Sañjīvanī herb, you revived Lakṣmaṇa; overjoyed, Śrī Raghuvīra (Rāma) clasped you tightly to His heart.',
      words: [
        { surface: 'लाय सजीवन', split: 'सञ्जीवनीम् + आनीय', meaning: 'having brought the Sañjīvanī herb' },
        { surface: 'लखन जियाये', split: 'लक्ष्मणम् + जीवितवान्', meaning: 'restored Lakṣmaṇa to life' },
        { surface: 'हरषि', split: 'हृष्यन् / प्रहृष्टः', meaning: 'rejoicing, filled with delight' },
        { surface: 'उर लाये', split: 'उरसि + आलिङ्गितवान्', meaning: 'embraced to His chest/heart (उरस्)' }
      ],
      note: 'सजीवन ← सञ्जीवनी (सम् + √जीव्, “giving complete life”). उर derives directly from Sanskrit उरस् (“chest/bosom”).'
    },
    {
      num: 14,
      label: '12',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'रघुपति कीन्ही बहुत बड़ाई ।',
        'तुम मम प्रिय भरतहि सम भाई ॥'
      ],
      iast: [
        'raghupati kīnhī bahuta baṛāī |',
        'tuma mama priya bharatahi sama bhāī ||'
      ],
      meaning: 'Śrī Raghupati praised you profusely, declaring: “You are as dear to Me as My own brother Bharata!”',
      words: [
        { surface: 'रघुपति', split: 'रघु + पतिः', meaning: 'Lord of the Raghu dynasty (Rāma)' },
        { surface: 'बहुत बड़ाई', split: 'बहु + प्रशंसा/महत्त्वम्', meaning: 'immense praise and honour' },
        { surface: 'मम प्रिय', split: 'मम + प्रियः', meaning: 'dear / beloved to Me' },
        { surface: 'भरतहि सम भाई', split: 'भरतेन + समः + भ्राता', meaning: 'a brother equal to Bharata' }
      ],
      note: 'मम प्रिय (“dear to me”) is pure unchanged Sanskrit. बड़ाई contains the retroflex flap ड़ (ṛ), distinguishing Awadhi/Hindi phonology.'
    },
    {
      num: 15,
      label: '13',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'सहस बदन तुम्हरो जस गावैं ।',
        'अस कहि श्रीपति कण्ठ लगावैं ॥'
      ],
      iast: [
        'sahasa badana tumharo jasa gāvaiṁ |',
        'asa kahi śrīpati kaṇṭha lagāvaiṁ ||'
      ],
      meaning: '“May the thousand-hooded serpent Ādiśeṣa sing your glory!”—saying this, the Lord of Śrī (Rāma) drew Hanumān into a warm embrace.',
      words: [
        { surface: 'सहस बदन', split: 'सहस्र + वदनः (Ādiśeṣa)', meaning: 'the thousand-mouthed serpent Ananta/Śeṣa' },
        { surface: 'तुम्हरो जस गावैं', split: 'तव + यशः + गायन्ति', meaning: 'sing of your fame/glory' },
        { surface: 'श्रीपति', split: 'श्री + पतिः', meaning: 'consort of Lakṣmī (Viṣṇu/Rāma)' },
        { surface: 'कण्ठ लगावैं', split: 'कण्ठे + आलिङ्गति', meaning: 'embraces to His neck/heart' }
      ],
      note: 'सहस ← सहस्र (thousand) and बदन ← वदन (mouth/face). Tradition reads Ādiśeṣa as the tireless bard of divine praise.'
    },
    {
      num: 16,
      label: '14',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'सनकादिक ब्रह्मादि मुनीसा ।',
        'नारद सारद सहित अहीसा ॥'
      ],
      iast: [
        'sanakādika brahmādi munīsā |',
        'nārada sārada sahita ahīsā ||'
      ],
      meaning: 'The sages Sanaka and his brothers, Lord Brahmā and the lords of ascetics, Nārada, Goddess Sarasvatī, and the king of serpents (Ādiśeṣa)—',
      words: [
        { surface: 'सनकादिक', split: 'सनक + आदिकः', meaning: 'Sanaka, Sanandana, Sanātana, and Sanatkumāra' },
        { surface: 'ब्रह्मादि मुनीसा', split: 'ब्रह्म + आदि + मुनि + ईशाः', meaning: 'Brahmā and other great lords of sages' },
        { surface: 'नारद सारद', split: 'नारदः + शारदा (Sarasvatī)', meaning: 'Sage Nārada and Goddess Sarasvatī' },
        { surface: 'सहित अहीसा', split: 'सहित + अहि + ईशः', meaning: 'along with the lord of serpents (Śeṣa)' }
      ],
      note: 'This verse forms one continuous sentence with Caupāī 15: even all these cosmic luminaries cannot exhaust your praise. अहीस = अहि (serpent) + ईश (lord).'
    },
    {
      num: 17,
      label: '15',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'जम कुबेर दिगपाल जहाँ ते ।',
        'कबि कोबिद कहि सके कहाँ ते ॥'
      ],
      iast: [
        'jama kubera digapāla jahāṁ te |',
        'kabi kobida kahi sake kahāṁ te ||'
      ],
      meaning: '—Yama, Kubera, and all the guardians of the directions: how then could ordinary poets and scholars ever fully describe your greatness?',
      words: [
        { surface: 'जम कुबेर', split: 'यमः + कुबेरः', meaning: 'Lord Yama (dharma/death) and Kubera (wealth)' },
        { surface: 'दिगपाल', split: 'दिक् + पालाः', meaning: 'the directional guardians (Lokapālas)' },
        { surface: 'कबि कोबिद', split: 'कवि + कोविदाः', meaning: 'poets and learned scholars' },
        { surface: 'कहि सके कहाँ ते', split: 'कथं वक्तुं शक्नुयुः', meaning: 'how could they possibly tell (it all)?' }
      ],
      note: 'कोबिद ← कोविद (“learned/skilled”). The rhetorical pairing जहाँ ते … कहाँ ते captures awe before limitless divine glory.'
    },
    {
      num: 18,
      label: '16',
      section: 'ramayana-deeds',
      speaker: '',
      lines: [
        'तुम उपकार सुग्रीवहिं कीन्हा ।',
        'राम मिलाय राज पद दीन्हा ॥'
      ],
      iast: [
        'tuma upakāra sugrīvahiṁ kīnhā |',
        'rāma milāya rāja pada dīnhā ||'
      ],
      meaning: 'You rendered a supreme kindness to Sugrīva: introducing him to Śrī Rāma, you restored him to his royal throne.',
      words: [
        { surface: 'उपकार', split: 'उप + कारः', meaning: 'great kindness, timely help' },
        { surface: 'सुग्रीवहिं कीन्हा', split: 'सुग्रीवाय + कृतवान्', meaning: 'did for Sugrīva (Dative sense)' },
        { surface: 'राम मिलाय', split: 'रामेण + मेलयित्वा', meaning: 'having united/introduced him to Rāma' },
        { surface: 'राज पद दीन्हा', split: 'राज्य + पदम् + दत्तवान्', meaning: 'bestowed the position of kingship' }
      ],
      note: 'Recalls the Kiṣkindhā Kāṇḍa turning point where Hanumān forged the lifelong alliance between Śrī Rāma and Sugrīva.'
    },
    {
      num: 19,
      label: '17',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'तुम्हरो मंत्र बिभीषन माना ।',
        'लंकेश्वर भए सब जग जाना ॥'
      ],
      iast: [
        'tumharo maṁtra bibhīṣana mānā |',
        'laṁkeśvara bhae saba jaga jānā ||'
      ],
      meaning: 'Vibhīṣaṇa accepted your wise counsel, and as the whole world knows, he became the sovereign Lord of Laṅkā.',
      words: [
        { surface: 'तुम्हरो मंत्र', split: 'तव + मन्त्रः', meaning: 'your wise counsel / guidance' },
        { surface: 'बिभीषन माना', split: 'विभीषणः + अमन्यत', meaning: 'Vibhīṣaṇa heeded and followed' },
        { surface: 'लंकेश्वर', split: 'लङ्का + ईश्वरः', meaning: 'ruler / lord of Laṅkā' },
        { surface: 'सब जग जाना', split: 'सर्वं जगत् जानाति', meaning: 'the entire world knows' }
      ],
      note: 'Here मंत्र carries its classical Sanskrit sense of “deliberate counsel / strategic wisdom” (√मन्त्र्), not merely a chant.'
    },
    {
      num: 20,
      label: '18',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'जुग सहस्र जोजन पर भानू ।',
        'लील्यो ताहि मधुर फल जानू ॥'
      ],
      iast: [
        'juga sahasra jojana para bhānū |',
        'līlyo tāhi madhura phala jānū ||'
      ],
      meaning: 'Even though the Sun was blazing yugas, thousands of yojanas away, as a child you leaped and swallowed it, thinking it a sweet ripe fruit!',
      words: [
        { surface: 'जुग सहस्र जोजन', split: 'युग + सहस्र + योजनम्', meaning: 'traditional cosmic measure of distance (yuga × 1,000 × yojana)' },
        { surface: 'भानू', split: 'भानुः', meaning: 'the radiant Sun' },
        { surface: 'लील्यो ताहि', split: 'निगीर्णः सः', meaning: 'swallowed it up playfully' },
        { surface: 'मधुर फल जानू', split: 'मधुर + फलम् + ज्ञात्वा', meaning: 'mistaking it for a sweet fruit' }
      ],
      note: 'Sanskrit y → Awadhi j shows three times in a single line: जुग ← युग, जोजन ← योजन, and जानू ← √ज्ञा.'
    },
    {
      num: 21,
      label: '19',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'प्रभु मुद्रिका मेलि मुख माहीं ।',
        'जलधि लाँघि गए अचरज नाहीं ॥'
      ],
      iast: [
        'prabhu mudrikā meli mukha māhīṁ |',
        'jaladhi lāṁghi gae acaraja nāhīṁ ||'
      ],
      meaning: 'Holding the Lord’s signet ring in your mouth, you leaped effortlessly across the vast ocean—no wonder at all for one of your might!',
      words: [
        { surface: 'प्रभु मुद्रिका', split: 'प्रभु + मुद्रिका', meaning: 'Śrī Rāma’s royal signet ring' },
        { surface: 'मेलि मुख माहीं', split: 'मुखे + निधाय', meaning: 'placing it inside the mouth' },
        { surface: 'जलधि', split: 'जल + धिः', meaning: 'the ocean (“holder of waters”)' },
        { surface: 'लाँघि गए', split: 'लङ्घितवान्', meaning: 'crossed over in a single leap' },
        { surface: 'अचरज नाहीं', split: 'आश्चर्यं न अस्ति', meaning: 'there is no astonishment / wonder' }
      ],
      note: 'जलधि (water-receptacle) is a classic Sanskrit tatpuruṣa compound using -धि (from √धा, “to hold”), like निधि and वारिधि.'
    },
    {
      num: 22,
      label: '20',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'दुर्गम काज जगत के जेते ।',
        'सुगम अनुग्रह तुम्हरे तेते ॥'
      ],
      iast: [
        'durgama kāja jagata ke jete |',
        'sugama anugraha tumhare tete ||'
      ],
      meaning: 'Whatever tasks in this world appear impossibly difficult become effortlessly easy through your grace and favour.',
      words: [
        { surface: 'दुर्गम', split: 'दुर् + गम (difficult to cross)', meaning: 'arduous, impassable, difficult' },
        { surface: 'सुगम', split: 'सु + गम (easy to traverse)', meaning: 'smooth, attainable, easy' },
        { surface: 'अनुग्रह', split: 'अनु + ग्रहः', meaning: 'grace, blessing, compassionate favour' },
        { surface: 'जेते … तेते', split: 'यावन्ति … तावन्ति', meaning: 'as many as … all of them' }
      ],
      note: 'A luminous Sanskrit antonym pair: दुर् + गम् (दुर्गम, “hard to go”) transformed into सु + गम् (सुगम, “easy to go”) by अनुग्रह.'
    },
    {
      num: 23,
      label: '21',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'राम दुआरे तुम रखवारे ।',
        'होत न आज्ञा बिनु पैसारे ॥'
      ],
      iast: [
        'rāma duāre tuma rakhavāre |',
        'hota na ājñā binu paisāre ||'
      ],
      meaning: 'You stand as the noble guardian at the doorway to Śrī Rāma; without your permission, no one can gain entry.',
      words: [
        { surface: 'राम दुआरे', split: 'राम + द्वारे', meaning: 'at the gateway/door of Śrī Rāma' },
        { surface: 'रखवारे', split: 'रक्षकः / द्वारपालः', meaning: 'guardian / gatekeeper' },
        { surface: 'आज्ञा बिनु', split: 'आज्ञा + विना', meaning: 'without permission/command' },
        { surface: 'पैसारे', split: 'प्रवेशः', meaning: 'entrance / admission' }
      ],
      note: 'दुआरे ← द्वारे (Locative of द्वार, “door”). Tradition holds that devotion to Hanumān opens the heart to receive Śrī Rāma.'
    },
    {
      num: 24,
      label: '22',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'सब सुख लहै तुम्हारी सरना ।',
        'तुम रक्षक काहू को डरना ॥'
      ],
      iast: [
        'saba sukha lahai tumhārī saranā |',
        'tuma rakṣaka kāhū ko ḍaranā ||'
      ],
      meaning: 'Seeking refuge in you, one attains every true happiness; when you are the protector, what fear can touch anyone?',
      words: [
        { surface: 'सब सुख लहै', split: 'सर्वं सुखं लभते', meaning: 'obtains all joy and peace (√लभ्)' },
        { surface: 'तुम्हारी सरना', split: 'तव शरणे', meaning: 'in your shelter / refuge' },
        { surface: 'तुम रक्षक', split: 'त्वं रक्षकः', meaning: 'you are the guardian/protector' },
        { surface: 'काहू को डरना', split: 'कस्य भयम्', meaning: 'who has any cause to fear?' }
      ],
      note: 'सरना ← शरण (shelter/refuge), reflecting the classic bhakti theme of शरणगति (prapatti).'
    },
    {
      num: 25,
      label: '23',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'आपन तेज सम्हारौ आपै ।',
        'तीनों लोक हाँक तें काँपै ॥'
      ],
      iast: [
        'āpana teja samhārau āpai |',
        'tīnoṁ loka hāṁka teṁ kāṁpai ||'
      ],
      meaning: 'Only you yourself can restrain your own tremendous radiance; at your thunderous roar, all three worlds tremble.',
      words: [
        { surface: 'आपन तेज', split: 'स्वकीयं तेजः', meaning: 'your own fiery splendour/energy' },
        { surface: 'सम्हारौ आपै', split: 'स्वयमेव संधारयसि', meaning: 'you alone contain/govern it' },
        { surface: 'तीनों लोक', split: 'त्रयः लोकाः', meaning: 'all three realms of existence' },
        { surface: 'हाँक तें काँपै', split: 'गर्जनेन कम्पन्ते', meaning: 'shudder/quake at your battle cry' }
      ],
      note: 'काँपै descends from Sanskrit √कम्प् (“to tremble”).'
    },
    {
      num: 26,
      label: '24',
      section: 'miracles-grace',
      speaker: '',
      lines: [
        'भूत पिसाच निकट नहिं आवै ।',
        'महाबीर जब नाम सुनावै ॥'
      ],
      iast: [
        'bhūta pisāca nikaṭa nahiṁ āvai |',
        'mahābīra jaba nāma sunāvai ||'
      ],
      meaning: 'Ghosts, malevolent spirits, and dark forces never dare come near whenever the mighty hero Mahāvīra’s name is uttered.',
      words: [
        { surface: 'भूत पिसाच', split: 'भूताः + पिशाचाः', meaning: 'restless spirits and ghostly beings' },
        { surface: 'निकट नहिं आवै', split: 'निकटे न आगच्छति', meaning: 'does not come close' },
        { surface: 'महाबीर', split: 'महा + वीरः', meaning: 'the Great Hero (Hanumān)' },
        { surface: 'नाम सुनावै', split: 'नाम उच्चारयति', meaning: 'causes the sacred Name to be heard' }
      ],
      note: 'One of the most widely chanted protective couplets in North India, anchoring courage in nāma-smaraṇa.'
    },
    {
      num: 27,
      label: '25',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'नासै रोग हरै सब पीरा ।',
        'जपत निरंतर हनुमत बीरा ॥'
      ],
      iast: [
        'nāsai roga harai saba pīrā |',
        'japata niraṁtara hanumata bīrā ||'
      ],
      meaning: 'Illnesses vanish and every pain is dispelled for one who steadily repeats the name of the valiant Hanumān.',
      words: [
        { surface: 'नासै रोग', split: 'रोगान् नाशयति', meaning: 'destroys/eradicates disease' },
        { surface: 'हरै सब पीरा', split: 'सर्वां पीडां हरति', meaning: 'takes away all pain/suffering' },
        { surface: 'जपत निरंतर', split: 'निरन्तरं जपन्', meaning: 'chanting continuously without break' },
        { surface: 'हनुमत बीरा', split: 'हनूमत् + वीरः', meaning: 'the courageous Hanumān' }
      ],
      note: 'पीरा ← पीडा (pain, with Sanskrit retroflex ḍ → r), and नासै ← नाशयति (√नश्, causative).'
    },
    {
      num: 28,
      label: '26',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'संकट तें हनुमान छुड़ावै ।',
        'मन क्रम बचन ध्यान जो लावै ॥'
      ],
      iast: [
        'saṁkaṭa teṁ hanumāna chuṛāvai |',
        'mana krama bacana dhyāna jo lāvai ||'
      ],
      meaning: 'Hanumān rescues from every crisis whoever fixes meditation upon him in thought, deed, and speech.',
      words: [
        { surface: 'संकट तें', split: 'सङ्कटात् (Ablative)', meaning: 'from danger / deep trouble' },
        { surface: 'छुड़ावै', split: 'मोचयति', meaning: 'frees / delivers / rescues' },
        { surface: 'मन क्रम बचन', split: 'मनसा + कर्मणा + वाचा', meaning: 'in mind, action, and speech' },
        { surface: 'ध्यान जो लावै', split: 'यः ध्यानं दधाति', meaning: 'whoever applies steady contemplation' }
      ],
      note: 'मन क्रम बचन echoes the famous Sanskrit triad मनसा वाचा कर्मणा (“by thought, word, and deed”). Notice the nukta flap ड़ in छुड़ावै.'
    },
    {
      num: 29,
      label: '27',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'सब पर राम तपस्वी राजा ।',
        'तिनके काज सकल तुम साजा ॥'
      ],
      iast: [
        'saba para rāma tapasvī rājā |',
        'tinake kāja sakala tuma sājā ||'
      ],
      meaning: 'Supreme above all reigns Śrī Rāma, the ascetic king; even all of His grand undertakings were accomplished by you.',
      words: [
        { surface: 'सब पर', split: 'सर्वेभ्यः परः', meaning: 'supreme above everyone' },
        { surface: 'तपस्वी राजा', split: 'तपस्विन् + राजा', meaning: 'the austere, self-disciplined monarch' },
        { surface: 'काज सकल', split: 'सकलानि कार्याणि', meaning: 'all works / missions in their entirety' },
        { surface: 'तुम साजा', split: 'त्वं सम्पादितवान्', meaning: 'you adorned / brought to completion' }
      ],
      note: 'Even during fourteen years in the forest, Śrī Rāma upheld both tapas (ascetic restraint) and rājya-dharma (sovereign justice).'
    },
    {
      num: 30,
      label: '28',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'और मनोरथ जो कोई लावै ।',
        'सोइ अमित जीवन फल पावै ॥'
      ],
      iast: [
        'aura manoratha jo koī lāvai |',
        'soi amita jīvana phala pāvai ||'
      ],
      meaning: 'And whatever sincere aspiration a devotee brings before you, that person attains the boundless fruit of human life.',
      words: [
        { surface: 'और मनोरथ', split: 'अन्यः मनोरथः', meaning: 'any other heartfelt wish/desire' },
        { surface: 'सोइ अमित', split: 'सः एव + अमितः', meaning: 'that very one (receives) limitless' },
        { surface: 'जीवन फल', split: 'जीवन + फलम्', meaning: 'the true harvest/reward of life' },
        { surface: 'पावै', split: 'प्राप्नोति', meaning: 'obtains / attains' }
      ],
      note: 'मनोरथ literally means “chariot of the mind” (मनस् + रथः), i.e., a heartfelt wish or aspiration. अमित = अ + मित (“unmeasured”).'
    },
    {
      num: 31,
      label: '29',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'चारों जुग परताप तुम्हारा ।',
        'है परसिद्ध जगत उजियारा ॥'
      ],
      iast: [
        'cāroṁ juga paratāpa tumhārā |',
        'hai parasiddha jagata ujiyārā ||'
      ],
      meaning: 'Through all four cosmic ages (Satya, Tretā, Dvāpara, and Kali), your glory shines forth, renowned as a beacon across the universe.',
      words: [
        { surface: 'चारों जुग', split: 'चत्वारि युगानि', meaning: 'all four yugas (world-ages)' },
        { surface: 'परताप', split: 'प्रतापः', meaning: 'radiant power, renown' },
        { surface: 'परसिद्ध', split: 'प्रसिद्धः', meaning: 'widely celebrated, famed' },
        { surface: 'जगत उजियारा', split: 'जगति प्रकाशः', meaning: 'a light illuminating the whole world' }
      ],
      note: 'Hanumān is revered among the seven Cirañjīvīs (immortals) whose living presence sustains dharma across every yuga.'
    },
    {
      num: 32,
      label: '30',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'साधु संत के तुम रखवारे ।',
        'असुर निकंदन राम दुलारे ॥'
      ],
      iast: [
        'sādhu saṁta ke tuma rakhavāre |',
        'asura nikaṁdana rāma dulāre ||'
      ],
      meaning: 'You are the steadfast protector of the virtuous and saints, the vanquisher of demons, and the deeply beloved of Śrī Rāma.',
      words: [
        { surface: 'साधु संत', split: 'साधवः + सन्तः', meaning: 'righteous seekers and saintly beings' },
        { surface: 'रखवारे', split: 'रक्षकः', meaning: 'protector / guardian' },
        { surface: 'असुर निकंदन', split: 'असुर + निकन्दनः', meaning: 'destroyer/root-cutter of evil forces' },
        { surface: 'राम दुलारे', split: 'रामस्य प्रियतमः', meaning: 'beloved darling of Śrī Rāma' }
      ],
      note: 'निकन्दन is a Sanskrit agent noun (नि + √कन्द् / √कृत्, “one who uproots/subdues”).'
    },
    {
      num: 33,
      label: '31',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'अष्ट सिद्धि नौ निधि के दाता ।',
        'अस बर दीन जानकी माता ॥'
      ],
      iast: [
        'aṣṭa siddhi nau nidhi ke dātā |',
        'asa bara dīna jānakī mātā ||'
      ],
      meaning: 'You are the bestower of the eight yogic perfections (Aṣṭa Siddhis) and the nine treasures (Nava Nidhis)—such was the boon granted to you by Mother Jānakī (Sītā).',
      words: [
        { surface: 'अष्ट सिद्धि', split: 'अष्ट सिद्धयः', meaning: 'eight siddhis (Aṇimā, Mahimā, Garimā, Laghimā, Prāpti, Prākāmya, Īśitva, Vaśitva)' },
        { surface: 'नौ निधि', split: 'नव निधयः', meaning: 'nine sacred treasures (Padma, Mahāpadma, etc.)' },
        { surface: 'दाता', split: 'दातृ (Nom. Sg.)', meaning: 'generous giver / bestower' },
        { surface: 'बर दीन जानकी माता', split: 'वरं दत्तवती सीता', meaning: 'Mother Sītā granted this boon' }
      ],
      note: 'दाता is the pure Sanskrit Nom. Sg. of दातृ (“giver”), as in पितृ → पिता. बर ← वर (“boon”).'
    },
    {
      num: 34,
      label: '32',
      section: 'healing-siddhis',
      speaker: '',
      lines: [
        'राम रसायन तुम्हरे पासा ।',
        'सदा रहो रघुपति के दासा ॥'
      ],
      iast: [
        'rāma rasāyana tumhare pāsā |',
        'sadā raho raghupati ke dāsā ||'
      ],
      meaning: 'You possess the immortal elixir (rasāyana) of devotion to Śrī Rāma; remain forever the humble servant of the Lord of the Raghus.',
      words: [
        { surface: 'राम रसायन', split: 'राम + रस + अयनम्', meaning: 'the rejuvenating elixir of Śrī Rāma’s name and love' },
        { surface: 'तुम्हरे पासा', split: 'तव समीपे', meaning: 'in your keeping / with you' },
        { surface: 'सदा रहो', split: 'सदा तिष्ठसि', meaning: 'ever abide / remain' },
        { surface: 'रघुपति के दासा', split: 'रघुपतेः दासः', meaning: 'devoted servant of Raghupati' }
      ],
      note: 'रसायन (rasa + ayana, “path/essence of nectar”) is both an Āyurvedic term for longevity elixir and a bhakti metaphor for Rāma-nāma.'
    },
    {
      num: 35,
      label: '33',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'तुम्हरे भजन राम को पावै ।',
        'जनम जनम के दुख बिसरावै ॥'
      ],
      iast: [
        'tumhare bhajana rāma ko pāvai |',
        'janama janama ke dukha bisarāvai ||'
      ],
      meaning: 'Through heartfelt devotion to you, one finds Śrī Rāma Himself and leaves behind the sorrows accumulated across countless lifetimes.',
      words: [
        { surface: 'तुम्हरे भजन', split: 'तव भजनेन (√भज्)', meaning: 'by worshipping/singing devotion to you' },
        { surface: 'राम को पावै', split: 'रामं प्राप्नोति', meaning: 'attains Śrī Rāma' },
        { surface: 'जनम जनम के दुख', split: 'जन्म-जन्मान्तर + दुःखम्', meaning: 'sorrows of many births' },
        { surface: 'बिसरावै', split: 'विस्मारयति / विस्मरति', meaning: 'forgets / washes away' }
      ],
      note: 'बिसरावै preserves the Sanskrit root वि + √स्मृ (“to forget”).'
    },
    {
      num: 36,
      label: '34',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'अंत काल रघुबर पुर जाई ।',
        'जहाँ जन्म हरि-भक्त कहाई ॥'
      ],
      iast: [
        'aṁta kāla raghubara pura jāī |',
        'jahāṁ janma hari-bhakta kahāī ||'
      ],
      meaning: 'At the close of life, such a devotee goes to the eternal abode of Śrī Rāma (Sāketa); and wherever reborn, is known as a devotee of Lord Hari.',
      words: [
        { surface: 'अंत काल', split: 'अन्त + कालः', meaning: 'at the end of life (final hour)' },
        { surface: 'रघुबर पुर', split: 'रघुवरस्य पुरम् (Ayodhyā/Sāketa)', meaning: 'the divine city/abode of Śrī Rāma' },
        { surface: 'जहाँ जन्म', split: 'यत्र कुत्र जन्म', meaning: 'wherever birth may be taken' },
        { surface: 'हरि-भक्त कहाई', split: 'हरिभक्तः इति ख्यातम्', meaning: 'is celebrated as a devotee of Hari' }
      ],
      note: 'पुरम् (“city/abode”) appears in Sanskrit compounds like ब्रह्मपुर and विष्णुपुर; here it signifies liberation in Śrī Rāma’s abode.'
    },
    {
      num: 37,
      label: '35',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'और देवता चित्त न धरई ।',
        'हनुमत सेइ सर्ब सुख करई ॥'
      ],
      iast: [
        'aura devatā citta na dharaī |',
        'hanumata sei sarba sukha karaī ||'
      ],
      meaning: 'Even without holding other deities in mind, simply serving Hanumān with single-hearted devotion brings every joy and fulfilment.',
      words: [
        { surface: 'और देवता', split: 'अन्यः देवः', meaning: 'another deity' },
        { surface: 'चित्त न धरई', split: 'चित्ते न धारयति', meaning: 'does not hold in mind' },
        { surface: 'हनुमत सेइ', split: 'हनूमन्तं सेवमानः', meaning: 'serving/worshipping Hanumān' },
        { surface: 'सर्ब सुख करई', split: 'सर्वं सुखं करोति/लभते', meaning: 'brings forth / experiences every happiness' }
      ],
      note: 'Notice how चित्त (mind-stuff), देवता (deity), and सर्ब ← सर्व (all) reflect classical Vedānta and bhakti vocabulary.'
    },
    {
      num: 38,
      label: '36',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'संकट कटै मिटै सब पीरा ।',
        'जो सुमिरै हनुमत बलबीरा ॥'
      ],
      iast: [
        'saṁkaṭa kaṭai miṭai saba pīrā |',
        'jo sumirai hanumata balabīrā ||'
      ],
      meaning: 'Every crisis is severed and every pain dissolves away for the one who remembers the mighty, heroic Hanumān.',
      words: [
        { surface: 'संकट कटै', split: 'सङ्कटानि छिद्यन्ते', meaning: 'troubles are cut away' },
        { surface: 'मिटै सब पीरा', split: 'सर्वा पीडा नश्यति', meaning: 'all suffering is erased' },
        { surface: 'जो सुमिरै', split: 'यः स्मरति', meaning: 'whoever remembers/meditates upon' },
        { surface: 'बलबीरा', split: 'बल + वीरः', meaning: 'mighty hero' }
      ],
      note: 'Paired closely with Caupāī 25, this beloved verse reinforces healing and fearlessness through steady remembrance.'
    },
    {
      num: 39,
      label: '37',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'जै जै जै हनुमान गोसाईं ।',
        'कृपा करहु गुरु देव की नाईं ॥'
      ],
      iast: [
        'jai jai jai hanumāna gosāīṁ |',
        'kṛpā karahu guru deva kī nāīṁ ||'
      ],
      meaning: 'Victory, victory, victory to Lord Hanumān, master of the senses! Shower Your grace upon me just as a compassionate Guru does.',
      words: [
        { surface: 'जै जै जै', split: 'जय जय जय', meaning: 'triple acclamation of victory and praise' },
        { surface: 'गोसाईं', split: 'गोस्वामिन् (गो + स्वामी)', meaning: 'master of the senses / revered lord' },
        { surface: 'कृपा करहु', split: 'कृपां कुरु (Imperative)', meaning: 'please bestow grace' },
        { surface: 'गुरु देव की नाईं', split: 'गुरुदेवः इव', meaning: 'just like a divine spiritual teacher' }
      ],
      note: 'गोसाईं is the Awadhi evolution of Sanskrit गोस्वामी (“lord of senses/earth/cows”), also Tulasīdāsa’s own title Gosvāmī.'
    },
    {
      num: 40,
      label: '38',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'जो सत बार पाठ कर कोई ।',
        'छूटहि बंदि महा सुख होई ॥'
      ],
      iast: [
        'jo sata bāra pāṭha kara koī |',
        'chūṭahi baṁdi mahā sukha hoī ||'
      ],
      meaning: 'Whoever recites this hymn a hundred times with devotion is released from all bondage and attains supreme happiness.',
      words: [
        { surface: 'सत बार', split: 'शत + वारम्', meaning: 'a hundred times' },
        { surface: 'पाठ कर', split: 'पाठं करोति', meaning: 'recites / reads sacredly' },
        { surface: 'छूटहि बंदि', split: 'बन्धनात् मुच्यते', meaning: 'is freed from bondage/captivity' },
        { surface: 'महा सुख होई', split: 'महा + सुखं भवति', meaning: 'great bliss arises' }
      ],
      note: 'सत ← शत (hundred) and बंदि ← बन्ध (bondage, both worldly captivity and spiritual saṃsāra).'
    },
    {
      num: 41,
      label: '39',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'जो यह पढ़ै हनुमान चालीसा ।',
        'होय सिद्धि साखी गौरीसा ॥'
      ],
      iast: [
        'jo yaha paṛhai hanumāna cālīsā |',
        'hoya siddhi sākhī gaurīsā ||'
      ],
      meaning: 'Whoever reads and contemplates this Hanumān Cālīsā attains spiritual fulfilment—Lord Śiva (Gaurīśa) Himself stands as witness.',
      words: [
        { surface: 'जो यह पढ़ै', split: 'यः इदं पठति', meaning: 'whoever recites this' },
        { surface: 'चालीसा', split: 'चत्वारिंशत् (40)', meaning: 'hymn of forty verses (Caupāīs)' },
        { surface: 'होय सिद्धि', split: 'सिद्धिः भवति', meaning: 'spiritual perfection/fulfilment occurs' },
        { surface: 'साखी गौरीसा', split: 'साक्षी + गौरी + ईशः', meaning: 'Lord Śiva (Consort of Gaurī) is the witness' }
      ],
      note: 'साखी ← साक्षिन् (“eyewitness”). चालीसा derives from Sanskrit चत्वारिंशत् (“forty”), naming the forty central Caupāīs. Note the nukta flap ढ़ in पढ़ै.'
    },
    {
      num: 42,
      label: '40',
      section: 'bhakti-phalashruti',
      speaker: '',
      lines: [
        'तुलसीदास सदा हरि चेरा ।',
        'कीजै नाथ हृदय महँ डेरा ॥'
      ],
      iast: [
        'tulasīdāsa sadā hari cerā |',
        'kījai nātha hṛdaya mahaṁ ḍerā ||'
      ],
      meaning: 'Tulasīdāsa is forever the humble servant of Lord Hari; O Lord, please make Your permanent dwelling within my heart.',
      words: [
        { surface: 'तुलसीदास', split: 'तुलसी + दासः', meaning: 'the poet-saint Tulasīdāsa (authorial mudrā)' },
        { surface: 'सदा हरि चेरा', split: 'सदा हरेः सेवकः', meaning: 'always a servant of Lord Hari' },
        { surface: 'कीजै नाथ', split: 'कुरु नाथ', meaning: 'please do, O Lord' },
        { surface: 'हृदय महँ डेरा', split: 'हृदये + निवासम्', meaning: 'make Your abode inside the heart' }
      ],
      note: 'Traditional bhaṇitā (poetic signature verse) closing the 40 Caupāīs with complete humility and intimacy.'
    },
    {
      num: 43,
      label: 'D3',
      section: 'closing-doha',
      speaker: 'Dohā · दोहा',
      lines: [
        'पवनतनय संकट हरन, मंगल मूरति रूप ।',
        'राम लखन सीता सहित, हृदय बसहु सुर भूप ॥'
      ],
      iast: [
        'pavanatanaya saṁkaṭa harana, maṁgala mūrati rūpa |',
        'rāma lakhana sītā sahita, hṛdaya basahu sura bhūpa ||'
      ],
      meaning: 'O son of the Wind-god, dispeller of all distress, very embodiment of auspiciousness! Together with Śrī Rāma, Lakṣmaṇa, and Sītā, please dwell forever in my heart, O Sovereign among the gods.',
      words: [
        { surface: 'पवनतनय', split: 'पवन + तनयः', meaning: 'son of the Wind-god (Vāyu)' },
        { surface: 'संकट हरन', split: 'सङ्कट + हरणः', meaning: 'remover of adversities and peril' },
        { surface: 'मंगल मूरति रूप', split: 'मङ्गल + मूर्ति + रूपः', meaning: 'form embodying auspicious grace' },
        { surface: 'राम लखन सीता सहित', split: 'राम-लक्ष्मण-सीता-सहितः', meaning: 'accompanied by Rāma, Lakṣmaṇa, and Sītā' },
        { surface: 'हृदय बसहु सुर भूप', split: 'हृदये वस सुरभूप', meaning: 'dwell in the heart, O king of gods' }
      ],
      note: 'तनय (son) is pure Sanskrit, mirroring सुत and पुत्र. मूरति ← मूर्ति (embodied form), and बसहु ← वस (Imperative of √वस्, “dwell”).'
    }
  ]
};
