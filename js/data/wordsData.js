// Curated Sanskrit Lexicon (Śabdakośa) — Words, Meanings, Roots & Real Usage
// Organized across 6 high-frequency everyday, classical, philosophical, and Purāṇic categories.

export const WORD_CATEGORIES = [
  { id: 'all', label: 'All Words', sanskrit: 'सर्वे शब्दाः' },
  { id: 'greetings', label: 'Everyday & Greetings', sanskrit: 'सम्भाषणम्' },
  { id: 'verbs', label: 'Essential Verbs', sanskrit: 'क्रियापदानि' },
  { id: 'nature', label: 'Nature & Cosmos', sanskrit: 'प्रकृतिः' },
  { id: 'people', label: 'People & Gurukula', sanskrit: 'जनाः गुरुकुलं च' },
  { id: 'philosophy', label: 'Philosophy & Yoga', sanskrit: 'दर्शनं योगश्च' },
  { id: 'sacred', label: 'Stotra & Purāṇa Terms', sanskrit: 'स्तोत्र-पुराणम्' }
];

export const WORDS_LEXICON = [
  // ==================== 1. EVERYDAY & GREETINGS ====================
  {
    id: 'namaste',
    category: 'greetings',
    dev: 'नमस्ते',
    iast: 'namaste',
    partOfSpeech: 'Expression (namaḥ + te)',
    root: '√nam (to bow, salute)',
    meaning: 'Salutations to you; I bow to the divine within you.',
    usage: {
      dev: 'नमस्ते आचार्य, अद्य वयं संस्कृतं पठामः ।',
      iast: 'namaste ācārya, adya vayaṃ saṃskṛtaṃ paṭhāmaḥ.',
      translation: 'Salutations, teacher; today we are studying Sanskrit.',
      context: 'The timeless Sanskrit greeting formed by sandhi of namaḥ (bow) + te (to you).'
    },
    related: ['नमस्कारः', 'प्रणामः', 'नमति']
  },
  {
    id: 'shubha-prabhatam',
    category: 'greetings',
    dev: 'शुभप्रभातम्',
    iast: 'śubhaprabhātam',
    partOfSpeech: 'Noun (n.)',
    root: 'śubha (auspicious) + pra-√bhā (dawn)',
    meaning: 'Good morning; an auspicious dawn.',
    usage: {
      dev: 'शुभप्रभातं मित्र, सूर्यः उदेति ।',
      iast: 'śubhaprabhātaṃ mitra, sūryaḥ udeti.',
      translation: 'Good morning, friend—the sun is rising.',
      context: 'Used in spoken Sanskrit every morning; parallels śubharātriḥ (good night).'
    },
    related: ['प्रातः', 'शुभम्', 'उदयः']
  },
  {
    id: 'dhanyavadah',
    category: 'greetings',
    dev: 'धन्यवादः',
    iast: 'dhanyavādaḥ',
    partOfSpeech: 'Noun (m.)',
    root: 'dhanya (blessed/grateful) + √vad (to speak)',
    meaning: 'Thank you; an expression of gratitude.',
    usage: {
      dev: 'तव साहाय्यार्थं बहु धन्यवादः ।',
      iast: 'tava sāhāyyārthaṃ bahu dhanyavādaḥ.',
      translation: 'Many thanks for your help.',
      context: 'Standard polite expression of thanks in modern spoken Sanskrit.'
    },
    related: ['कृतज्ञता', 'अनुग्रहः', 'स्वागतम्']
  },
  {
    id: 'svagatam',
    category: 'greetings',
    dev: 'स्वागतम्',
    iast: 'svāgatam',
    partOfSpeech: 'Noun (n.) / Expression',
    root: 'su (well) + ā-√gam (come)',
    meaning: 'Welcome; literally "well-arrived".',
    usage: {
      dev: 'अस्माकं गुरुकुले भवतः स्वागतम् ।',
      iast: 'asmākaṃ gurukule bhavataḥ svāgatam.',
      translation: 'Welcome to our Gurukula.',
      context: 'A classic yaṇ-sandhi word: su + āgatam merges u + ā into vā.'
    },
    related: ['आगमनम्', 'अतिथिः', 'सुखम्']
  },
  {
    id: 'krpaya',
    category: 'greetings',
    dev: 'कृपया',
    iast: 'kṛpayā',
    partOfSpeech: 'Instrumental Noun (f.)',
    root: 'kṛpā (kindness, grace)',
    meaning: 'Please; kindly; by your kindness.',
    usage: {
      dev: 'कृपया श्लोकं शनैः पठतु ।',
      iast: 'kṛpayā ślokaṃ śanaiḥ paṭhatu.',
      translation: 'Please recite the verse slowly.',
      context: 'Literally "with kindness" (instrumental case of kṛpā), used before polite requests.'
    },
    related: ['कृपा', 'दया', 'करुणा']
  },
  {
    id: 'kshamyatam',
    category: 'greetings',
    dev: 'क्षम्यताम्',
    iast: 'kṣamyatām',
    partOfSpeech: 'Passive Imperative Verb',
    root: '√kṣam (to forgive, endure)',
    meaning: 'Excuse me; please forgive me.',
    usage: {
      dev: 'क्षम्यताम्, अहं विलम्बेन आगतः ।',
      iast: 'kṣamyatām, ahaṃ vilambena āgataḥ.',
      translation: 'Excuse me, I have arrived late.',
      context: 'Polite passive form literally meaning "may it be forgiven".'
    },
    related: ['क्षमा', 'शान्तिः', 'धैर्यम्']
  },
  {
    id: 'kushalam',
    category: 'greetings',
    dev: 'कुशलम्',
    iast: 'kuśalam',
    partOfSpeech: 'Noun (n.) / Adjective',
    root: 'kuśala (well, skillful, safe)',
    meaning: 'Well-being, welfare, auspiciousness; skilled.',
    usage: {
      dev: 'गृहे सर्वेषां कुशलं किम् ?',
      iast: 'gṛhe sarveṣāṃ kuśalaṃ kim?',
      translation: 'Is everyone well at home?',
      context: 'Appears throughout the Rāmāyaṇa and Mahābhārata whenever sages greet travelers.'
    },
    related: ['मङ्गलम्', 'क्षेमम्', 'सुखम्']
  },
  {
    id: 'punar-milamah',
    category: 'greetings',
    dev: 'पुनर्मिलामः',
    iast: 'punarmilāmaḥ',
    partOfSpeech: 'Expression (punaḥ + milāmaḥ)',
    root: 'punaḥ (again) + √mil (to meet)',
    meaning: 'See you again; let us meet again.',
    usage: {
      dev: 'श्वः प्रातः पुनर्मिलामः ।',
      iast: 'śvaḥ prātaḥ punarmilāmaḥ.',
      translation: 'Let us meet again tomorrow morning.',
      context: 'The graceful Sanskrit farewell, demonstrating visarga-to-r sandhi (punaḥ → punar).'
    },
    related: ['पुनः', 'मिलति', 'श्वः']
  },

  // ==================== 2. ESSENTIAL VERBS ====================
  {
    id: 'gacchati',
    category: 'verbs',
    dev: 'गच्छति',
    iast: 'gacchati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√gam (to go)',
    meaning: 'Goes, walks, moves toward.',
    usage: {
      dev: 'बालकः प्रातः पाठशालां गच्छति ।',
      iast: 'bālakaḥ prātaḥ pāṭhaśālāṃ gacchati.',
      translation: 'The boy goes to school in the morning.',
      context: 'One of the highest-frequency Sanskrit verbs; prefix ā- flips it to āgacchati (comes).'
    },
    related: ['आगच्छति', 'गतिः', 'गमनम्']
  },
  {
    id: 'pathati',
    category: 'verbs',
    dev: 'पठति',
    iast: 'paṭhati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√paṭh (to read, recite)',
    meaning: 'Reads, studies, recites aloud.',
    usage: {
      dev: 'सा प्रतिदिनं विष्णुसहस्रनाम पठति ।',
      iast: 'sā pratidinaṃ viṣṇusahasranāma paṭhati.',
      translation: 'She recites the Viṣṇu Sahasranāmam every day.',
      context: 'Used both for silent reading and rhythmic chanting of scripture.'
    },
    related: ['पाठः', 'पठनम्', 'पाठशाला']
  },
  {
    id: 'vadati',
    category: 'verbs',
    dev: 'वदति',
    iast: 'vadati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√vad (to speak, say)',
    meaning: 'Speaks, says, declares.',
    usage: {
      dev: 'सत्यं वद, धर्मं चर ।',
      iast: 'satyaṃ vada, dharmaṃ cara.',
      translation: 'Speak the truth, walk the path of dharma.',
      context: 'Its imperative vada appears in the famous Taittirīya Upaniṣad convocation counsel.'
    },
    related: ['वाक्यम्', 'संवादः', 'वचनम्']
  },
  {
    id: 'shrinoti',
    category: 'verbs',
    dev: 'शृणोति',
    iast: 'śṛṇoti',
    partOfSpeech: 'Verb (5P · Present)',
    root: '√śru (to hear, listen)',
    meaning: 'Listens, hears attentively, learns by hearing.',
    usage: {
      dev: 'शिष्यः गुरोः उपदेशं शृणोति ।',
      iast: 'śiṣyaḥ guroḥ upadeśaṃ śṛṇoti.',
      translation: 'The student listens to the teacher’s instruction.',
      context: 'Root of Śruti ("that which was heard", i.e. the Vedas) and śravaṇam (sacred listening).'
    },
    related: ['श्रुतिः', 'श्रवणम्', 'श्रुत्वा']
  },
  {
    id: 'pashyati',
    category: 'verbs',
    dev: 'पश्यति',
    iast: 'paśyati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√dṛś (to see, perceive)',
    meaning: 'Sees, beholds, perceives with insight.',
    usage: {
      dev: 'सर्वभूतेषु आत्मनं पश्यति ज्ञानी ।',
      iast: 'sarvabhūteṣu ātmanaṃ paśyati jñānī.',
      translation: 'The wise one sees the Self in all beings.',
      context: 'Present stem paśya- pairs with root √dṛś (seen in darśanam and dṛṣṭvā).'
    },
    related: ['दर्शनम्', 'दृष्ट्वा', 'दृष्टिः']
  },
  {
    id: 'karoti',
    category: 'verbs',
    dev: 'करोति',
    iast: 'karoti',
    partOfSpeech: 'Verb (8U · Present)',
    root: '√kṛ (to do, make, perform)',
    meaning: 'Does, makes, performs, creates.',
    usage: {
      dev: 'सः निस्वार्थभावेन सेवां करोति ।',
      iast: 'saḥ nisvārthabhāvena sevāṃ karoti.',
      translation: 'He performs service with a selfless heart.',
      context: 'The most versatile root in Sanskrit—the parent of karma, kartā, kṛti, and saṃskṛtam!'
    },
    related: ['कर्म', 'कर्ता', 'संस्कृतम्']
  },
  {
    id: 'janati',
    category: 'verbs',
    dev: 'जानाति',
    iast: 'jānāti',
    partOfSpeech: 'Verb (9U · Present)',
    root: '√jñā (to know)',
    meaning: 'Knows, understands, recognizes.',
    usage: {
      dev: 'यः आत्मानं जानाति सः मुक्तः भवति ।',
      iast: 'yaḥ ātmānaṃ jānāti saḥ muktaḥ bhavati.',
      translation: 'One who knows the Self becomes free.',
      context: 'Root of jñānam (knowledge), prajñā (wisdom), and ājñā (command).'
    },
    related: ['ज्ञानम्', 'प्रज्ञा', 'जिज्ञासा']
  },
  {
    id: 'bhavati',
    category: 'verbs',
    dev: 'भवति',
    iast: 'bhavati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√bhū (to be, become)',
    meaning: 'Is, becomes, arises, exists.',
    usage: {
      dev: 'अभ्यासेन विद्या दृढा भवति ।',
      iast: 'abhyāsena vidyā dṛḍhā bhavati.',
      translation: 'Through steady practice, knowledge becomes firm.',
      context: 'Parent of bhūta (being), bhāva (state/emotion), and bhuvana (world).'
    },
    related: ['भावः', 'भूतम्', 'अनुभवः']
  },
  {
    id: 'smarati',
    category: 'verbs',
    dev: 'स्मरति',
    iast: 'smarati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√smṛ (to remember)',
    meaning: 'Remembers, recalls, holds in loving mindfulness.',
    usage: {
      dev: 'भक्तः प्रातःकाले भगवन्तं स्मरति ।',
      iast: 'bhaktaḥ prātaḥkāle bhagavantaṃ smarati.',
      translation: 'The devotee remembers the Lord at dawn.',
      context: 'Root of smṛti (memory / remembered tradition) and smaraṇam (remembrance).'
    },
    related: ['स्मृतिः', 'स्मरणम्', 'विस्मरणम्']
  },
  {
    id: 'namati',
    category: 'verbs',
    dev: 'नमति',
    iast: 'namati',
    partOfSpeech: 'Verb (1P · Present)',
    root: '√nam (to bow, bend)',
    meaning: 'Bows, salutes, bends humbly.',
    usage: {
      dev: 'फलिनो वृक्षाः विनम्रतया नमन्ति ।',
      iast: 'phalino vṛkṣāḥ vinamratayā namanti.',
      translation: 'Fruit-laden trees bow down in humility.',
      context: 'Links physical bending with inner humility (vinamratā) and reverence (namaskāra).'
    },
    related: ['नमः', 'नमस्कारः', 'विनम्रता']
  },

  // ==================== 3. NATURE & COSMOS ====================
  {
    id: 'suryah',
    category: 'nature',
    dev: 'सूर्यः',
    iast: 'sūryaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√sū / √sṛ (to impel, shine)',
    meaning: 'The Sun; the solar deity and source of light.',
    usage: {
      dev: 'सूर्यः सकललोकस्य प्रकाशं ददाति ।',
      iast: 'sūryaḥ sakalalokasya prakāśaṃ dadāti.',
      translation: 'The Sun gives light to the entire world.',
      context: 'Central figure of the Āditya Hṛdayam and Vedic Sūrya hymns.'
    },
    related: ['आदित्यः', 'भास्करः', 'रविः']
  },
  {
    id: 'chandrah',
    category: 'nature',
    dev: 'चन्द्रः',
    iast: 'candraḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√cand (to shine, gladden)',
    meaning: 'The Moon; shining, luminous, soothing.',
    usage: {
      dev: 'रात्रौ निर्मले आकाशे चन्द्रः शोभते ।',
      iast: 'rātrau nirmale ākāśe candraḥ śobhate.',
      translation: 'At night the moon shines beautifully in the clear sky.',
      context: 'Frequently paired with Śiva (Candraśekhara, "moon-crested") and serene beauty.'
    },
    related: ['सोमः', 'शशी', 'चन्द्रिका']
  },
  {
    id: 'agnih',
    category: 'nature',
    dev: 'अग्निः',
    iast: 'agniḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√ag / aṅg (to move, lead upward)',
    meaning: 'Fire; sacred sacrificial flame; digestive and transformative energy.',
    usage: {
      dev: 'अग्निः अन्धकारं नाशयति ।',
      iast: 'agniḥ andhakāraṃ nāśayati.',
      translation: 'Fire destroys darkness.',
      context: 'The very first word of the Ṛgveda ("Agnim īḷe purohitam").'
    },
    related: ['तेजः', 'ज्वाला', 'हविः']
  },
  {
    id: 'jalam',
    category: 'nature',
    dev: 'जलम्',
    iast: 'jalam',
    partOfSpeech: 'Noun (n.)',
    root: '√jal (to be cool, nourish)',
    meaning: 'Water; life-giving liquid element.',
    usage: {
      dev: 'शीतलं जलं प्राणिनां जीवनम् अस्ति ।',
      iast: 'śītalaṃ jalaṃ prāṇināṃ jīvanam asti.',
      translation: 'Cool water is the life of all living beings.',
      context: 'Used in daily speech and ritual offerings (arghyam / ācamanam).'
    },
    related: ['नदी', 'समुद्रः', 'जलजम्']
  },
  {
    id: 'akashah',
    category: 'nature',
    dev: 'आकाशः',
    iast: 'ākāśaḥ',
    partOfSpeech: 'Noun (m.)',
    root: 'ā-√kāś (to shine forth, appear)',
    meaning: 'Space, sky, ether; the subtlest of the five great elements.',
    usage: {
      dev: 'खगाः नीले आकाशे स्वच्छन्दं डयन्ते ।',
      iast: 'khagāḥ nīle ākāśe svacchandaṃ ḍayante.',
      translation: 'Birds fly freely in the blue sky.',
      context: 'In Vedānta, ākāśa symbolizes boundless consciousness (cidākāśa).'
    },
    related: ['गगनम्', 'व्योम', 'अन्तरिक्षम्']
  },
  {
    id: 'prithivi',
    category: 'nature',
    dev: 'पृथिवी',
    iast: 'pṛthivī',
    partOfSpeech: 'Noun (f.)',
    root: 'pṛthu (broad, expansive)',
    meaning: 'The Earth; literally "the vast, expansive one".',
    usage: {
      dev: 'पृथिवी सर्वेषां भूतानां धारिणी माता अस्ति ।',
      iast: 'pṛthivī sarveṣāṃ bhūtānāṃ dhāriṇī mātā asti.',
      translation: 'Earth is the sustaining mother of all beings.',
      context: 'Honored in the Atharvaveda Bhūmi Sūkta: "Mātā bhūmiḥ putro’haṃ pṛthivyāḥ".'
    },
    related: ['भूमिः', 'वसुधा', 'धरा']
  },
  {
    id: 'pushpam',
    category: 'nature',
    dev: 'पुष्पम्',
    iast: 'puṣpam',
    partOfSpeech: 'Noun (n.)',
    root: '√puṣp (to bloom, blossom)',
    meaning: 'Flower, blossom.',
    usage: {
      dev: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।',
      iast: 'patraṃ puṣpaṃ phalaṃ toyaṃ yo me bhaktyā prayacchati.',
      translation: 'Whoever offers Me with devotion a leaf, a flower, a fruit, or water…',
      context: 'Immortalized in Bhagavad Gītā 9.26 on the simplicity of sincere offering.'
    },
    related: ['कमलम्', 'उद्यानम्', 'सुगन्धः']
  },
  {
    id: 'kalah',
    category: 'nature',
    dev: 'कालः',
    iast: 'kālaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√kal (to count, impel)',
    meaning: 'Time, season, cosmic cycle, destiny.',
    usage: {
      dev: 'कालः अमूल्यः अस्ति, तं वृथा न यापयेत् ।',
      iast: 'kālaḥ amūlyaḥ asti, taṃ vṛthā na yāpayet.',
      translation: 'Time is priceless; one should not spend it in vain.',
      context: 'Used for ordinary clock time as well as Mahākāla (Lord Śiva as Cosmic Time).'
    },
    related: ['समयः', 'क्षणः', 'नित्यम्']
  },

  // ==================== 4. PEOPLE & GURUKULA ====================
  {
    id: 'guruh',
    category: 'people',
    dev: 'गुरुः',
    iast: 'guruḥ',
    partOfSpeech: 'Noun (m.) / Adjective',
    root: 'gu (darkness) + ru (dispeller); also "weighty, venerable"',
    meaning: 'Teacher, spiritual guide, preceptor; weighty or profound.',
    usage: {
      dev: 'गुरुः अज्ञानतिमिरं ज्ञानाञ्जनेन नाशयति ।',
      iast: 'guruḥ ajñānatimiraṃ jñānāñjanena nāśayati.',
      translation: 'The teacher dispels the darkness of ignorance with the collyrium of wisdom.',
      context: 'Also used in Sanskrit prosody (chandas) to mean a "heavy" (long) syllable.'
    },
    related: ['आचार्यः', 'गुरुकुलम्', 'शिष्यः']
  },
  {
    id: 'shishyah',
    category: 'people',
    dev: 'शिष्यः',
    iast: 'śiṣyaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√śās (to instruct, discipline)',
    meaning: 'Student, disciple; one ready to be instructed.',
    usage: {
      dev: 'विनम्रः शिष्यः शीघ्रं विद्यां लभते ।',
      iast: 'vinamraḥ śiṣyaḥ śīghraṃ vidyāṃ labhate.',
      translation: 'A humble student quickly attains knowledge.',
      context: 'Literally a gerundive from √śās ("one fit to be taught").'
    },
    related: ['विद्यार्थी', 'शिक्षा', 'अभ्यासः']
  },
  {
    id: 'mitram',
    category: 'people',
    dev: 'मित्रम्',
    iast: 'mitram',
    partOfSpeech: 'Noun (n.)',
    root: '√mid (to be affectionate, kind)',
    meaning: 'Friend, companion, ally.',
    usage: {
      dev: 'सन्मित्रम् आपत्काले अपि सह तिष्ठति ।',
      iast: 'sanmitram āpatkāle api saha tiṣṭhati.',
      translation: 'A true friend stands beside you even in times of adversity.',
      context: 'Neuter gender (mitram) means "friend"; masculine (Mitraḥ) is a Vedic solar deity!'
    },
    related: ['मैत्री', 'सखा', 'स्नेहः']
  },
  {
    id: 'mata',
    category: 'people',
    dev: 'माता',
    iast: 'mātā',
    partOfSpeech: 'Noun (f. · stem mātṛ)',
    root: '√mā (to form, measure, nurture)',
    meaning: 'Mother.',
    usage: {
      dev: 'मातृदेवो भव, पितृदेवो भव ।',
      iast: 'mātṛdevo bhava, pitṛdevo bhava.',
      translation: 'Revere your mother as divine; revere your father as divine.',
      context: 'Stem mātṛ declines as mātā (nom.), mātaram (acc.), mātuḥ (gen.).'
    },
    related: ['पिता', 'मातृभूमिः', 'जननी']
  },
  {
    id: 'rishih',
    category: 'people',
    dev: 'ऋषिः',
    iast: 'ṛṣiḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√ṛṣ (to see, flow with vision)',
    meaning: 'Seer, sage, Vedic poet-visionary.',
    usage: {
      dev: 'ऋषयः तपसा वेदमन्त्रान् अपश्यन् ।',
      iast: 'ṛṣayaḥ tapasā vedamantrān apaśyan.',
      translation: 'Through contemplation, the seers perceived the Vedic mantras.',
      context: 'Traditionally defined as "ṛṣayo mantradraṣṭāraḥ" — seers (not inventors) of mantras.'
    },
    related: ['मुनिः', 'तपः', 'आश्रमः']
  },
  {
    id: 'vidyarthi',
    category: 'people',
    dev: 'विद्यार्थी',
    iast: 'vidyārthī',
    partOfSpeech: 'Noun (m. · stem vidyārthin)',
    root: 'vidyā (knowledge) + arthin (seeker)',
    meaning: 'Seeker of knowledge; student, learner.',
    usage: {
      dev: 'विद्यार्थी नित्यं स्वाध्यायं करोति ।',
      iast: 'vidyārthī nityaṃ svādhyāyaṃ karoti.',
      translation: 'A seeker of knowledge practices self-study every day.',
      context: 'Compound formed by savarṇa-dīrgha sandhi: vidyā + arthī → vidyārthī.'
    },
    related: ['विद्या', 'स्वाध्यायः', 'जिज्ञासुः']
  },

  // ==================== 5. PHILOSOPHY & YOGA ====================
  {
    id: 'dharmah',
    category: 'philosophy',
    dev: 'धर्मः',
    iast: 'dharmaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√dhṛ (to uphold, sustain, hold together)',
    meaning: 'Righteousness, cosmic order, ethical duty, intrinsic nature.',
    usage: {
      dev: 'धर्मो रक्षति रक्षितः ।',
      iast: 'dharmo rakṣati rakṣitaḥ.',
      translation: 'Dharma protects the one who protects dharma.',
      context: 'Literally "that which sustains" (dhāraṇāt dharma ity āhuḥ); central to epics & ethics.'
    },
    related: ['धार्मिकः', 'स्वधर्मः', 'सत्यम्']
  },
  {
    id: 'satyam',
    category: 'philosophy',
    dev: 'सत्यम्',
    iast: 'satyam',
    partOfSpeech: 'Noun (n.) / Adjective',
    root: 'sat (being, real) from √as (to be)',
    meaning: 'Truth, reality, truthfulness, that which endures.',
    usage: {
      dev: 'सत्यमेव जयते नानृतम् ।',
      iast: 'satyameva jayate nānṛtam.',
      translation: 'Truth alone triumphs, never falsehood.',
      context: 'From Muṇḍaka Upaniṣad 3.1.6 and India’s national motto.'
    },
    related: ['सत्', 'ऋतम्', 'सत्यवादी']
  },
  {
    id: 'shantih',
    category: 'philosophy',
    dev: 'शान्तिः',
    iast: 'śāntiḥ',
    partOfSpeech: 'Noun (f.)',
    root: '√śam (to be calm, pacify)',
    meaning: 'Peace, tranquility, inner stillness, harmony.',
    usage: {
      dev: 'ॐ शान्तिः शान्तिः शान्तिः ।',
      iast: 'oṃ śāntiḥ śāntiḥ śāntiḥ.',
      translation: 'Om — peace in body, peace in mind, peace in the cosmos.',
      context: 'Chanted three times at the end of prayers to quiet bodily, environmental, and cosmic disturbances.'
    },
    related: ['शान्तः', 'प्रशान्तिः', 'शमः']
  },
  {
    id: 'atma',
    category: 'philosophy',
    dev: 'आत्मा',
    iast: 'ātmā',
    partOfSpeech: 'Noun (m. · stem ātman)',
    root: '√at / √an (to breathe, move, pervade)',
    meaning: 'The Self, soul, inner consciousness, essence.',
    usage: {
      dev: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।',
      iast: 'uddharedātmanātmānaṃ nātmānamavasādayet.',
      translation: 'Let one uplift oneself by one’s own Self; never let oneself sink into despair.',
      context: 'Bhagavad Gītā 6.5 — also used reflexively in grammar for "oneself".'
    },
    related: ['परमात्मा', 'अध्यात्मम्', 'आत्मज्ञानम्']
  },
  {
    id: 'vidya',
    category: 'philosophy',
    dev: 'विद्या',
    iast: 'vidyā',
    partOfSpeech: 'Noun (f.)',
    root: '√vid (to know, perceive)',
    meaning: 'Knowledge, learning, wisdom, sacred science.',
    usage: {
      dev: 'विद्या ददाति विनयं विनयाद्याति पात्रताम् ।',
      iast: 'vidyā dadāti vinayaṃ vinayādyāti pātratām.',
      translation: 'Knowledge gives humility; from humility arises worthiness.',
      context: 'Classic Hitopadeśa maxim celebrating learning paired with character.'
    },
    related: ['अविद्या', 'वेदः', 'विद्वान्']
  },
  {
    id: 'pranah',
    category: 'philosophy',
    dev: 'प्राणः',
    iast: 'prāṇaḥ',
    partOfSpeech: 'Noun (m.)',
    root: 'pra-√an (to breathe forth)',
    meaning: 'Vital life-force, breath, living energy.',
    usage: {
      dev: 'प्राणायामेन मनः स्थिरं शान्तं च भवति ।',
      iast: 'prāṇāyāmena manaḥ sthiraṃ śāntaṃ ca bhavati.',
      translation: 'Through breath regulation, the mind becomes steady and calm.',
      context: 'Plural prāṇāḥ often means "life" or the five vital currents in yoga.'
    },
    related: ['प्राणायामः', 'प्राणी', 'वायुः']
  },
  {
    id: 'karuna',
    category: 'philosophy',
    dev: 'करुणा',
    iast: 'karuṇā',
    partOfSpeech: 'Noun (f.)',
    root: '√kṛ (to act) / karuṇa (compassionate)',
    meaning: 'Compassion, active empathy, tender mercy.',
    usage: {
      dev: 'सर्वभूतेषु करुणा एव परमः धर्मः ।',
      iast: 'sarvabhūteṣu karuṇā eva paramaḥ dharmaḥ.',
      translation: 'Compassion toward all beings is indeed the highest dharma.',
      context: 'One of the four Brahmavihāras in Patañjali’s Yoga Sūtras (1.33).'
    },
    related: ['दया', 'मैत्री', 'अहिंसा']
  },
  {
    id: 'anandah',
    category: 'philosophy',
    dev: 'आनन्दः',
    iast: 'ānandaḥ',
    partOfSpeech: 'Noun (m.)',
    root: 'ā-√nand (to rejoice completely)',
    meaning: 'Bliss, deep joy, unconditioned contentment.',
    usage: {
      dev: 'सच्चिदानन्दरूपं ब्रह्म सर्वत्र विराजते ।',
      iast: 'saccidānandarūpaṃ brahma sarvatra virājate.',
      translation: 'Brahman—of the nature of Being, Consciousness, and Bliss—shines everywhere.',
      context: 'Completes the Vedāntic triad Sat-Cit-Ānanda (Existence-Awareness-Bliss).'
    },
    related: ['सुखम्', 'सन्तोषः', 'सच्चिदानन्दः']
  },
  {
    id: 'shraddha',
    category: 'philosophy',
    dev: 'श्रद्धा',
    iast: 'śraddhā',
    partOfSpeech: 'Noun (f.)',
    root: 'śrat (truth/heart) + √dhā (to place)',
    meaning: 'Sincere trust, reverence, wholehearted dedication.',
    usage: {
      dev: 'श्रद्धावान् लभते ज्ञानम् ।',
      iast: 'śraddhāvān labhate jñānam.',
      translation: 'One endowed with sincere dedication attains wisdom.',
      context: 'Bhagavad Gītā 4.39 — not blind belief, but placing one’s heart in truth.'
    },
    related: ['भक्तिः', 'निष्ठा', 'विश्वासः']
  },
  {
    id: 'abhyasah',
    category: 'philosophy',
    dev: 'अभ्यासः',
    iast: 'abhyāsaḥ',
    partOfSpeech: 'Noun (m.)',
    root: 'abhi-√as (to throw/apply repeatedly)',
    meaning: 'Consistent practice, repetition, disciplined cultivation.',
    usage: {
      dev: 'अभ्यासवैराग्याभ्यां तन्निरोधः ।',
      iast: 'abhyāsavairāgyābhyāṃ tannirodhaḥ.',
      translation: 'Stillness of the mind is attained through steady practice and non-attachment.',
      context: 'Yoga Sūtra 1.12 — the very word behind the Abhyāsa recall tab in this app!'
    },
    related: ['साधना', 'तपः', 'वैराग्यम्']
  },

  // ==================== 6. STOTRA & PURĀṆA TERMS ====================
  {
    id: 'stotram',
    category: 'sacred',
    dev: 'स्तोत्रम्',
    iast: 'stotram',
    partOfSpeech: 'Noun (n.)',
    root: '√stu (to praise, celebrate in song)',
    meaning: 'Hymn of praise, devotional ode or litany.',
    usage: {
      dev: 'इदं दिव्यं सहस्रनामस्तोत्रं पापहरम् अस्ति ।',
      iast: 'idaṃ divyaṃ sahasranāmastotraṃ pāpaharam asti.',
      translation: 'This radiant hymn of a thousand names removes all impurities.',
      context: 'Used for poetic hymns like Āditya Hṛdayam, Viṣṇu Sahasranāmam, and Śiva Sahasranāmam.'
    },
    related: ['स्तुतिः', 'श्लोकः', 'मन्त्रः']
  },
  {
    id: 'mantrah',
    category: 'sacred',
    dev: 'मन्त्रः',
    iast: 'mantraḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√man (to think/reflect) + -tra (instrument that protects)',
    meaning: 'Sacred utterance, contemplative formula, protective sound.',
    usage: {
      dev: 'मननात् त्रायते इति मन्त्रः ।',
      iast: 'mananāt trāyate iti mantraḥ.',
      translation: 'That which protects the mind through deep reflection is called a mantra.',
      context: 'Classical Nirukta etymology explaining the power of focused repetition (japa).'
    },
    related: ['जपः', 'ध्यानम्', 'मननम्']
  },
  {
    id: 'hridayam',
    category: 'sacred',
    dev: 'हृदयम्',
    iast: 'hṛdayam',
    partOfSpeech: 'Noun (n.)',
    root: 'hṛd (heart, core, innermost essence)',
    meaning: 'Heart, innermost core, spiritual center, essence of a teaching.',
    usage: {
      dev: 'आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम् ।',
      iast: 'ādityahṛdayaṃ puṇyaṃ sarvaśatruvināśanam.',
      translation: 'Āditya Hṛdayam is sacred and vanquishes all inner and outer adversaries.',
      context: 'In stotra titles, hṛdayam signifies the distilled heart or secret essence.'
    },
    related: ['अन्तःकरणम्', 'मनः', 'भावः']
  },
  {
    id: 'tejah',
    category: 'sacred',
    dev: 'तेजः',
    iast: 'tejaḥ',
    partOfSpeech: 'Noun (n. · stem tejas)',
    root: '√tij (to be sharp, brilliant)',
    meaning: 'Radiance, spiritual brilliance, vitality, luminous power.',
    usage: {
      dev: 'तेजस्वि नावधीतमस्तु मा विद्विषावहै ।',
      iast: 'tejasvi nāvadhītamastu mā vidviṣāvahai.',
      translation: 'May our shared study be radiant with brilliance; may we never harbor ill will.',
      context: 'Beloved Gurukula peace invocation chanted by teacher and student together.'
    },
    related: ['प्रकाशः', 'ओजः', 'दीप्तिः']
  },
  {
    id: 'bhaktih',
    category: 'sacred',
    dev: 'भक्तिः',
    iast: 'bhaktiḥ',
    partOfSpeech: 'Noun (f.)',
    root: '√bhaj (to share, adore, participate in)',
    meaning: 'Devotion, loving participation, heartfelt attachment to the Divine.',
    usage: {
      dev: 'भक्त्या मामभिजानाति यावान्यश्चास्मि तत्त्वतः ।',
      iast: 'bhaktyā māmabhijānāti yāvānyaścāsmi tattvataḥ.',
      translation: 'Through devotion one truly knows Me—who and how vast I am in reality.',
      context: 'Bhagavad Gītā 18.55; literally implies sharing and belonging (from √bhaj).'
    },
    related: ['भक्तः', 'भजनम्', 'प्रपत्तिः']
  },
  {
    id: 'puranam',
    category: 'sacred',
    dev: 'पुराणम्',
    iast: 'purāṇam',
    partOfSpeech: 'Noun (n.) / Adjective',
    root: 'purā (ancient) + nava (ever-new)',
    meaning: 'Ancient yet ever-fresh narrative compendium of cosmology, devotion, and dharma.',
    usage: {
      dev: 'पुरा अपि नवम् इति पुराणम् ।',
      iast: 'purā api navam iti purāṇam.',
      translation: 'Though ancient, it remains forever fresh—that is why it is called Purāṇa.',
      context: 'Traditional Sanskrit wordplay on the timelessness of the 18 Mahāpurāṇas.'
    },
    related: ['इतिहासः', 'कथा', 'आख्यानम्']
  },
  {
    id: 'yajnah',
    category: 'sacred',
    dev: 'यज्ञः',
    iast: 'yajñaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√yaj (to offer, worship, consecrate)',
    meaning: 'Sacred offering, selfless sacrifice, act of grateful reciprocity.',
    usage: {
      dev: 'यज्ञार्थात्कर्मणोऽन्यत्र लोकोऽयं कर्मबन्धनः ।',
      iast: 'yajñārthātkarmaṇo’nyatra loko’yaṃ karmabandhanaḥ.',
      translation: 'Actions performed in the spirit of sacred offering liberate rather than bind.',
      context: 'Expanded in the Gītā from fire ritual to any selfless act offered for the whole.'
    },
    related: ['पूजा', 'हवनम्', 'प्रसादः']
  },
  {
    id: 'lokah',
    category: 'sacred',
    dev: 'लोकः',
    iast: 'lokaḥ',
    partOfSpeech: 'Noun (m.)',
    root: '√lok (to behold, perceive, shine)',
    meaning: 'World, realm, humanity, plane of existence.',
    usage: {
      dev: 'लोकाः समस्ताः सुखिनो भवन्तु ।',
      iast: 'lokāḥ samastāḥ sukhino bhavantu.',
      translation: 'May all beings in all worlds be happy and free.',
      context: 'One of the most universal Sanskrit blessings—frequently heard in Sahasranāmam.'
    },
    related: ['विश्वम्', 'जगत्', 'भुवनम्']
  }
];
