// Complete Śrī Narasiṃha Kavacam (श्रीनृसिंहकवचम्) — Brahmāṇḍa Purāṇa (Prahlādokta · 31 Verses)
// Aligned with Vaidika Vignanam recension:
// - I. Prahlāda’s Invocation & Dhyānam (1–7)
// - II. Head-to-Foot Body Armor / Aṅga-Rakṣā (8–16)
// - III. Eight-Direction Shield / Dig-Bandhana (17–19)
// - IV. Phalaśruti — Sacred Fruits & Practice (20–30)
// - V. Concluding Sragdharā Stuti (31)

export const NARASIMHA_KAVACHAM = {
  id: 'narasimha-kavacham',
  isMultiVerse: true,
  title: 'Śrī Narasiṃha Kavacam — The Divine Armor of Narasiṃha',
  sanskritTitle: 'श्रीनृसिंहकवचम्',
  source: 'Brahmāṇḍa Purāṇa (Prahlādokta · 31 Verses)',
  difficulty: 'Complete Stotra (31 Verses)',
  moduleRequired: 1,
  meter: 'Anuṣṭubh (Verses 1–30) · Sragdharā (Verse 31)',
  xpReward: 130,
  localMaster: {
    id: 'narasimha-braja-local',
    src: 'audio/masters/narasimha-kavacham.m4a',
    artist: 'Braja Beats · Studio Chant',
    shortLabel: 'Studio Chant',
    subLabel: 'Ad-Free Local Audio',
    durationSec: 391,
    // Exact 10ms vocal-formant breath-valley cut points across all 31 verses (verified 100% by ear)
    verseEnds: {
      1: 25.95, 2: 36.78, 3: 47.18, 4: 57.93, 5: 68.62, 6: 79.11,
      7: 89.74, 8: 101.51, 9: 112.33, 10: 123.20, 11: 134.20, 12: 144.49,
      13: 155.49, 14: 167.16, 15: 178.81, 16: 189.17, 17: 201.26, 18: 212.71,
      19: 224.78, 20: 235.40, 21: 247.09, 22: 258.35, 23: 269.01, 24: 280.22,
      25: 291.66, 26: 302.96, 27: 314.42, 28: 325.64, 29: 337.77, 30: 348.87,
      31: 374.41
    },
    verseMidpoints: {
      1: 21.23, 2: 31.18, 3: 41.73, 4: 52.94, 5: 63.84, 6: 74.52,
      7: 85.02, 8: 95.65, 9: 107.21, 10: 117.90, 11: 129.41, 12: 139.68,
      13: 150.28, 14: 161.93, 15: 172.57, 16: 184.81, 17: 195.67, 18: 207.56,
      19: 219.37, 20: 229.75, 21: 242.13, 22: 253.16, 23: 263.82, 24: 275.15,
      25: 287.01, 26: 298.11, 27: 309.25, 28: 320.47, 29: 332.19, 30: 343.33
    },
    anchors: [
      [1, 15.88], [2, 26.32], [3, 37.12], [4, 47.57], [5, 58.55],
      [6, 69.31], [7, 79.67], [8, 90.27], [9, 101.91], [10, 112.94],
      [11, 123.85], [12, 134.62], [13, 145.13], [14, 156.14], [15, 167.86],
      [16, 179.32], [17, 190.24], [18, 201.88], [19, 213.43], [20, 225.33],
      [21, 236.12], [22, 247.84], [23, 259.00], [24, 269.90], [25, 280.99],
      [26, 292.37], [27, 303.87], [28, 315.05], [29, 326.29], [30, 338.56],
      [31, 349.79], [32, 374.41]
    ]
  },
  youtubeMaster: {
    videoId: 'O_fZolOUjDA',
    url: 'https://www.youtube.com/watch?v=O_fZolOUjDA',
    artist: 'Braja Beats',
    shortLabel: 'Braja Beats',
    channel: 'Braja Beats',
    durationSec: 391,
    skipVerses: [],
    verseEnds: {
      31: 374.5
    },
    anchors: [
      [1, 16.0],
      [2, 27.0],
      [3, 38.0],
      [4, 48.5],
      [5, 59.0],
      [6, 70.0],
      [7, 80.0],
      [8, 91.0],
      [9, 102.0],
      [10, 113.0],
      [11, 124.0],
      [12, 135.0],
      [13, 146.0],
      [14, 157.0],
      [15, 168.0],
      [16, 180.0],
      [17, 191.0],
      [18, 202.0],
      [19, 214.0],
      [20, 226.0],
      [21, 237.0],
      [22, 248.0],
      [23, 260.0],
      [24, 270.0],
      [25, 281.0],
      [26, 293.0],
      [27, 304.0],
      [28, 316.0],
      [29, 327.0],
      [30, 339.0],
      [31, 350.5],
      [32, 374.5]
    ]
  },
  verseLines: [
    'नृसिंहकवचं वक्ष्ये प्रह्लादेनोदितं पुरा ।',
    'सर्वरक्षाकरं पुण्यं सर्वोपद्रवनाशनम् ॥'
  ],
  iastLines: [
    'nṛsiṃha-kavacaṃ vakṣye prahlādenoditaṃ purā |',
    'sarva-rakṣākaraṃ puṇyaṃ sarvopadrava-nāśanam ||'
  ],
  intro: 'Imparted by the child-sage Prahlāda in the Brahmāṇḍa Purāṇa, the Śrī Narasiṃha Kavacam is one of the foremost protective hymns (rakṣā-stotra) in Sanskrit literature. Blending radiant Dhyānam, limb-by-limb invocation (Aṅga-Rakṣā), eight-direction shielding (Dig-Bandhana), Phalaśruti, and a thundering Sragdharā finale, it exemplifies classical Purāṇic compound formation and imperative verbs of protection (पातु / रक्षतु).',
  sections: [
    { id: 'dhyana', title: 'I. Prahlāda’s Invocation & Dhyānam', range: [1, 7] },
    { id: 'anga-raksha', title: 'II. Head-to-Foot Body Armor (Aṅga-Rakṣā)', range: [8, 16] },
    { id: 'dig-bandhana', title: 'III. Eight-Direction Shield (Dig-Bandhana)', range: [17, 19] },
    { id: 'phalashruti', title: 'IV. Phalaśruti — Sacred Fruits & Practice', range: [20, 30] },
    { id: 'stuti', title: 'V. Concluding Sragdharā Stuti', range: [31, 31] }
  ],
  verses: [
    {
      num: 1,
      section: 'dhyana',
      lines: [
        'नृसिंहकवचं वक्ष्ये प्रह्लादेनोदितं पुरा ।',
        'सर्वरक्षाकरं पुण्यं सर्वोपद्रवनाशनम् ॥'
      ],
      iast: [
        'nṛsiṃhakavacaṃ vakṣye prahlādenoditaṃ purā |',
        'sarvarakṣākaraṃ puṇyaṃ sarvopadravanāśanam ||'
      ],
      meaning: 'I shall now expound the sacred Armor (Kavacam) of Lord Narasiṃha, proclaimed of old by Prahlāda—which confers universal protection, bestows merit, and destroys all calamities.',
      words: [
        { surface: 'नृसिंहकवचं', split: 'नृसिंह + कवचम्', meaning: 'the protective Armor of Narasiṃha (Acc. Sg.)' },
        { surface: 'वक्ष्ये', split: 'वक्ष्ये (√वच् Future)', meaning: 'I shall declare / expound (1st Sg. Ātmanepada)' },
        { surface: 'प्रह्लादेनोदितं', split: 'प्रह्लादेन + उदितम्', meaning: 'spoken by Prahlāda (Guṇa Sandhi अ+उ=ओ)' },
        { surface: 'सर्वरक्षाकरं', split: 'सर्व + रक्षा + करम्', meaning: 'effecting complete protection' },
        { surface: 'सर्वोपद्रवनाशनम्', split: 'सर्व + उपद्रव + नाशनम्', meaning: 'destroyer of every affliction & obstacle' }
      ],
      note: 'Notice Guṇa Sandhi in प्रह्लादेन + उदितम् → प्रह्लादेनोदितम् (a + u → o) and सर्व + उपद्रव → सर्वोपद्रव.'
    },
    {
      num: 2,
      section: 'dhyana',
      lines: [
        'सर्वसम्पत्करं चैव स्वर्गमोक्षप्रदायकम् ।',
        'ध्यात्वा नृसिंहं देवेशं हेमसिंहासनस्थितम् ॥'
      ],
      iast: [
        'sarvasampatkaraṃ caiva svargamokṣapradāyakam |',
        'dhyātvā nṛsiṃhaṃ deveśaṃ hemasiṃhāsanasthitam ||'
      ],
      meaning: 'It bestows all prosperity and grants both heaven and final liberation (mokṣa)—having meditated thus upon Lord Narasiṃha, sovereign of the gods, seated upon a golden lion-throne:',
      words: [
        { surface: 'सर्वसम्पत्करं', split: 'सर्व + सम्पत् + करम्', meaning: 'bestowing all spiritual & worldly wealth' },
        { surface: 'चैव', split: 'च + एव', meaning: 'and indeed (Vṛddhi Sandhi अ+ए=ऐ)' },
        { surface: 'स्वर्गमोक्षप्रदायकम्', split: 'स्वर्ग + मोक्ष + प्रदायकम्', meaning: 'granter of heaven and liberation' },
        { surface: 'ध्यात्वा', split: 'ध्यात्वा (√ध्यै)', meaning: 'having meditated upon (Absolutive -त्वा)' },
        { surface: 'देवेशं', split: 'देव + ईशम्', meaning: 'the Lord of the gods (Guṇa अ+ई=ए)' },
        { surface: 'हेमसिंहासनस्थितम्', split: 'हेम + सिंहासन + स्थितम्', meaning: 'seated upon a golden lion-throne' }
      ],
      note: 'ध्यात्वा ("having meditated") links the Dhyānam verses (2–6) directly into verse 7’s instruction to recite the Kavacam.'
    },
    {
      num: 3,
      section: 'dhyana',
      lines: [
        'विवृतास्यं त्रिनयनं शरदिन्दुसमप्रभम् ।',
        'लक्ष्म्यालिङ्गितवामाङ्गं विभूतिभिरुपाश्रितम् ॥'
      ],
      iast: [
        'vivṛtāsyaṃ trinayanaṃ śaradindusamaprabham |',
        'lakṣmyāliṅgitavāmāṅgaṃ vibhūtibhirupāśritam ||'
      ],
      meaning: 'Wide-mouthed with majesty, three-eyed, effulgent as the full autumn moon, with His left side lovingly embraced by Goddess Lakṣmī, and attended upon by all divine glories and powers;',
      words: [
        { surface: 'विवृतास्यं', split: 'विवृत + आस्यम्', meaning: 'open-mouthed in cosmic awe (Savarna Dīrgha)' },
        { surface: 'त्रिनयनं', split: 'त्रि + नयनम्', meaning: 'the three-eyed Lord (Sun, Moon & Fire)' },
        { surface: 'शरदिन्दुसमप्रभम्', split: 'शरत् + इन्दु + समप्रभम्', meaning: 'radiant like the clear autumn moon' },
        { surface: 'लक्ष्म्यालिङ्गितवामाङ्गं', split: 'लक्ष्म्या + आलिङ्गित + वाम + अङ्गम्', meaning: 'whose left side is embraced by Lakṣmī' },
        { surface: 'विभूतिभिरुपाश्रितम्', split: 'विभूतिभिः + उपाश्रितम्', meaning: 'waited upon by all divine splendors (ः→र्)' }
      ],
      note: 'Every descriptive epithet here is in the 2nd Case (Accusative -अम्), modifying नृसिंहम् ("Lord Narasiṃha") from verse 2.'
    },
    {
      num: 4,
      section: 'dhyana',
      lines: [
        'चतुर्भुजं कोमलाङ्गं स्वर्णकुण्डलशोभितम् ।',
        'सरोजशोभितोरस्कं रत्नकेयूरमुद्रितम् ॥'
      ],
      iast: [
        'caturbhujaṃ komalāṅgaṃ svarṇakuṇḍalaśobhitam |',
        'sarojaśobhitoraskaṃ ratnakeyūramudritam ||'
      ],
      meaning: 'Four-armed and tender-limbed toward devotees, adorned with gleaming golden earrings, His broad chest graced by a lotus-garland (and Śrīvatsa), and His upper arms sealed with jeweled armlets;',
      words: [
        { surface: 'चतुर्भुजं', split: 'चतुर् + भुजम्', meaning: 'four-armed (Bahuvrīhi compound)' },
        { surface: 'कोमलाङ्गं', split: 'कोमल + अङ्गम्', meaning: 'of gentle, graceful limbs (Dīrgha अ+अ=आ)' },
        { surface: 'स्वर्णकुण्डलशोभितम्', split: 'स्वर्ण + कुण्डल + शोभितम्', meaning: 'resplendent with golden earrings' },
        { surface: 'सरोजशोभितोरस्कं', split: 'सरोज + शोभित + उरस्कम्', meaning: 'whose chest shines with lotuses (अ+उ=ओ)' },
        { surface: 'रत्नकेयूरमुद्रितम्', split: 'रत्न + केयूर + मुद्रितम्', meaning: 'adorned with gem-set armlets' }
      ],
      note: 'A traditional recension reads रत्नकेयूरशोभितम् ("shining with jeweled armlets") in the final compound.'
    },
    {
      num: 5,
      section: 'dhyana',
      lines: [
        'तप्तकाञ्चनसङ्काशं पीतनिर्मलवासनम् ।',
        'इन्द्रादिसुरमौलिस्थस्फुरन्माणिक्यदीप्तिभिः ॥'
      ],
      iast: [
        'taptakāñcanasaṅkāśaṃ pītanirmalavāsanam |',
        'indrādisuramaulisthasphuranmāṇikyadīptibhiḥ ||'
      ],
      meaning: 'Resembling molten burnished gold and draped in spotless yellow silk robes—illumined by the flashing ruby-radiance gleaming from the crowns of Indra and all bowing celestials;',
      words: [
        { surface: 'तप्तकाञ्चनसङ्काशं', split: 'तप्त + काञ्चन + सङ्काशम्', meaning: 'gleaming like molten gold' },
        { surface: 'पीतनिर्मलवासनम्', split: 'पीत + निर्मल + वासनम्', meaning: 'clad in pure yellow garments' },
        { surface: 'इन्द्रादिसुरमौलिस्थ', split: 'इन्द्र + आदि + सुर + मौलिस्थ', meaning: 'resting upon the crowns of Indra & the gods' },
        { surface: 'स्फुरन्माणिक्यदीप्तिभिः', split: 'स्फुरत् + माणिक्य + दीप्तिभिः', meaning: 'by the flashing luster of rubies (3rd Case Pl.)' }
      ],
      note: 'The second half of verse 5 is a long Bahuvrīhi/Instrumental phrase whose governing participle ("shining foot-pair") completes in verse 6.'
    },
    {
      num: 6,
      section: 'dhyana',
      lines: [
        'विराजितपदद्वन्द्वं शङ्खचक्रादिहेतिभिः ।',
        'गरुत्मता सविनयं स्तूयमानं मुदान्वितम् ॥'
      ],
      iast: [
        'virājitapadadvandvaṃ śaṅkhacakrādihetibhiḥ |',
        'garutmatā savinayaṃ stūyamānaṃ mudānvitam ||'
      ],
      meaning: 'Whose twin lotus-feet shine with that radiance, holding conch, discus, and divine weapons, humbly praised with reverence by Garuḍa, and ever filled with joyful grace—',
      words: [
        { surface: 'विराजितपदद्वन्द्वं', split: 'विराजित + पद + द्वन्द्वम्', meaning: 'whose pair of feet shines brightly' },
        { surface: 'शङ्खचक्रादिहेतिभिः', split: 'शङ्ख + चक्र + आदि + हेतिभिः', meaning: 'with conch, discus, and weapons (3rd Pl.)' },
        { surface: 'गरुत्मता', split: 'गरुत्मत्', meaning: 'by Garuḍa (Instrumental Sg. of गरुत्मत्)' },
        { surface: 'सविनयं', split: 'स + विनयम्', meaning: 'with deep humility and reverence' },
        { surface: 'स्तूयमानं मुदान्वितम्', split: 'स्तूयमानम् + मुदा + अन्वितम्', meaning: 'being praised; filled with bliss' }
      ],
      note: 'स्तूयमानम् is a Present Passive Participle ("being praised"), paired neatly with Instrumental गरुत्मता ("by Garuḍa").'
    },
    {
      num: 7,
      section: 'dhyana',
      lines: [
        'स्वहृत्कमलसंवासं कृत्वा तु कवचं पठेत् ।',
        'नृसिंहो मे शिरः पातु लोकरक्षात्मसम्भवः ॥'
      ],
      iast: [
        'svahṛtkamalasaṃvāsaṃ kṛtvā tu kavacaṃ paṭhet |',
        'nṛsiṃho me śiraḥ pātu lokarakṣātmasambhavaḥ ||'
      ],
      meaning: 'Enshrining Him within the lotus of one’s own heart, one should recite this Kavacam: May Lord Narasiṃha, self-manifested for the protection of all worlds, guard my head!',
      words: [
        { surface: 'स्वहृत्कमलसंवासं', split: 'स्व + हृत् + कमल + संवासम्', meaning: 'dwelling in the lotus of one’s own heart' },
        { surface: 'कृत्वा', split: 'कृत्वा (√कृ)', meaning: 'having established / made (Absolutive)' },
        { surface: 'पठेत्', split: 'पठेत् (√पठ्)', meaning: 'one should recite (Potential Mood / Vidhiliṅ)' },
        { surface: 'मे शिरः पातु', split: 'मे + शिरः + पातु', meaning: 'may He protect my head (Imperative 3rd Sg.)' },
        { surface: 'लोकरक्षात्मसम्भवः', split: 'लोक + रक्षा + आत्मसम्भवः', meaning: 'self-born for protecting the worlds' }
      ],
      note: 'From here onward, पातु ("may He protect!") governs every stanza—the classic Loṭ Lakāra (Imperative 3rd Sg.) blessing verb of all Kavacam texts.'
    },
    {
      num: 8,
      section: 'anga-raksha',
      lines: [
        'सर्वगोऽपि स्तम्भवासः फालं मे रक्षतु ध्वनिम् ।',
        'नृसिंहो मे दृशौ पातु सोमसूर्याग्निलोचनः ॥'
      ],
      iast: [
        'sarvago’pi stambhavāsaḥ phālaṃ me rakṣatu dhvanim |',
        'nṛsiṃho me dṛśau pātu somasūryāgnilocanaḥ ||'
      ],
      meaning: 'All-pervading yet dwelling even inside the pillar, may He surely guard my forehead (and speech); may Narasiṃha, whose eyes are the Moon, Sun, and Fire, protect my two eyes!',
      words: [
        { surface: 'सर्वगोऽपि', split: 'सर्वगः + अपि', meaning: 'though all-pervading (Avagraha ः+अ→ओऽ)' },
        { surface: 'स्तम्भवासः', split: 'स्तम्भ + वासः', meaning: 'He who dwelt within the pillar' },
        { surface: 'फालं मे रक्षतु', split: 'फालम् + मे + रक्षतु', meaning: 'may He protect my forehead' },
        { surface: 'दृशौ पातु', split: 'दृशौ + पातु', meaning: 'may He guard both eyes (Dual दृशौ)' },
        { surface: 'सोमसूर्याग्निलोचनः', split: 'सोम + सूर्य + अग्नि + लोचनः', meaning: 'whose eyes are Moon, Sun, and Fire' }
      ],
      note: 'Notice the Dual noun दृशौ ("two eyes"), and a well-known recension variant ध्रुवम् ("surely/steadfastly") in place of ध्वनिम्.'
    },
    {
      num: 9,
      section: 'anga-raksha',
      lines: [
        'स्मृतिं मे पातु नृहरिर्मुनिवर्यस्तुतिप्रियः ।',
        'नासां मे सिंहनासस्तु मुखं लक्ष्मीमुखप्रियः ॥'
      ],
      iast: [
        'smṛtiṃ me pātu nṛharirmunivaryastutipriyaḥ |',
        'nāsāṃ me siṃhanāsastu mukhaṃ lakṣmīmukhapriyaḥ ||'
      ],
      meaning: 'May Nṛhari, who delights in the hymns of the foremost sages, protect my memory; may the Lion-faced One guard my nose, and He who cherishes Lakṣmī’s countenance protect my face!',
      words: [
        { surface: 'स्मृतिं मे पातु', split: 'स्मृतिम् + मे + पातु', meaning: 'may He guard my memory & recollection' },
        { surface: 'नृहरिर्मुनिवर्यस्तुतिप्रियः', split: 'नृहरिः + मुनिवर्य + स्तुति + प्रियः', meaning: 'Nṛhari, fond of great sages’ praises' },
        { surface: 'नासां', split: 'नासाम्', meaning: 'nose / breath (Acc. Sg. f.)' },
        { surface: 'सिंहनासस्तु', split: 'सिंहनासः + तु', meaning: 'the lion-nosed Lord (Visarga ः→स्)' },
        { surface: 'लक्ष्मीमुखप्रियः', split: 'लक्ष्मी + मुख + प्रियः', meaning: 'who delights in Goddess Lakṣmī’s face' }
      ],
      note: 'Visarga before त् transforms to स्: सिंहनासः + तु → सिंहनासस्तु; before voiced म् it transforms to र्: नृहरिः + मुनि... → नृहरिर्मुनि....'
    },
    {
      num: 10,
      section: 'anga-raksha',
      lines: [
        'सर्वविद्याधिपः पातु नृसिंहो रसनां मम ।',
        'वक्त्रं पात्विन्दुवदनः सदा प्रह्लादवन्दितः ॥'
      ],
      iast: [
        'sarvavidyādhipaḥ pātu nṛsiṃho rasanāṃ mama |',
        'vaktraṃ pātvinduvadanaḥ sadā prahlādavanditaḥ ||'
      ],
      meaning: 'May Narasiṃha, Sovereign Lord of all branches of knowledge, protect my tongue; may the moon-faced Lord, ever adored by Prahlāda, guard my mouth and speech!',
      words: [
        { surface: 'सर्वविद्याधिपः', split: 'सर्व + विद्या + अधिपः', meaning: 'Master of all sacred & secular knowledge' },
        { surface: 'रसनां मम', split: 'रसनाम् + मम', meaning: 'my tongue / faculty of taste & speech' },
        { surface: 'वक्त्रं', split: 'वक्त्रम्', meaning: 'mouth / speech (Acc. Sg. n.)' },
        { surface: 'पात्विन्दुवदनः', split: 'पातु + इन्दु + वदनः', meaning: 'may the moon-faced Lord protect (Yaṇ उ+इ→वि)' },
        { surface: 'सदा प्रह्लादवन्दितः', split: 'सदा + प्रह्लाद + वन्दितः', meaning: 'ever bowed to by Prahlāda' }
      ],
      note: 'Spot the textbook Yaṇ Sandhi: पातु + इन्दुवदनः → पात्विन्दुवदनः (u + i → vi)!'
    },
    {
      num: 11,
      section: 'anga-raksha',
      lines: [
        'नृसिंहः पातु मे कण्ठं स्कन्धौ भूभरणान्तकृत् ।',
        'दिव्यास्त्रशोभितभुजो नृसिंहः पातु मे भुजौ ॥'
      ],
      iast: [
        'nṛsiṃhaḥ pātu me kaṇṭhaṃ skandhau bhūbharaṇāntakṛt |',
        'divyāstraśobhitabhujo nṛsiṃhaḥ pātu me bhujau ||'
      ],
      meaning: 'May Narasiṃha protect my throat, and He who ends the burden of the Earth guard my two shoulders; may Narasiṃha, whose arms blaze with celestial weapons, protect my two arms!',
      words: [
        { surface: 'कण्ठं', split: 'कण्ठम्', meaning: 'the throat / neck (Acc. Sg.)' },
        { surface: 'स्कन्धौ', split: 'स्कन्धौ', meaning: 'both shoulders (Dual Acc.)' },
        { surface: 'भूभरणान्तकृत्', split: 'भू + भरण + अन्त + कृत्', meaning: 'remover of Earth’s heavy burden' },
        { surface: 'दिव्यास्त्रशोभितभुजो', split: 'दिव्य + अस्त्र + शोभित + भुजः', meaning: 'whose arms shine with divine weapons' },
        { surface: 'भुजौ', split: 'भुजौ', meaning: 'both arms (Dual Acc.)' }
      ],
      note: 'Notice how paired body parts consistently use the Sanskrit Dual (-औ): दृशौ (eyes), स्कन्धौ (shoulders), भुजौ (arms), करौ (hands), ऊरू (thighs), जानुनी (knees), जङ्घे (calves), पादौ (feet).'
    },
    {
      num: 12,
      section: 'anga-raksha',
      lines: [
        'करौ मे देववरदो नृसिंहः पातु सर्वतः ।',
        'हृदयं योगिसाध्यश्च निवासं पातु मे हरिः ॥'
      ],
      iast: [
        'karau me devavarado nṛsiṃhaḥ pātu sarvataḥ |',
        'hṛdayaṃ yogisādhyaśca nivāsaṃ pātu me hariḥ ||'
      ],
      meaning: 'May Narasiṃha, bestower of boons even upon the gods, guard my two hands on every side; may Hari, attainable by perfected yogīs, protect my heart and my dwelling!',
      words: [
        { surface: 'करौ मे', split: 'करौ + मे', meaning: 'my two hands (Dual)' },
        { surface: 'देववरदो', split: 'देव + वरदः', meaning: 'giver of boons to the devas' },
        { surface: 'हृदयं', split: 'हृदयम्', meaning: 'the heart (Acc. Sg.)' },
        { surface: 'योगिसाध्यश्च', split: 'योगि + साध्यः + च', meaning: 'attainable by yogīs (ः+च→श्च)' },
        { surface: 'निवासं पातु मे हरिः', split: 'निवासम् + पातु + मे + हरिः', meaning: 'may Hari protect my home & abode' }
      ],
      note: 'Another Visarga rule: योगिसाध्यः + च → योगिसाध्यश्च (ḥ before c becomes ś).'
    },
    {
      num: 13,
      section: 'anga-raksha',
      lines: [
        'मध्यं पातु हिरण्याक्षवक्षःकुक्षिविदारणः ।',
        'नाभिं मे पातु नृहरिः स्वनाभि ब्रह्मसंस्तुतः ॥'
      ],
      iast: [
        'madhyaṃ pātu hiraṇyākṣavakṣaḥkukṣividāraṇaḥ |',
        'nābhiṃ me pātu nṛhariḥ svanābhi brahmasaṃstutaḥ ||'
      ],
      meaning: 'May He who tore open the chest and flank of Hiraṇyākṣa (and Hiraṇyakaśipu) protect my torso; may Nṛhari, praised by Brahmā born from His own cosmic navel, guard my navel!',
      words: [
        { surface: 'मध्यं पातु', split: 'मध्यम् + पातु', meaning: 'may He protect my torso / waist' },
        { surface: 'हिरण्याक्षवक्षःकुक्षिविदारणः', split: 'हिरण्याक्ष + वक्षः + कुक्षि + विदारणः', meaning: 'tearer of the demon’s chest and belly' },
        { surface: 'नाभिं मे', split: 'नाभिम् + मे', meaning: 'my navel (Acc. Sg.)' },
        { surface: 'स्वनाभि ब्रह्मसंस्तुतः', split: 'स्व + नाभि + ब्रह्म + संस्तुतः', meaning: 'praised by Brahmā seated in His navel-lotus' }
      ],
      note: 'References both the Varāha victory over Hiraṇyākṣa and the Narasiṃha manifestation, uniting Viṣṇu’s cosmic incarnations.'
    },
    {
      num: 14,
      section: 'anga-raksha',
      lines: [
        'ब्रह्माण्डकोटयः कट्यां यस्यासौ पातु मे कटिम् ।',
        'गुह्यं मे पातु गुह्यानां मन्त्राणां गुह्यरूपधृक् ॥'
      ],
      iast: [
        'brahmāṇḍakoṭayaḥ kaṭyāṃ yasyāsau pātu me kaṭim |',
        'guhyaṃ me pātu guhyānāṃ mantrāṇāṃ guhyarūpadhṛk ||'
      ],
      meaning: 'May He within whose waist rest tens of millions of universes guard my hips and waist; may the Bearer of the deepest secret form among all esoteric mantras protect my vital organs!',
      words: [
        { surface: 'ब्रह्माण्डकोटयः', split: 'ब्रह्म + अण्ड + कोटयः', meaning: 'crores / millions of cosmic eggs (universes)' },
        { surface: 'कट्यां', split: 'कट्याम्', meaning: 'at the waist / hip (Loc. Sg. f.)' },
        { surface: 'यस्यासौ', split: 'यस्य + असौ', meaning: 'He whose (Dīrgha Sandhi अ+अ=आ)' },
        { surface: 'गुह्यं', split: 'गुह्यम्', meaning: 'pelvic / hidden vital parts' },
        { surface: 'गुह्यानां मन्त्राणां', split: 'गुह्यानाम् + मन्त्राणाम्', meaning: 'of the most secret mantras (6th Case Pl.)' },
        { surface: 'गुह्यरूपधृक्', split: 'गुह्य + रूप + धृक्', meaning: 'wearer of the hidden mystical form' }
      ],
      note: 'कट्यां (Locative singular of कटि f., "in the waist") contrasts neatly with कटिम् (Accusative singular, "my waist").'
    },
    {
      num: 15,
      section: 'anga-raksha',
      lines: [
        'ऊरू मनोभवः पातु जानुनी नररूपधृक् ।',
        'जङ्घे पातु धराभारहर्ता योऽसौ नृकेसरी ॥'
      ],
      iast: [
        'ūrū manobhavaḥ pātu jānunī nararūpadhṛk |',
        'jaṅghe pātu dharābhārahartā yo’sau nṛkesarī ||'
      ],
      meaning: 'May the Mind-born Lord (of beauty & delight) protect my two thighs, and the Bearer of the human-lion form guard my knees; may Nṛkesarī, Remover of the Earth’s burden, protect my shanks!',
      words: [
        { surface: 'ऊरू', split: 'ऊरू', meaning: 'both thighs (Dual of ऊरु m.)' },
        { surface: 'मनोभवः', split: 'मनः + भवः', meaning: 'He who arises in the purified mind' },
        { surface: 'जानुनी', split: 'जानुनी', meaning: 'both knees (Dual of जानु n.)' },
        { surface: 'जङ्घे', split: 'जङ्घे', meaning: 'both calves / shanks (Dual of जङ्घा f.)' },
        { surface: 'धराभारहर्ता', split: 'धरा + भार + हर्ता', meaning: 'lifter of the Earth’s burden' },
        { surface: 'योऽसौ नृकेसरी', split: 'यः + असौ + नृकेसरी', meaning: 'that very Man-Lion (नृ + केसरी)' }
      ],
      note: 'Three grammatical genders of Dual endings in one stanza! Masculine -उ → -ऊ (ऊरू), Neuter -उ → -उनी (जानुनी), Feminine -आ → -ए (जङ्घे).'
    },
    {
      num: 16,
      section: 'anga-raksha',
      lines: [
        'सुरराज्यप्रदः पातु पादौ मे नृहरीश्वरः ।',
        'सहस्रशीर्षा पुरुषः पातु मे सर्वशस्तनुम् ॥'
      ],
      iast: [
        'surarājyapradaḥ pātu pādau me nṛharīśvaraḥ |',
        'sahasraśīrṣā puruṣaḥ pātu me sarvaśastanum ||'
      ],
      meaning: 'May Nṛharīśvara, who restores the celestial kingdom to the gods, guard my two feet; may the Thousand-headed Supreme Puruṣa protect my entire body in every way!',
      words: [
        { surface: 'सुरराज्यप्रदः', split: 'सुर + राज्य + प्रदः', meaning: 'restorer of Indra’s celestial kingdom' },
        { surface: 'पादौ मे', split: 'पादौ + मे', meaning: 'my two feet (Dual Acc.)' },
        { surface: 'नृहरीश्वरः', split: 'नृहरि + ईश्वरः', meaning: 'Lord Nṛhari (Savarna Dīrgha इ+ई=ई)' },
        { surface: 'सहस्रशीर्षा पुरुषः', split: 'सहस्र + शीर्षा + पुरुषः', meaning: 'the Thousand-headed Cosmic Person' },
        { surface: 'सर्वशस्तनुम्', split: 'सर्वशः + तनुम्', meaning: 'the body in every limb & part (ः→स्)' }
      ],
      note: 'Echoes the Vedic Puruṣa Sūkta ("सहस्रशीर्षा पुरुषः"), sealing the head-to-foot Aṅga-Rakṣā with full-body protection (तनुम्).'
    },
    {
      num: 17,
      section: 'dig-bandhana',
      lines: [
        'महोग्रः पूर्वतः पातु महावीराग्रजोऽग्नितः ।',
        'महाविष्णुर्दक्षिणे तु महाज्वालस्तु नैरृतौ ॥'
      ],
      iast: [
        'mahograḥ pūrvataḥ pātu mahāvīrāgrajo’gnitaḥ |',
        'mahāviṣṇurdakṣiṇe tu mahājvālastu nairṛtau ||'
      ],
      meaning: 'May the Greatly Fierce Lord (Mahogra) guard me from the East, and the Foremost of Great Heroes from the Southeast (Agni direction); may Mahāviṣṇu protect me on the South, and the Greatly Blazing One (Mahājvāla) on the Southwest!',
      words: [
        { surface: 'महोग्रः पूर्वतः', split: 'महा + उग्रः + पूर्वतः', meaning: 'the Mightily Fierce One in the East' },
        { surface: 'महावीराग्रजोऽग्नितः', split: 'महा + वीर + अग्रजः + अग्नितः', meaning: 'foremost hero from the Southeast (Agni)' },
        { surface: 'महाविष्णुर्दक्षिणे', split: 'महाविष्णुः + दक्षिणे', meaning: 'Mahāviṣṇu in the South' },
        { surface: 'महाज्वालस्तु नैरृतौ', split: 'महाज्वालः + तु + नैरृतौ', meaning: 'the Great Flame in the Southwest (Nirṛti)' }
      ],
      note: 'Verses 17–19 form a clockwise Dig-Bandhana (directional armor) around all eight compass points: East → SE → South → SW → West → NW → North → NE.'
    },
    {
      num: 18,
      section: 'dig-bandhana',
      lines: [
        'पश्चिमे पातु सर्वेशो दिशि मे सर्वतोमुखः ।',
        'नृसिंहः पातु वायव्यां सौम्यां भूषणविग्रहः ॥'
      ],
      iast: [
        'paścime pātu sarveśo diśi me sarvatomukhaḥ |',
        'nṛsiṃhaḥ pātu vāyavyāṃ saumyāṃ bhūṣaṇavigrahaḥ ||'
      ],
      meaning: 'May the Lord of All, whose faces turn in every direction, protect me in the West; may Narasiṃha guard the Northwest (Vāyu quarter), and He of resplendent auspicious form guard the North!',
      words: [
        { surface: 'पश्चिमे पातु सर्वेशो', split: 'पश्चिमे + पातु + सर्व + ईशः', meaning: 'in the West may the Lord of All protect' },
        { surface: 'दिशि मे सर्वतोमुखः', split: 'दिशि + मे + सर्वतः + मुखः', meaning: 'in my direction, the All-Faced One' },
        { surface: 'वायव्यां', split: 'वायव्याम्', meaning: 'in the Northwest (Vāyu direction)' },
        { surface: 'सौम्यां', split: 'सौम्याम्', meaning: 'in the North (Soma / Kubera quarter)' },
        { surface: 'भूषणविग्रहः', split: 'भूषण + विग्रहः', meaning: 'whose divine form is adorned with splendor' }
      ],
      note: 'Notice why North is called सौम्याम् in Sanskrit: Soma (Moon/Kubera) is its guardian deity, just as Agni guards SE and Vāyu guards NW.'
    },
    {
      num: 19,
      section: 'dig-bandhana',
      lines: [
        'ईशान्यां पातु भद्रो मे सर्वमङ्गलदायकः ।',
        'संसारभयदः पातु मृत्योर्मृत्युर्नृकेसरी ॥'
      ],
      iast: [
        'īśānyāṃ pātu bhadro me sarvamaṅgaladāyakaḥ |',
        'saṃsārabhayadaḥ pātu mṛtyormṛtyurnṛkesarī ||'
      ],
      meaning: 'May the Auspicious One (Bhadra), giver of all blessings, protect me in the Northeast; and may Nṛkesarī—who strikes fear into worldly bondage itself and is the Death of Death—ever protect me!',
      words: [
        { surface: 'ईशान्यां', split: 'ईशान्याम्', meaning: 'in the Northeast (Īśāna quarter)' },
        { surface: 'भद्रो मे सर्वमङ्गलदायकः', split: 'भद्रः + मे + सर्व + मङ्गल + दायकः', meaning: 'the Gracious One, giver of all auspiciousness' },
        { surface: 'संसारभयदः', split: 'संसार + भय + दः', meaning: 'who dissolves / awes the fear of saṃsāra' },
        { surface: 'मृत्योर्मृत्युर्नृकेसरी', split: 'मृत्योः + मृत्युः + नृकेसरी', meaning: 'Death unto Death itself, the Man-Lion' }
      ],
      note: 'मृत्योर्मृत्युः ("Death of Death") is a famous Upaniṣadic-Purāṇic title of Lord Narasiṃha. Some editions read संसारभयतः ("protect from the fear of saṃsāra").'
    },
    {
      num: 20,
      section: 'phalashruti',
      lines: [
        'इदं नृसिंहकवचं प्रह्लादमुखमण्डितम् ।',
        'भक्तिमान्यः पठेन्नित्यं सर्वपापैः प्रमुच्यते ॥'
      ],
      iast: [
        'idaṃ nṛsiṃhakavacaṃ prahlādamukhamaṇḍitam |',
        'bhaktimānyaḥ paṭhennityaṃ sarvapāpaiḥ pramucyate ||'
      ],
      meaning: 'Whoever, full of devotion, recites daily this Narasiṃha Kavacam that adorned the lips of Prahlāda is completely released from all sins.',
      words: [
        { surface: 'प्रह्लादमुखमण्डितम्', split: 'प्रह्लाद + मुख + मण्डितम्', meaning: 'graced/spoken by the mouth of Prahlāda' },
        { surface: 'भक्तिमान्यः', split: 'भक्तिमान् + यः', meaning: 'whoever, endowed with devotion' },
        { surface: 'पठेन्नित्यं', split: 'पठेत् + नित्यम्', meaning: 'should recite daily (त्+न्→न्न्)' },
        { surface: 'सर्वपापैः प्रमुच्यते', split: 'सर्व + पापैः + प्रमुच्यते', meaning: 'is liberated from all sins (Passive)' }
      ],
      note: 'Here begins the 11-verse Phalaśruti (Verses 20–30), shifting from पातु prayers to यः पठेत् ("whoever recites...") promises.'
    },
    {
      num: 21,
      section: 'phalashruti',
      lines: [
        'पुत्रवान् धनवान् लोके दीर्घायुरुपजायते ।',
        'यं यं कामयते कामं तं तं प्राप्नोत्यसंशयम् ॥'
      ],
      iast: [
        'putravān dhanavān loke dīrghāyurupajāyate |',
        'yaṃ yaṃ kāmayate kāmaṃ taṃ taṃ prāpnotyasaṃśayam ||'
      ],
      meaning: 'One becomes blessed with noble progeny, prosperity, and long life in this world; whatever worthy wish one cherishes, that very desire one attains beyond all doubt.',
      words: [
        { surface: 'पुत्रवान् धनवान्', split: 'पुत्र + वान् · धन + वान्', meaning: 'blessed with children & wealth (-वत् suffix)' },
        { surface: 'दीर्घायुरुपजायते', split: 'दीर्घ + आयुः + उपजायते', meaning: 'becomes long-lived (Visarga ः→र्)' },
        { surface: 'यं यं ... तं तं', split: 'यम् यम् ... तम् तम्', meaning: 'whatever ... that very (Correlative pair)' },
        { surface: 'प्राप्नोत्यसंशयम्', split: 'प्राप्नोति + असंशयम्', meaning: 'attains without a shadow of doubt (इ+अ→य)' }
      ],
      note: 'Classic Sanskrit correlative repetition: यं यम् ("whichever") paired with तं तम् ("that very one"), emphasizing certainty.'
    },
    {
      num: 22,
      section: 'phalashruti',
      lines: [
        'सर्वत्र जयमाप्नोति सर्वत्र विजयी भवेत् ।',
        'भूम्यन्तरिक्षदिव्यानां ग्रहाणां विनिवारणम् ॥'
      ],
      iast: [
        'sarvatra jayamāpnoti sarvatra vijayī bhavet |',
        'bhūmyantarikṣadivyānāṃ grahāṇāṃ vinivāraṇam ||'
      ],
      meaning: 'Everywhere one attains victory and becomes triumphant in all righteous endeavors; this Kavacam wards off all afflictions from earthly, atmospheric, and celestial planetary influences.',
      words: [
        { surface: 'सर्वत्र जयमाप्नोति', split: 'सर्वत्र + जयम् + आप्नोति', meaning: 'everywhere obtains victory' },
        { surface: 'विजयी भवेत्', split: 'विजयी + भवेत्', meaning: 'may one become victorious' },
        { surface: 'भूम्यन्तरिक्षदिव्यानां', split: 'भूमि + अन्तरिक्ष + दिव्यानाम्', meaning: 'of terrestrial, aerial, & celestial spheres' },
        { surface: 'ग्रहाणां विनिवारणम्', split: 'ग्रहाणाम् + विनिवारणम्', meaning: 'complete warding off of adverse grahas' }
      ],
      note: 'भू-अन्तरिक्ष-दिव्य reflects the three Vedic realms (Bhūḥ, Bhuvaḥ, Svaḥ) governed by the Lord.'
    },
    {
      num: 23,
      section: 'phalashruti',
      lines: [
        'वृश्चिकोरगसम्भूतविषापहरणं परम् ।',
        'ब्रह्मराक्षसयक्षाणां दूरोत्सारणकारणम् ॥'
      ],
      iast: [
        'vṛścikōragasambhūtaviṣāpaharaṇaṃ param |',
        'brahmarākṣasayakṣāṇāṃ dūrotsāraṇakāraṇam ||'
      ],
      meaning: 'It is a supreme neutralizer of venom arising from scorpions and serpents, and the sure cause that drives away all malevolent spirits, Brahmā-rākṣasas, and disturbing beings from afar.',
      words: [
        { surface: 'वृश्चिकोरगसम्भूत', split: 'वृश्चिक + उरग + सम्भूत', meaning: 'born of scorpions and serpents (अ+उ=ओ)' },
        { surface: 'विषापहरणं परम्', split: 'विष + अपहरणम् + परम्', meaning: 'supreme remover of poison / venom' },
        { surface: 'ब्रह्मराक्षसयक्षाणां', split: 'ब्रह्मराक्षस + यक्षाणाम्', meaning: 'of fierce spirits & ghostly forces (6th Pl.)' },
        { surface: 'दूरोत्सारणकारणम्', split: 'दूर + उत्सारण + कारणम्', meaning: 'the cause of driving far away (अ+उ=ओ)' }
      ],
      note: 'Notice two Guṇa Sandhis inside single compounds: वृश्चिक + उरग → वृश्चिकोरग and दूर + उत्सारण → दूरोत्सारण!'
    },
    {
      num: 24,
      section: 'phalashruti',
      lines: [
        'भूर्जे वा तालपत्रे वा कवचं लिखितं शुभम् ।',
        'करमूले धृतं येन सिध्येयुः कर्मसिद्धयः ॥'
      ],
      iast: [
        'bhūrje vā tālapatre vā kavacaṃ likhitaṃ śubham |',
        'karamūle dhṛtaṃ yena sidhyeyuḥ karmasiddhayaḥ ||'
      ],
      meaning: 'Whether inscribed auspiciously upon Himalayan birch-bark or a palm leaf, and worn with faith at the wrist/arm-base—by it all noble undertakings reach fulfillment.',
      words: [
        { surface: 'भूर्जे वा तालपत्रे वा', split: 'भूर्जे + वा + तालपत्रे + वा', meaning: 'either on birch-bark (भूर्ज) or palm-leaf (तालपत्र)' },
        { surface: 'लिखितं शुभम्', split: 'लिखितम् + शुभम्', meaning: 'auspiciously written' },
        { surface: 'करमूले धृतं', split: 'कर + मूले + धृतम्', meaning: 'held / worn at the wrist' },
        { surface: 'सिध्येयुः कर्मसिद्धयः', split: 'सिध्येयुः + कर्म + सिद्धयः', meaning: 'may all actions & accomplishments succeed (Optative 3rd Pl.)' }
      ],
      note: 'A glimpse into India’s ancient manuscript materials: भूर्जपत्र (birch bark in the north) and तालपत्र (palm leaf in the south).'
    },
    {
      num: 25,
      section: 'phalashruti',
      lines: [
        'देवासुरमनुष्येषु स्वं स्वमेव जयं लभेत् ।',
        'एकसन्ध्यं त्रिसन्ध्यं वा यः पठेन्नियतो नरः ॥'
      ],
      iast: [
        'devāsuramanuṣyeṣu svaṃ svameva jayaṃ labhet |',
        'ekasandhyaṃ trisandhyaṃ vā yaḥ paṭhenniyato naraḥ ||'
      ],
      meaning: 'Among gods, titans, and mortals alike, one attains victory in one’s own rightful sphere—the disciplined seeker who recites this once a day or at all three sacred junctions (dawn, noon, dusk):',
      words: [
        { surface: 'देवासुरमनुष्येषु', split: 'देव + असुर + मनुष्येषु', meaning: 'among gods, asuras, and humans (7th Pl.)' },
        { surface: 'स्वं स्वमेव जयं लभेत्', split: 'स्वम् + स्वम् + एव + जयम् + लभेत्', meaning: 'verily obtains triumph in every sphere' },
        { surface: 'एकसन्ध्यं त्रिसन्ध्यं वा', split: 'एक + सन्ध्यम् + त्रि + सन्ध्यम् + वा', meaning: 'at one twilight junction or all three' },
        { surface: 'यः पठेन्नियतो नरः', split: 'यः + पठेत् + नियतः + नरः', meaning: 'the self-disciplined person who recites' }
      ],
      note: 'Sentence continues into verse 26, where the subject यः पठेत् ("whoever recites") reaches its main verb विन्दति ("obtains").'
    },
    {
      num: 26,
      section: 'phalashruti',
      lines: [
        'सर्वमङ्गलमाङ्गल्यं भुक्तिं मुक्तिं च विन्दति ।',
        'द्वात्रिंशतिसहस्राणि पठेच्छुद्धात्मनां नृणाम् ॥'
      ],
      iast: [
        'sarvamaṅgalamaṅgalyaṃ bhuktiṃ muktiṃ ca vindati |',
        'dvātriṃśatisahasrāṇi paṭhecchuddhātmanāṃ nṛṇām ||'
      ],
      meaning: 'Attains the supreme auspiciousness of all auspicious things—both worldly fulfillment (bhukti) and liberation (mukti). For pure-hearted seekers who complete thirty-two thousand recitations:',
      words: [
        { surface: 'सर्वमङ्गलमाङ्गल्यं', split: 'सर्व + मङ्गल + माङ्गल्यम्', meaning: 'the auspiciousness of all auspicious things' },
        { surface: 'भुक्तिं मुक्तिं च विन्दति', split: 'भुक्तिम् + मुक्तिम् + च + विन्दति', meaning: 'attains both prosperity and liberation' },
        { surface: 'द्वात्रिंशतिसहस्राणि', split: 'द्वा + त्रिंशति + सहस्राणि', meaning: 'thirty-two thousand (2 + 30 × 1000)' },
        { surface: 'पठेच्छुद्धात्मनां', split: 'पठेत् + शुद्ध + आत्मनाम्', meaning: 'recites; of pure-souled devotees (त्+श्→च्छ)' }
      ],
      note: 'Classic Consonant Sandhi (Ścutva): पठेत् + शुद्धात्मनाम् → पठेच्छुद्धात्मनाम् (t + ś → cch).'
    },
    {
      num: 27,
      section: 'phalashruti',
      lines: [
        'कवचस्यास्य मन्त्रस्य मन्त्रसिद्धिः प्रजायते ।',
        'अनेन मन्त्रराजेन कृत्वा भस्माभिमन्त्रणम् ॥'
      ],
      iast: [
        'kavacasyāsya mantrasya mantrasiddhiḥ prajāyate |',
        'anena mantrarājena kṛtvā bhasmābhimantraṇam ||'
      ],
      meaning: 'To them is born full Mantra-Siddhi (spiritual mastery) of this Kavacam-mantra. Having consecrated sacred ash (bhasma) with this King of Mantras—',
      words: [
        { surface: 'कवचस्यास्य', split: 'कवचस्य + अस्य', meaning: 'of this Kavacam (6th Case Genitive)' },
        { surface: 'मन्त्रसिद्धिः प्रजायते', split: 'मन्त्र + सिद्धिः + प्रजायते', meaning: 'perfection/realization of the mantra arises' },
        { surface: 'अनेन मन्त्रराजेन', split: 'अनेन + मन्त्र + राजेन', meaning: 'by this King of Mantras (Instrumental)' },
        { surface: 'भस्माभिमन्त्रणम्', split: 'भस्म + अभिमन्त्रणम्', meaning: 'consecration of sacred ash (अ+अ=आ)' }
      ],
      note: 'Verses 27–29 outline traditional ritual application (prayoga): consecrating sacred ash (भस्म) and water (वारि) with devotion and meditation.'
    },
    {
      num: 28,
      section: 'phalashruti',
      lines: [
        'तिलकं विन्यसेद्यस्तु तस्य ग्रहभयं हरेत् ।',
        'त्रिवारं जपमानस्तु दत्तं वार्यभिमन्त्र्य च ॥'
      ],
      iast: [
        'tilakaṃ vinyasedyastu tasya grahabhayaṃ haret |',
        'trivāraṃ japamānastu dattaṃ vāryabhimantrya ca ||'
      ],
      meaning: 'Whoever applies that consecrated tilaka upon the forehead has all fear of adverse planetary influences dispelled. And chanting the Kavacam three times while consecrating offered water—',
      words: [
        { surface: 'तिलकं विन्यसेद्यस्तु', split: 'तिलकम् + विन्यसेत् + यः + तु', meaning: 'whoever applies the sacred mark (tilaka)' },
        { surface: 'ग्रहभयं हरेत्', split: 'ग्रह + भयम् + हरेत्', meaning: 'takes away all fear of planetary ills' },
        { surface: 'त्रिवारं जपमानस्तु', split: 'त्रि + वारम् + जपमानः + तु', meaning: 'chanting three times' },
        { surface: 'वार्यभिमन्त्र्य', split: 'वारि + अभिमन्त्र्य', meaning: 'having sanctified the water (Yaṇ इ+अ→य)' }
      ],
      note: 'Spot Yaṇ Sandhi in वारि + अभिमन्त्र्य → वार्यभिमन्त्र्य (i + a → ya), where वारि means "water".'
    },
    {
      num: 29,
      section: 'phalashruti',
      lines: [
        'प्राशयेद्यो नरो मन्त्रं नृसिंहध्यानमाचरेत् ।',
        'तस्य रोगाः प्रणश्यन्ति ये च स्युः कुक्षिसम्भवाः ॥'
      ],
      iast: [
        'prāśayedyo naro mantraṃ nṛsiṃhadhyānamācaret |',
        'tasya rogāḥ praṇaśyanti ye ca syuḥ kukṣisambhavāḥ ||'
      ],
      meaning: 'The person who partakes of that sanctified mantra-water while meditating steadfastly upon Lord Narasiṃha—all of their ailments perish, especially deep-seated internal and abdominal afflictions.',
      words: [
        { surface: 'प्राशयेद्यो नरो', split: 'प्राशयेत् + यः + नरः', meaning: 'the person who sips / partakes' },
        { surface: 'नृसिंहध्यानमाचरेत्', split: 'नृसिंह + ध्यानम् + आचरेत्', meaning: 'practices contemplation on Narasiṃha' },
        { surface: 'तस्य रोगाः प्रणश्यन्ति', split: 'तस्य + रोगाः + प्रणश्यन्ति', meaning: 'his diseases completely vanish (Pl.)' },
        { surface: 'ये च स्युः कुक्षिसम्भवाः', split: 'ये + च + स्युः + कुक्षि + सम्भवाः', meaning: 'and whatever arise in the abdomen / inner body' }
      ],
      note: 'प्रणश्यन्ति ("they perish completely") is Plural to match its Plural subject रोगाः ("diseases").'
    },
    {
      num: 30,
      section: 'phalashruti',
      lines: [
        'किमत्र बहुनोक्तेन नृसिंहसदृशो भवेत् ।',
        'मनसा चिन्तितं यत्तु स तच्चाप्नोत्यसंशयम् ॥'
      ],
      iast: [
        'kimatra bahunoktena nṛsiṃhasadṛśo bhavet |',
        'manasā cintitaṃ yattu sa taccāpnotyasaṃśayam ||'
      ],
      meaning: 'What need is there to say more? Such a devotee becomes radiant and fearless like Lord Narasiṃha Himself; whatever pure aspiration they conceive in their mind, they surely attain without a doubt.',
      words: [
        { surface: 'किमत्र बहुनोक्तेन', split: 'किम् + अत्र + बहुना + उक्तेन', meaning: 'what use speaking much more here? (अ+उ=ओ)' },
        { surface: 'नृसिंहसदृशो भवेत्', split: 'नृसिंह + सदृशः + भवेत्', meaning: 'becomes fearless & resplendent like Narasiṃha' },
        { surface: 'मनसा चिन्तितं', split: 'मनसा + चिन्तितम्', meaning: 'thought / contemplated in the mind (3rd Case)' },
        { surface: 'तच्चाप्नोत्यसंशयम्', split: 'तत् + च + आप्नोति + असंशयम्', meaning: 'attains that verily without doubt' }
      ],
      note: 'किमत्र बहुनोक्तेन ("why speak at length here?") is a beloved Sanskrit idiom closing Phalaśruti passages across the Purāṇas.'
    },
    {
      num: 31,
      section: 'stuti',
      lines: [
        'गर्जन्तं गर्जयन्तं निजभुजपटलं स्फोटयन्तं हठन्तं',
        'रूप्यन्तं तापयन्तं दिवि भुवि दितिजं क्षेपयन्तं क्षिपन्तम् ।',
        'क्रन्दन्तं रोषयन्तं दिशि दिशि सततं संहरन्तं भरन्तं',
        'वीक्षन्तं घूर्णयन्तं शरनिकरशतैर्दिव्यसिंहं नमामि ॥'
      ],
      iast: [
        'garjantaṃ garjayantaṃ nijabhujapaṭalaṃ sphoṭayantaṃ haṭhantaṃ',
        'rūpyantaṃ tāpayantaṃ divi bhuvi ditijaṃ kṣepayantaṃ kṣipantam |',
        'krandantaṃ roṣayantaṃ diśi diśi satataṃ saṃharantaṃ bharantaṃ',
        'vīkṣantaṃ ghūrṇayantaṃ śaranikaraśatairdivyasiṃhaṃ namāmi ||'
      ],
      meaning: 'Roaring terribly and making the cosmos echo with His roar, slapping His mighty array of arms with irresistible force; scorching and scattering the demonic hosts across heaven and earth; thundering, routing evil in every direction while lovingly sustaining the universe, casting His piercing gaze and swirling foes aside with hundreds of radiant arrows—to that Divine Man-Lion I bow in reverence!',
      words: [
        { surface: 'गर्जन्तं गर्जयन्तं', split: 'गर्जन्तम् + गर्जयन्तम्', meaning: 'roaring and causing all to roar (Participles)' },
        { surface: 'निजभुजपटलं स्फोटयन्तं', split: 'निज + भुज + पटलम् + स्फोटयन्तम्', meaning: 'clapping His host of mighty arms' },
        { surface: 'दिवि भुवि दितिजं', split: 'दिवि + भुवि + दितिजम्', meaning: 'demons in heaven and on earth (Loc. Sg.)' },
        { surface: 'संहरन्तं भरन्तं', split: 'संहरन्तम् + भरन्तम्', meaning: 'dissolving evil while sustaining all beings' },
        { surface: 'शरनिकरशतैर्दिव्यसिंहं नमामि', split: 'शर + निकर + शतैः + दिव्यसिंहम् + नमामि', meaning: 'with hundreds of arrows — I bow to the Divine Lion!' }
      ],
      note: 'Composed in sweeping 21-syllable Sragdharā meter! Thirteen present active participles in -अन्तम् ("roaring... scorching... sustaining...") build breathless rhythmic momentum right into नमामि ("I bow!"). Traditional colophon: इति श्रीब्रह्माण्डपुराणे प्रह्लादोक्तं श्रीनृसिंहकवचम् ॥'
    }
  ]
};

NARASIMHA_KAVACHAM.youtubeMaster.lineCounts = NARASIMHA_KAVACHAM.verses.map(v =>
  (NARASIMHA_KAVACHAM.youtubeMaster.skipVerses || []).includes(v.num)
    ? 0
    : Math.max(1, (v.lines || []).length)
);

NARASIMHA_KAVACHAM.localMaster.lineCounts = NARASIMHA_KAVACHAM.verses.map(v => Math.max(1, (v.lines || []).length));
