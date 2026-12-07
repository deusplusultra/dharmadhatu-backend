export type IntentionCategory =
  | 'All'
  | 'Awakening'
  | 'Compassion'
  | 'Healing'
  | 'Peace'
  | 'Wisdom'
  | 'Remembrance'
  | 'Obstacle-Clearing'
  | 'Abundance'
  | 'Purification';

export type RealmArchetype =
  | 'heavenly_kings_gate'
  | 'bodhi_crown'
  | 'ocean_mirror'
  | 'lapis_rainforest'
  | 'golden_lotus_sea'
  | 'aurora_monoliths'
  | 'lantern_cavern'
  | 'cloud_summit'
  | 'turquoise_lakes'
  | 'banyan_gate'
  | 'fire_gorge'
  | 'copper_mountain'
  | 'cosmic_indras_net'
  | 'forest_vihara'
  | 'wealth_waterfalls'
  | 'diamond_glacier'
  | 'starlit_belltower'
  | 'cundi_mirror_lake'
  | 'ruby_longevity_falls'
  | 'thunder_citadel'
  | 'star_sutra_library'
  | 'arhats_tea_cloister';

export interface SutraLine {
  original: string;
  phonetic: string;
  translation: string;
}

export interface CanonicalTeaching {
  themes: string[];
  sutraSource: string;
  citation: string;
  spokenWisdom: string;
  guidedPractice: string;
}

export interface OfferingSpec {
  name: string;
  chineseName: string;
  priceUsd: number;
  visualType: 'lotus_lamp' | 'dew_vase' | 'crystal_bowl' | 'gomagi_stick' | 'prayer_flag' | 'star_pearl' | 'sutra_scroll';
  description: string;
}

export interface RealmSpec {
  id: string;
  number: number;
  ring: 'entrance' | 'heart' | 'inner' | 'outer' | 'halo';
  angleDeg: number;
  name: string;
  chineseName: string;
  sanskritOrLineageName: string;
  sanctuaryTitle: string;
  lineage: string;
  intention: Exclude<IntentionCategory, 'All'>;
  archetype: RealmArchetype;
  conceptImage?: string;
  architectureLore: string;
  palette: {
    skyTop: string;
    skyHorizon: string;
    fogColor: string;
    waterColor: string;
    primaryStone: string;
    deityMaterial: string;
    auraGlow: string;
    accentHex: string;
  };
  audioProfile: {
    fundamentalHz: number;
    mode: 'chinese_chant' | 'ocean_compassion' | 'healing_bowl' | 'pure_land' | 'goma_taiko' | 'tibetan_horn' | 'forest_pali';
  };
  mantraChant: string;
  liturgyTitle: string;
  sutraLines: SutraLine[];
  teachings: CanonicalTeaching[];
  singleOffering: OfferingSpec;
  persistentOffering: {
    name: string;
    chineseName: string;
    priceUsd: number;
    durationDays: number;
  };
  basePractitioners: number;
}

export const REALMS: RealmSpec[] = [
  {
    id: 'shakyamuni',
    number: 1,
    ring: 'heart',
    angleDeg: 0,
    name: 'Shakyamuni Buddha',
    chineseName: '本師釋迦牟尼佛',
    sanskritOrLineageName: 'Śākyamuni Tathāgata',
    sanctuaryTitle: 'Celestial Bodhi-Crown & Eight Pagodas',
    lineage: 'Pan-Buddhist · Fo Guang Mahavira Inspiration',
    intention: 'Awakening',
    archetype: 'bodhi_crown',
    conceptImage: '/realms/bodhi_crown.jpg',
    architectureLore:
      'A roofless weathered-timber and mossy carved-stone Mahavira Hall cradled inside the colossal gnarled crown of a Celestial Bodhi Tree above a sea of dawn clouds, approached along a mirror-water causeway flanked by Eight Floating Banyan-Stone Pagodas.',
    palette: {
      skyTop: '#161b26',
      skyHorizon: '#6e5438',
      fogColor: '#3a322a',
      waterColor: '#141920',
      primaryStone: '#3d3934',
      deityMaterial: '#c89b4f',
      auraGlow: '#f3cb78',
      accentHex: '#d9ae5f',
    },
    audioProfile: { fundamentalHz: 136.1, mode: 'chinese_chant' },
    mantraChant: 'Namo Fundamental Teacher Shakyamuni Buddha · 南無本師釋迦牟尼佛',
    liturgyTitle: 'Prajñāpāramitā Heart Sutra · 般若波羅蜜多心經',
    sutraLines: [
      {
        original: '觀自在菩薩 行深般若波羅蜜多時 照見五蘊皆空 度一切苦厄',
        phonetic: 'Guān Zì Zài Pú Sà, xíng shēn Bō Rě Bō Luó Mì Duō shí, zhào jiàn wǔ yùn jiē kōng, dù yī qiè kǔ è',
        translation: 'Bodhisattva Avalokiteshvara, practicing deep Prajnaparamita, clearly saw that all five aggregates are empty, transforming all suffering and distress.',
      },
      {
        original: '色不異空 空不異色 色即是空 空即是色',
        phonetic: 'Sè bù yì kōng, kōng bù yì sè; sè jí shì kōng, kōng jí shì sè',
        translation: 'Form is no other than emptiness, emptiness no other than form; form is precisely emptiness, emptiness precisely form.',
      },
      {
        original: '揭諦揭諦 波羅揭諦 波羅僧揭諦 菩提薩婆訶',
        phonetic: 'Jiē dì jiē dì, bō luó jiē dì, bō luó sēng jiē dì, pú tí sà pó hē',
        translation: 'Gate gate pāragate pārasaṃgate bodhi svāhā — Gone, gone, gone beyond,gone altogether beyond, O Awakening, rejoice!',
      },
    ],
    teachings: [
      {
        themes: ['stress', 'overwhelmed', 'control', 'change', 'impermanence', 'default'],
        sutraSource: 'Samyutta Nikāya 22.59 & Diamond Sutra (CBETA T0235)',
        citation: '“All conditioned phenomena are like a dream, an illusion, a bubble, a shadow, like dew or a flash of lightning.” — Vajracchedikā Prajñāpāramitā',
        spokenWisdom:
          'Observe how clouds gather around these eight pagodas and dissolve without leaving a scar upon the sky. Suffering deepens when the mind grasps passing conditions as permanent self. Rest your awareness beneath the Bodhi canopy—not fighting the wave, not drowning within it, seeing clearly its arising and passing.',
        guidedPractice:
          'Inhale slowly for four counts, feeling the ground support your posture like the diamond seat beneath the Bodhi tree. Exhale for six counts, silently releasing one thing you have been trying to force.',
      },
      {
        themes: ['purpose', 'path', 'practice', 'habit', 'begin'],
        sutraSource: 'Dhammapada Verse 183 & Fo Guang Three Acts of Goodness',
        citation: '“To refrain from all unwholesome deeds, to cultivate the wholesome, and to purify one’s own mind—this is the teaching of all Buddhas.” — Dhammapada 183',
        spokenWisdom:
          'The Great Path to Buddhahood is never crossed in a single leap; pilgrims walk it three mindful steps and one bow at a time. When speech is gentle, action is generous, and thought is clear right where you stand, the Pure Land already begins to take root under your feet.',
        guidedPractice:
          'Bring your palms together at the heart. With three steady breaths, set one simple, concrete act of goodness, kind speech, and clear intention for the next twenty-four hours.',
      },
    ],
    singleOffering: {
      name: 'Golden Sutra-Tracing Scroll',
      chineseName: '金字寫經供養',
      priceUsd: 5,
      visualType: 'sutra_scroll',
      description: 'Inscribe your name upon a golden Heart Sutra scroll that illuminates the Bodhi canopy and is enshrined in the Main Stupa.',
    },
    persistentOffering: {
      name: 'Ten-Thousand Buddhas Wisdom Lamp',
      chineseName: '萬佛光明燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 418,
  },
  {
    id: 'guanyin',
    number: 2,
    ring: 'inner',
    angleDeg: 0,
    name: 'Thousand-Armed Guanyin',
    chineseName: '千手千眼觀世音菩薩',
    sanskritOrLineageName: 'Sahasrabhuja Avalokiteśvara',
    sanctuaryTitle: 'Mount Potalaka Ocean-Mirror Cliffs',
    lineage: 'Mahayana · Lotus Sutra Universal Gate',
    intention: 'Compassion',
    archetype: 'ocean_mirror',
    conceptImage: '/realms/guanyin_ocean.jpg',
    architectureLore:
      'Translucent white-jade sea cliffs and mist-swept bamboo groves suspended above a bioluminescent twilight ocean, where six towering curtains of falling water act as living mirrors reflecting Guanyin’s thirty-three compassionate manifestations.',
    palette: {
      skyTop: '#0d1829',
      skyHorizon: '#2a4359',
      fogColor: '#1a2c3d',
      waterColor: '#0a1622',
      primaryStone: '#cbd5dc',
      deityMaterial: '#e8eff5',
      auraGlow: '#9ad4ea',
      accentHex: '#8bc8de',
    },
    audioProfile: { fundamentalHz: 174.0, mode: 'ocean_compassion' },
    mantraChant: 'Om Mani Padme Hum · 南無大悲觀世音菩薩',
    liturgyTitle: 'Great Compassion Dharani & Universal Gate · 大悲咒 / 普門品',
    sutraLines: [
      {
        original: '南無喝囉怛那哆囉夜耶 南無阿唎耶 婆盧羯帝爍鉢囉耶',
        phonetic: 'Nā mó hē là dá nā duō là yè yē, nā mó ā lì yē, pó lú jié dì shuò bō là yē',
        translation: 'Homage to the Triple Gem! Homage to the Noble One who perceives the cries of the world with boundless compassion!',
      },
      {
        original: '菩薩清涼月 常遊畢竟空 眾生心水淨 菩提影現中',
        phonetic: 'Pú sà qīng liáng yuè, cháng yóu bì jìng kōng; zhòng shēng xīn shuǐ jìng, pú tí yǐng xiàn zhōng',
        translation: 'The Bodhisattva is like the cool full moon roaming boundless space; when the waters of sentient minds grow calm, awakening reflects clearly within.',
      },
      {
        original: '甘露灑心田 慈光照世間 冤親皆得度 苦海化紅蓮',
        phonetic: 'Gān lù sǎ xīn tián, cí guāng zhào shì jiān; yuān qīn jiē dé dù, kǔ hǎi huà hóng lián',
        translation: 'Sweet willow-dew cools the heart’s field; compassionate light shines through the world, turning seas of sorrow into blooming lotuses.',
      },
    ],
    teachings: [
      {
        themes: ['grief', 'lonely', 'heartbreak', 'family', 'forgiveness', 'anxiety', 'default'],
        sutraSource: 'Lotus Sutra Chapter 25 — Universal Gate (CBETA T0262)',
        citation: '“With compassionate eyes beholding all beings, an ocean of accumulated blessings without bound…” — Saddharmapuṇḍarīka Sūtra Ch. 25',
        spokenWisdom:
          'Listen to the tide beneath these white-jade cliffs: the ocean never refuses a river, whether its waters arrive clear or troubled. Every tear you have carried in silence is already heard. Before extending mercy to the whole world, allow that cool willow-dew of gentleness to rest upon your own weary heart.',
        guidedPractice:
          'Listen to the falling water mirrors. Inhale cool lunar light into the chest; as you exhale, softly whisper “May this heart be held in peace; may all who ache tonight feel less alone.”',
      },
    ],
    singleOffering: {
      name: 'Willow-Dew Purification Vase',
      chineseName: '楊枝甘露淨瓶',
      priceUsd: 5,
      visualType: 'dew_vase',
      description: 'Pour luminous willow-dew onto the mirror sea, sending concentric silver-gold blessing ripples carrying your name.',
    },
    persistentOffering: {
      name: '33-Mirror Compassion Lotus Lamp',
      chineseName: '大悲平安蓮燈',
      priceUsd: 22,
      durationDays: 30,
    },
    basePractitioners: 362,
  },
  {
    id: 'medicine_buddha',
    number: 3,
    ring: 'inner',
    angleDeg: 60,
    name: 'Medicine Buddha',
    chineseName: '藥師琉璃光如來',
    sanskritOrLineageName: 'Bhaiṣajyaguru Vaidūryaprabha',
    sanctuaryTitle: 'Vaidurya Lapis Waterfall Rainforest',
    lineage: 'Mahayana & Vajrayana · Healing Sutra',
    intention: 'Healing',
    archetype: 'lapis_rainforest',
    conceptImage: '/realms/medicine_lapis.jpg',
    architectureLore:
      'Cantilevered cedar and carved lapis-lazuli pavilions woven vertically into a misty ancient canyon rainforest of bioluminescent medicinal ferns, turquoise mineral pools, and Seven-Tiered Crystal Healing Lamp Pagodas.',
    palette: {
      skyTop: '#081b24',
      skyHorizon: '#164b54',
      fogColor: '#0f3038',
      waterColor: '#0d474d',
      primaryStone: '#19355c',
      deityMaterial: '#1d5696',
      auraGlow: '#48c9b0',
      accentHex: '#45b8ac',
    },
    audioProfile: { fundamentalHz: 144.72, mode: 'healing_bowl' },
    mantraChant: 'Tayatha Om Bekandze Bekandze Maha Bekandze Radza Samudgate Soha',
    liturgyTitle: 'Sutra of the Medicine Buddha’s Twelve Great Vows · 藥師琉璃光如來本願功德經',
    sutraLines: [
      {
        original: '南無薄伽伐帝 鞞殺社窶嚕 薜琉璃 鉢喇婆 喝囉闍也',
        phonetic: 'Nā mó bó qié fá dì, pí shā shè jù lǔ, bì liú lí, bō lǎ pó, hē là shé yě',
        translation: 'Homage to the Blessed One, Master of Healing, Sovereign of Radiant Lapis-Lazuli Light!',
      },
      {
        original: '願我來世得菩提時 身如琉璃 內外明徹 淨無瑕穢',
        phonetic: 'Yuàn wǒ lái shì dé pú tí shí, shēn rú liú lí, nèi wài míng chè, jìng wú xiá huì',
        translation: 'First Great Vow: May my body shine like pure lapis lazuli, translucent within and without, illuminating all beings in darkness.',
      },
      {
        original: '怛姪他 唵 鞞殺逝 鞞殺逝 鞞殺社 三沒揭帝 莎訶',
        phonetic: 'Dá zhí tā: Ǎn, pí shā shì, pí shā shì, pí shā shè, sān mò jiē dì, suō hē',
        translation: 'Tadyathā: Oṃ bhaiṣajye bhaiṣajye bhaiṣajya-samudgate svāhā — May the supreme medicine of body and mind awaken!',
      },
    ],
    teachings: [
      {
        themes: ['illness', 'sick', 'health', 'pain', 'surgery', 'healing', 'recovery', 'body', 'default'],
        sutraSource: 'Bhaiṣajyaguru Vaidūryaprabha Tathāgata Sūtra — Second & Seventh Great Vows (CBETA T0450)',
        citation: '“May my body be like lapis lazuli, pure and flawless within and without, its vast radiance outshining sun and moon to bring peace to all beings.” — Bhaiṣajyaguru Sūtra',
        spokenWisdom:
          'When the body or mind meets illness, fear often tightens around pain like a second arrow. While wise earthly medicine tends to the body, let the clear azure light of Vaidurya soften the knots of dread within your spirit. You are held in twelve ancient vows of wholeness and restoration.',
        guidedPractice:
          'Visualize warm, translucent sapphire-emerald light pouring like gentle spring water from the crown of your head through every cell, relaxing tension with each slow exhalation.',
      },
    ],
    singleOffering: {
      name: 'Vaidurya Crystal Healing Bowl',
      chineseName: '琉璃藥師祈福缽',
      priceUsd: 6,
      visualType: 'crystal_bowl',
      description: 'Float a glowing lapis-and-emerald crystal bowl into the sacred mineral springs for recovery, vitality, and peace.',
    },
    persistentOffering: {
      name: 'Seven-Tiered Healing Longevity Lamp',
      chineseName: '七層藥師消災延壽燈',
      priceUsd: 28,
      durationDays: 30,
    },
    basePractitioners: 294,
  },
  {
    id: 'amitabha',
    number: 4,
    ring: 'inner',
    angleDeg: 120,
    name: 'Amitabha Buddha',
    chineseName: '阿彌陀佛',
    sanskritOrLineageName: 'Amitābha · Boundless Light & Life',
    sanctuaryTitle: 'Sukhavati Sunset-Gold Lotus Ocean',
    lineage: 'Pure Land · Three Sukhavati Sutras',
    intention: 'Peace',
    archetype: 'golden_lotus_sea',
    architectureLore:
      'An infinite horizon of calm liquid-gold sunset water filled with giant blooming four-colored lotuses, sandalwood pavilions, and Seven-Treasure Jeweled Trees whose jade wind-chimes sing Dharma harmonies.',
    palette: {
      skyTop: '#241410',
      skyHorizon: '#b56d33',
      fogColor: '#5c381f',
      waterColor: '#2e1b0f',
      primaryStone: '#593d2b',
      deityMaterial: '#e3a84b',
      auraGlow: '#ffcf75',
      accentHex: '#e6b15c',
    },
    audioProfile: { fundamentalHz: 128.0, mode: 'pure_land' },
    mantraChant: 'Namo Amitabha Buddha · 南無阿彌陀佛',
    liturgyTitle: 'Smaller Sukhāvatīvyūha (Amitabha Sutra) · 佛說阿彌陀經',
    sutraLines: [
      {
        original: '彼佛光明無量 照十方國 無所障礙 是故號為阿彌陀',
        phonetic: 'Bǐ fó guāng míng wú liàng, zhào shí fāng guó, wú suǒ zhàng ài, shì gù hào wéi Ā Mí Tuó',
        translation: 'That Buddha’s light is immeasurable, illuminating lands of the ten directions without obstruction; therefore he is called Amitabha.',
      },
      {
        original: '池中蓮華 大如車輪 青色青光 黃色黃光 赤色赤光 白色白光',
        phonetic: 'Chí zhōng lián huá, dà rú chē lún: qīng sè qīng guāng, huáng sè huáng guāng, chì sè chì guāng, bái sè bái guāng',
        translation: 'In the seven-jeweled ponds grow lotuses vast as chariot wheels—blue shining blue, golden shining gold, crimson shining red, white shining pure light.',
      },
      {
        original: '願以此功德 莊嚴佛淨土 上報四重恩 下濟三途苦',
        phonetic: 'Yuàn yǐ cǐ gōng dé, zhuāng yán fó jìng tǔ; shàng bào sì chóng ēn, xià jì sān tú kǔ',
        translation: 'May we adorn the Pure Land with these merits, repay the fourfold kindness above, and relieve all suffering in realms below.',
      },
    ],
    teachings: [
      {
        themes: ['peace', 'fear', 'sleep', 'rest', 'letting go', 'death', 'pure land', 'default'],
        sutraSource: 'Amitābha Sūtra & Contemplation Sūtra (CBETA T0366 / T0365)',
        citation: '“Nothing lies outside the Pure Land of one’s own mind, nor apart from the Amitabha of inherent nature.” — Pure Land & Chan Teaching',
        spokenWisdom:
          'Gaze across this golden lotus horizon where evening sun neither scorches nor fades into terror. Unconditional light asks no perfection before welcoming you—only a sincere turning of the heart. Rest your burdens upon the water; let each quiet recitation carry you home to stillness.',
        guidedPractice:
          'Soften your shoulders and jaw. With each gentle breath in say silently “Namo”, and with each unhurried breath out say “Amituofo”, letting golden stillness settle across your mind.',
      },
    ],
    singleOffering: {
      name: 'Inscribed Golden Lotus Boat',
      chineseName: '極樂金蓮花燈',
      priceUsd: 5,
      visualType: 'lotus_lamp',
      description: 'Set a radiant golden lotus lamp inscribed with your name adrift across the infinite mirror ocean of Sukhavati.',
    },
    persistentOffering: {
      name: '48-Vow Perpetual Blooming Lotus',
      chineseName: '四十八願常明蓮位',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 389,
  },
  {
    id: 'manjushri',
    number: 5,
    ring: 'inner',
    angleDeg: 180,
    name: 'Manjushri Bodhisattva',
    chineseName: '大智文殊師利菩薩',
    sanskritOrLineageName: 'Mañjuśrī Kumārabhūta',
    sanctuaryTitle: 'Wutai High-Altitude Aurora Monoliths',
    lineage: 'Mahayana & Vajrayana · Great Wisdom',
    intention: 'Wisdom',
    archetype: 'aurora_monoliths',
    architectureLore:
      'Gravity-defying slate monoliths and ancient sutra pavilions suspended amid snow-dusted alpine peaks at 5,000 meters, crowned by slowly turning bronze Dharma Astrolabe Rings under emerald-gold auroras.',
    palette: {
      skyTop: '#0a1320',
      skyHorizon: '#1d3647',
      fogColor: '#132230',
      waterColor: '#0c1824',
      primaryStone: '#323a42',
      deityMaterial: '#d4a959',
      auraGlow: '#7ad9b8',
      accentHex: '#7cc9b0',
    },
    audioProfile: { fundamentalHz: 192.0, mode: 'healing_bowl' },
    mantraChant: 'Om Arapacana Dhih · 南無大智文殊師利菩薩',
    liturgyTitle: 'Mañjuśrī Prajñā Verses · 文殊般若誦',
    sutraLines: [
      {
        original: '嗡 阿 喇 巴 札 那 諦',
        phonetic: 'Oṃ A Ra Pa Ca Na Dhīḥ',
        translation: 'Homage to the five syllables of supreme liberating wisdom that cleave the clouds of confusion!',
      },
      {
        original: '應無所住 而生其心',
        phonetic: 'Yīng wú suǒ zhù, ér shēng qí xīn',
        translation: 'Let the mind awaken and function clearly without clinging anywhere.',
      },
    ],
    teachings: [
      {
        themes: ['decision', 'study', 'exam', 'clarity', 'doubt', 'confused', 'work', 'default'],
        sutraSource: 'Saptaśatikā Prajñāpāramitā (Mañjuśrī’s Exposition, CBETA T0232)',
        citation: '“True wisdom cuts not outward foes, but the tangled knot of self-deception and hesitation.” — Mañjuśrī',
        spokenWisdom:
          'Confusion rarely comes from lacking intelligence; it arises when fear, pride, and ten competing desires pull the mind in ten directions. Like crisp mountain air atop Wutai Peak, let silence strip away what is secondary until the one honest, compassionate course stands clear.',
        guidedPractice:
          'Sit tall like an alpine monolith. Breathe in crisp mountain clarity; breathe out the syllable “Dhīḥ”, imagining a clean blade of golden light parting mental fog.',
      },
    ],
    singleOffering: {
      name: 'Prajna Starlight Sutra Scroll',
      chineseName: '文昌智慧經卷',
      priceUsd: 5,
      visualType: 'sutra_scroll',
      description: 'Elevate an illuminated wisdom scroll for exams, discernment, creative work, or clear decision-making.',
    },
    persistentOffering: {
      name: 'Wutai Wisdom Astrolabe Lamp',
      chineseName: '文昌大智光明燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 184,
  },
  {
    id: 'ksitigarbha',
    number: 6,
    ring: 'inner',
    angleDeg: 240,
    name: 'Ksitigarbha Bodhisattva',
    chineseName: '大願地藏王菩薩',
    sanskritOrLineageName: 'Kṣitigarbha · Earth Treasury Vow',
    sanctuaryTitle: 'Jiuhua Bodhi-Root Cavern & Lantern River',
    lineage: 'Mahayana · Sutra of Past Vows',
    intention: 'Remembrance',
    archetype: 'lantern_cavern',
    architectureLore:
      'A cathedral subterranean karst cavern whose vaulted ceiling is pierced by glowing roots of the Celestial Bodhi Tree above, casting silver-gold shafts onto an underground river carrying thousands of memorial lotus lanterns.',
    palette: {
      skyTop: '#0d0c0b',
      skyHorizon: '#2b2319',
      fogColor: '#1c1712',
      waterColor: '#0f0d0a',
      primaryStone: '#2c2824',
      deityMaterial: '#c9974c',
      auraGlow: '#f0be69',
      accentHex: '#d9a452',
    },
    audioProfile: { fundamentalHz: 110.0, mode: 'chinese_chant' },
    mantraChant: 'Namo Ksitigarbha Bodhisattva · 南無大願地藏王菩薩',
    liturgyTitle: 'Sutra of the Past Vows of Ksitigarbha · 地藏菩薩本願經',
    sutraLines: [
      {
        original: '地獄未空 誓不成佛 眾生度盡 方證菩提',
        phonetic: 'Dì yù wèi kōng, shì bù chéng fó; zhòng shēng dù jìn, fāng zhèng pú tí',
        translation: 'Until the darkest realms are empty, I vow not to claim Buddhahood; only when all beings are safely across will I rest in awakening.',
      },
      {
        original: '明珠照徹天堂路 金錫振開地獄門',
        phonetic: 'Míng zhū zhào chè tiān táng lù, jīn xī zhèn kāi dì yù mén',
        translation: 'The luminous wish-jewel lights the path of peace; the golden pewter staff shakes open every gate of sorrow.',
      },
    ],
    teachings: [
      {
        themes: ['ancestor', 'loss', 'deceased', 'pet', 'remembrance', 'darkness', 'mourning', 'default'],
        sutraSource: 'Kṣitigarbha Bodhisattva Pūrvapraṇidhāna Sūtra Ch. 7 (CBETA T0412)',
        citation: '“Every wholesome deed dedicated with sincere gratitude becomes a lamp upon the path of both the departed and the living.” — Earth Store Sutra',
        spokenWisdom:
          'Love does not vanish when a life changes form; when transformed into gratitude and wholesome action, grief becomes a golden lantern upon this quiet subterranean river. Those you cherish—ancestors, dear friends, faithful companions—are honored whenever kindness lives on through your hands.',
        guidedPractice:
          'Call to mind the face or memory of the one you honor. Breathe in gratitude for the warmth they brought into the world; breathe out, sending a golden lantern of peace upon their onward journey.',
      },
    ],
    singleOffering: {
      name: 'Cavern River Memorial Lantern',
      chineseName: '報恩超薦河燈',
      priceUsd: 6,
      visualType: 'lotus_lamp',
      description: 'Release a warm golden lantern down the subterranean Bodhi-root river in loving memory of ancestors, loved ones, or beloved pets.',
    },
    persistentOffering: {
      name: 'Cintamani Wish-Jewel Memorial Plaque',
      chineseName: '地藏超薦蓮位',
      priceUsd: 26,
      durationDays: 30,
    },
    basePractitioners: 215,
  },
  {
    id: 'samantabhadra',
    number: 7,
    ring: 'inner',
    angleDeg: 300,
    name: 'Samantabhadra Bodhisattva',
    chineseName: '大行普賢菩薩',
    sanskritOrLineageName: 'Samantabhadra · Universal Worthy',
    sanctuaryTitle: 'Emei Sea-of-Clouds Golden Summit',
    lineage: 'Mahayana · Avatamsaka Ten Great Vows',
    intention: 'Awakening',
    archetype: 'cloud_summit',
    architectureLore:
      'Carved white-alabaster and gilded-bronze pavilions cantilevered off a sheer summit cliff jutting above a sunlit ocean of rolling clouds, crowned by a natural iridescent circular Buddha’s Halo in the mist.',
    palette: {
      skyTop: '#1a2436',
      skyHorizon: '#c49655',
      fogColor: '#695843',
      waterColor: '#292d36',
      primaryStone: '#dcd7ce',
      deityMaterial: '#deb364',
      auraGlow: '#ffe29e',
      accentHex: '#e3ba6d',
    },
    audioProfile: { fundamentalHz: 147.85, mode: 'chinese_chant' },
    mantraChant: 'Namo Great Conduct Samantabhadra · 南無大行普賢菩薩',
    liturgyTitle: 'Ten Great Vows of Samantabhadra · 普賢行願品',
    sutraLines: [
      {
        original: '一者禮敬諸佛 二者稱讚如來 三者廣修供養 四者懺悔業障',
        phonetic: 'Yī zhě lǐ jìng zhū fó, èr zhě chēng zàn rú lái, sān zhě guǎng xiū gōng yǎng, sì zhě chàn huǐ yè zhàng',
        translation: 'First, to respect all Buddhas; second, to praise Awakened Nature; third, to practice generous offerings; fourth, to renew and purify conduct.',
      },
      {
        original: '虛空界盡 眾生界盡 我此行願 無有窮盡',
        phonetic: 'Xū kōng jiè jìn, zhòng shēng jiè jìn, wǒ cǐ xíng yuàn, wú yǒu qióng jìn',
        translation: 'Even should space itself end, my vows of compassionate action shall never know exhaustion.',
      },
    ],
    teachings: [
      {
        themes: ['discipline', 'perseverance', 'action', 'tired', 'burnout', 'vow', 'default'],
        sutraSource: 'Avataṃsaka Sūtra Ch. 40 — Bhadracarī-praṇidhāna (CBETA T0293)',
        citation: '“Insight without steady, compassionate action is a lamp unpainted with oil; vow and practice together illuminate the ten directions.” — Avataṃsaka Ch. 40',
        spokenWisdom:
          'Above Mount Emei’s storms, the Golden Summit stands unshaken in sunlight. Noble aspirations mature not through sudden bursts of exhaustion, but through patient, joyful consistency—showing up day after day with respect for every being you meet.',
        guidedPractice:
          'Take three expansive summit breaths. Silently affirm one steady commitment you will honor today with patience rather than haste.',
      },
    ],
    singleOffering: {
      name: 'Ten-Vows Cloud Canopy Lamp',
      chineseName: '十大願王寶蓋燈',
      priceUsd: 6,
      visualType: 'lotus_lamp',
      description: 'Kindle a radiant summit beacon dedicating steady perseverance and virtuous action.',
    },
    persistentOffering: {
      name: 'Golden Summit Halo Beacon',
      chineseName: '峨眉金頂福慧燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 142,
  },
  {
    id: 'tara',
    number: 8,
    ring: 'outer',
    angleDeg: 30,
    name: 'Green & White Tara',
    chineseName: '聖救度佛母（綠度母・白度母）',
    sanskritOrLineageName: 'Ārya Śyāmatārā & Sitatārā',
    sanctuaryTitle: 'Himalayan Turquoise Sky-Lakes & Meadows',
    lineage: 'Vajrayana · Twenty-One Taras',
    intention: 'Compassion',
    archetype: 'turquoise_lakes',
    architectureLore:
      'Suspended glacial turquoise mirror-lakes spilling into clouds, bordered by Himalayan wildflower and snow-lotus cliffs, carved stone chortens, and fluttering Lungta Wind-Horse silk prayer flags.',
    palette: {
      skyTop: '#0d222b',
      skyHorizon: '#2f6e73',
      fogColor: '#1d454a',
      waterColor: '#124e52',
      primaryStone: '#9ba6a5',
      deityMaterial: '#3ba386',
      auraGlow: '#6be3be',
      accentHex: '#52c7a3',
    },
    audioProfile: { fundamentalHz: 162.0, mode: 'tibetan_horn' },
    mantraChant: 'Om Tare Tuttare Ture Svaha · 嗡 達列 都達列 都列 梭哈',
    liturgyTitle: 'Homage to the Twenty-One Taras · 二十一度母禮讚文',
    sutraLines: [
      {
        original: '嗡 達列 都達列 都列 梭哈',
        phonetic: 'Oṃ Tāre Tuttāre Ture Svāhā',
        translation: 'Homage to the Swift Liberator who frees from outer danger, inner fear, and ultimate delusion!',
      },
      {
        original: '敬禮速疾無畏母 目如剎那電光照 三界怙主蓮華面 花蕊綻放從淚生',
        phonetic: 'Namah Tāre Ture Vīre, kṣaṇadyuti-nibhekṣaṇe, trailokya-nātha-vaktrābja-vikasat-kesarodbhave',
        translation: 'Homage to Tara, swift and fearless, eyes bright as a flash of mountain lightning, born from the compassionate lotus tears of Avalokiteshvara!',
      },
    ],
    teachings: [
      {
        themes: ['fear', 'anxiety', 'travel', 'protection', 'courage', 'urgent', 'default'],
        sutraSource: 'Namastāre Ekaviṃśati-stotra (Praises to the Twenty-One Taras, 84000 Toh 438)',
        citation: '“With right leg extended ready to spring into compassionate action, she dispels the eight great fears as swiftly as wind clears mountain mist.” — Tārā Tantra',
        spokenWisdom:
          'Notice my posture upon this lotus: one foot remains folded in meditative stillness, while the other already steps forward into the world. Courage is not the absence of trembling—it is stillness moving swiftly in service of kindness. Let the mountain wind carry your fear away.',
        guidedPractice:
          'Inhale fresh Himalayan sky-wind into your belly; exhale with a soft sigh while repeating mentally “Om Tare Tuttare Ture Svaha”, feeling grounded and protected.',
      },
    ],
    singleOffering: {
      name: 'Lungta Wind-Horse Silk Prayer Flag',
      chineseName: '風馬祈福經幡',
      priceUsd: 5,
      visualType: 'prayer_flag',
      description: 'String an inscribed silk Wind-Horse banner across the sky-lake cliffs so every gust carries your blessing.',
    },
    persistentOffering: {
      name: '21-Tara Turquoise Butter-Lamp Wheel',
      chineseName: '度母松石酥油燈輪',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 198,
  },
  {
    id: 'maitreya_guardians',
    number: 9,
    ring: 'outer',
    angleDeg: 90,
    name: 'Maitreya & Dharma Guardians',
    chineseName: '彌勒菩薩・韋馱與伽藍護法',
    sanskritOrLineageName: 'Maitreya · Skanda & Saṅghārāma',
    sanctuaryTitle: 'Banyan Cloud-Gate & Harmony Sanctuary',
    lineage: 'Mahayana · Loving-Kindness & Sangha Protection',
    intention: 'Peace',
    archetype: 'banyan_gate',
    architectureLore:
      'A sunlit threshold sanctuary woven through colossal living banyan aerial root-bridges, lotus courtyards, and towering bronze-and-lacquer guardian bastions rising from morning mist.',
    palette: {
      skyTop: '#1c241d',
      skyHorizon: '#8a7343',
      fogColor: '#453e2e',
      waterColor: '#1e261f',
      primaryStone: '#4a4339',
      deityMaterial: '#d9a752',
      auraGlow: '#f2cf7e',
      accentHex: '#d6a954',
    },
    audioProfile: { fundamentalHz: 152.0, mode: 'chinese_chant' },
    mantraChant: 'Namo Maitreya Bodhisattva · 南無當來下生彌勒尊佛',
    liturgyTitle: 'Maitrī Loving-Kindness & Guardian Praise · 慈心護法讚',
    sutraLines: [
      {
        original: '大肚能容 容天下難容之事 開口便笑 笑世間可笑之人',
        phonetic: 'Dà dù néng róng, róng tiān xià nán róng zhī shì; kāi kǒu biàn xiào, xiào shì jiān kě xiào zhī rén',
        translation: 'A spacious heart embraces even what the world finds hard to forgive; an open smile lightens the heaviest knots of pride.',
      },
      {
        original: '韋馱天將 菩薩化身 擁護佛法誓弘深',
        phonetic: 'Wéi Tuó tiān jiàng, pú sà huà shēn, yōng hù fó fǎ shì hóng shēn',
        translation: 'Celestial General Skanda, manifestation of Bodhisattva vow, steadfastly safeguarding the Dharma and peaceful community.',
      },
    ],
    teachings: [
      {
        themes: ['joy', 'anger', 'conflict', 'harmony', 'business', 'household', 'default'],
        sutraSource: 'Maitreya-vyākaraṇa & Fo Guang Four Givings (Giving Joy, Confidence, Hope, Convenience)',
        citation: '“Where patience and generous goodwill guard the threshold, prosperity and harmony naturally dwell.” — Humanistic Dharma',
        spokenWisdom:
          'Under these ancient banyan arches, Maitreya welcomes all with joyful spaciousness while Skanda and Sangharama stand firm behind him. True strength pairs a warm, forgiving heart at the front gate with unshakable ethical integrity at the back.',
        guidedPractice:
          'Allow the corners of your mouth to soften into a faint, genuine half-smile. Breathe in spaciousness; breathe out goodwill toward someone who tested your patience recently.',
      },
    ],
    singleOffering: {
      name: 'Auspicious Banyan Harmony Lamp',
      chineseName: '歡喜護法吉祥燈',
      priceUsd: 4,
      visualType: 'lotus_lamp',
      description: 'Offer a joyful dawn lamp at the Banyan Cloud-Gate for household harmony, new beginnings, and ethical livelihood.',
    },
    persistentOffering: {
      name: 'Sangharama Harmony & Prosperity Plaque',
      chineseName: '伽藍護法福慧牌位',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 156,
  },
  {
    id: 'acala',
    number: 10,
    ring: 'outer',
    angleDeg: 150,
    name: 'Acala (Fudō Myōō)',
    chineseName: '不動明王',
    sanskritOrLineageName: 'Acalanātha · Immovable Wisdom King',
    sanctuaryTitle: 'Volcanic Obsidian & Sacred Goma Fire Gorge',
    lineage: 'Shingon & Vajrayana · Wisdom-Fire Homa',
    intention: 'Obstacle-Clearing',
    archetype: 'fire_gorge',
    conceptImage: '/realms/acala_fire.jpg',
    architectureLore:
      'A rain-slicked black basalt and obsidian canyon cleft by white waterfalls at night, with hinoki-timber cliffside walkways surrounding an octagonal stone Gomadan Fire Hearth sending vortices of golden embers skyward.',
    palette: {
      skyTop: '#0b0d12',
      skyHorizon: '#3d1c12',
      fogColor: '#1c1514',
      waterColor: '#0c0e12',
      primaryStone: '#1d1e21',
      deityMaterial: '#332f2c',
      auraGlow: '#ff7b29',
      accentHex: '#e86f2c',
    },
    audioProfile: { fundamentalHz: 98.0, mode: 'goma_taiko' },
    mantraChant: 'Nōmaku Sanmanda Bazaradan Sendan Makaroshada Sowataya Untarata Kanman',
    liturgyTitle: 'Sacred Fudō Goma Wisdom-Fire Rite · 不動明王護摩火供儀軌',
    sutraLines: [
      {
        original: 'ノウマク サンマンダ バザラダン センダ マカロシャダ ソワタヤ ウンタラタ カンマン',
        phonetic: 'Namaḥ samanta-vajrāṇāṃ caṇḍa-mahāroṣaṇa sphoṭaya hūṃ traṭ hāṃ māṃ',
        translation: 'Homage to the all-pervading金刚 Vajras! O fierce compassionate Immovable One, shatter delusion and burn away all hindrances!',
      },
      {
        original: '見我身者發菩提心 聞我名者斷惡修善 聽我說者得大智慧',
        phonetic: 'Jiàn wǒ shēn zhě fā pú tí xīn, wén wǒ míng zhě duàn è xiū shàn, tīng wǒ shuō zhě dé dà zhì huì',
        translation: 'May those who behold my form awaken resolve; may those who hear my name sever harm and cultivate good; may those who heed this teaching attain great wisdom.',
      },
    ],
    teachings: [
      {
        themes: ['obstacle', 'habit', 'addiction', 'procrastination', 'fear', 'strength', 'misfortune', 'default'],
        sutraSource: 'Mahāvairocana Sūtra — Outer & Inner Homa Chapter (CBETA T0848)',
        citation: '“Just as roaring fire consumes dry kindling without residue, the inner Homa of awakened resolve consumes karmic hindrances into pure light.” — Mahāvairocana Sūtra',
        spokenWisdom:
          'Do not mistake my fierce gaze for anger; it is the fierce love of a parent refusing to let you sink into despair. Cast your hesitation, old habits, and self-doubt like dry cedar sticks directly into this hearth. Seated upon black bedrock amid waterfalls and fire, discover what in you cannot be shaken.',
        guidedPractice:
          'Ground your feet firmly. Inhale resolute strength from the bedrock; as you exhale, visualize casting one stubborn obstacle into the Goma flame and watching it transform into golden sparks.',
      },
    ],
    singleOffering: {
      name: 'Inscribed Cedar Gomagi Fire Stick',
      chineseName: '祈願護摩木',
      priceUsd: 5,
      visualType: 'gomagi_stick',
      description: 'Inscribe your name and obstacle-clearing wish on a sacred cedar stick and cast it into the roaring Goma wisdom-flames.',
    },
    persistentOffering: {
      name: 'Immovable Sword-Flame Pillar',
      chineseName: '不動息災護摩寶柱',
      priceUsd: 28,
      durationDays: 30,
    },
    basePractitioners: 276,
  },
  {
    id: 'guru_rinpoche',
    number: 11,
    ring: 'outer',
    angleDeg: 210,
    name: 'Guru Rinpoche (Padmasambhava)',
    chineseName: '蓮花生大士',
    sanskritOrLineageName: 'Padmasambhava · Lotus-Born Master',
    sanctuaryTitle: 'Zangdok Palri Copper-Colored Mountain',
    lineage: 'Tibetan Vajrayana · Nyingma Pure Land',
    intention: 'Obstacle-Clearing',
    archetype: 'copper_mountain',
    architectureLore:
      'A monumental copper-veined red-rock peak rising out of a ruby lotus lake, crowned by a three-tiered Himalayan celestial palace wreathed in warm five-colored rainbow clouds.',
    palette: {
      skyTop: '#1c1214',
      skyHorizon: '#8c4430',
      fogColor: '#4a261d',
      waterColor: '#261210',
      primaryStone: '#6b3626',
      deityMaterial: '#c97240',
      auraGlow: '#f5aa64',
      accentHex: '#d9824c',
    },
    audioProfile: { fundamentalHz: 108.0, mode: 'tibetan_horn' },
    mantraChant: 'Om Ah Hum Vajra Guru Padma Siddhi Hum',
    liturgyTitle: 'Seven-Line Prayer & Vajra Guru Chant · 蓮師七句祈請文',
    sutraLines: [
      {
        original: '吽 鄔金剎土西北隅 蓮莖花胚勝妙座 稀有殊勝成就者 世稱名號蓮花生',
        phonetic: 'Hūṃ! Orgyen yul gyi nubjang tsam, pema gesar dongpo la, yatsen chok gi ngödrub nyé, pema jungné zhé su drak',
        translation: 'Hūṃ! In the northwest of Oddiyana, resting upon the heart of a blooming lotus, wondrously accomplished Lotus-Born Master, we invoke your blessing!',
      },
      {
        original: '嗡 阿 吽 班雜 咕嚕 貝瑪 悉地 吽',
        phonetic: 'Oṃ Āḥ Hūṃ Vajra Guru Padma Siddhi Hūṃ',
        translation: 'Body, speech, and mind of diamond clarity, Lotus Master, bestow ordinary and supreme realization!',
      },
    ],
    teachings: [
      {
        themes: ['transformation', 'adversity', 'crisis', 'spiritual', 'devotion', 'default'],
        sutraSource: 'Lamrim Yeshe Nyingpo & Seven-Line Prayer Commentary',
        citation: '“The lotus does not bloom on dry marble; it draws its fragrance directly from deep mud.” — Padmasambhava Tradition',
        spokenWisdom:
          'Padmasambhava means Lotus-Born—awakening right within the mud of difficult times rather than fleeing elsewhere. Whatever turbulent emotion or outer upheaval confronts you today can become the very fuel of realization when met with spacious, uncontrived awareness.',
        guidedPractice:
          'Rest attention effortlessly at the heart center. Breathe in “Om” at the brow, “Ah” at the throat, and exhale “Hum” into warm, open awareness.',
      },
    ],
    singleOffering: {
      name: 'Himalayan Golden Butter Lamp & Kata',
      chineseName: '蓮師薈供酥油燈',
      priceUsd: 6,
      visualType: 'lotus_lamp',
      description: 'Kindle a golden Himalayan butter lamp at Zangdok Palri for spiritual protection and transformation.',
    },
    persistentOffering: {
      name: '108 Copper-Mountain Butter Lamps',
      chineseName: '銅色吉祥山百八酥油燈',
      priceUsd: 32,
      durationDays: 30,
    },
    basePractitioners: 167,
  },
  {
    id: 'vairocana',
    number: 12,
    ring: 'outer',
    angleDeg: 270,
    name: 'Vairocana Buddha',
    chineseName: '毗盧遮那佛（大日如來）',
    sanskritOrLineageName: 'Mahāvairocana · Cosmic Illuminator',
    sanctuaryTitle: 'Avatamsaka Cosmic Starlight & Indra’s Net',
    lineage: 'Huayan & Esoteric · Flower Ornament Sutra',
    intention: 'Wisdom',
    archetype: 'cosmic_indras_net',
    architectureLore:
      'A carved black-meteorite lotus platform suspended inside a starry abyss woven with Indra’s Net—an astronomical lattice of crystalline water-pearls where every pearl reflects every other practitioner’s light.',
    palette: {
      skyTop: '#06080f',
      skyHorizon: '#162033',
      fogColor: '#0c121f',
      waterColor: '#070a12',
      primaryStone: '#1e2430',
      deityMaterial: '#e8d399',
      auraGlow: '#fff0c2',
      accentHex: '#e3ca88',
    },
    audioProfile: { fundamentalHz: 126.22, mode: 'healing_bowl' },
    mantraChant: 'Om Amogha Vairocana Mahamudra Mani Padma Jvala Pravartaya Hum',
    liturgyTitle: 'Avatamsaka Ocean-Seal Samadhi Hymn · 華嚴海印三昧讚',
    sutraLines: [
      {
        original: '一即一切 一切即一 一微塵中含十方 一切塵中亦如是',
        phonetic: 'Yī jí yī qiè, yī qiè jí yī; yī wēi chén zhōng hán shí fāng, yī qiè chén zhōng yì rú shì',
        translation: 'One is all and all is one; within a single mote of stardust dwell the ten directions, and so it is within every jewel of Indra’s Net.',
      },
      {
        original: '若人欲了知 三世一切佛 應觀法界性 一切唯心造',
        phonetic: 'Ruò rén yù liǎo zhī, sān shì yī qiè fó, yīng guān fǎ jiè xìng, yī qiè wéi xīn zào',
        translation: 'If one wishes to understand all Buddhas of past, present, and future, contemplate the nature of the cosmos: all worlds are woven by mind.',
      },
    ],
    teachings: [
      {
        themes: ['unity', 'world peace', 'isolation', 'connection', 'meaning', 'cosmos', 'default'],
        sutraSource: 'Buddhāvataṃsaka Sūtra (Flower Ornament Sutra Ch. 19, CBETA T0279)',
        citation: '“In the heaven of Indra stretches a wondrous net of pearls: look into any single pearl and every other jewel across infinity shines reflected within it.” — Avataṃsaka Tradition',
        spokenWisdom:
          'You have never stood separate from the universe. Every quiet bow, every moment of restraint from harm, every lamp lit here brightens every other pearl across Indra’s Net. When you heal one corner of your own heart, the whole Dharmadhatu shimmers.',
        guidedPractice:
          'Gaze at the suspended crystal pearls. Inhale, feeling supported by thousands of fellow practitioners worldwide; exhale, radiating quiet peace back into every direction of space.',
      },
    ],
    singleOffering: {
      name: 'Indra’s Net Star-Pearl',
      chineseName: '因陀羅網摩尼寶珠',
      priceUsd: 6,
      visualType: 'star_pearl',
      description: 'Suspend an inscribed crystal star-pearl in the cosmic lattice dedicated to universal harmony and peace.',
    },
    persistentOffering: {
      name: 'Dharmadhatu Constellation Beacon',
      chineseName: '華藏世界常明寶星',
      priceUsd: 28,
      durationDays: 30,
    },
    basePractitioners: 153,
  },
  {
    id: 'theravada_forest',
    number: 13,
    ring: 'outer',
    angleDeg: 330,
    name: 'Forest Monastery Buddha',
    chineseName: '南傳森林禪林（金佛・玉臥佛）',
    sanskritOrLineageName: 'Gotama Buddha · Araññavāsī Tradition',
    sanctuaryTitle: 'Moonlit Bamboo, Banyan & Teak Vihara',
    lineage: 'Theravada Forest · Pali Nikayas',
    intention: 'Peace',
    archetype: 'forest_vihara',
    architectureLore:
      'An open-air hand-carved weathered teak Sala and white-jade reclining sanctuary nestled inside a moonlit tropical forest of ancient banyans, swaying bamboo, fireflies, and quiet lotus streams.',
    palette: {
      skyTop: '#0b1412',
      skyHorizon: '#1f382d',
      fogColor: '#13241d',
      waterColor: '#0c1a15',
      primaryStone: '#3d3024',
      deityMaterial: '#d9ad55',
      auraGlow: '#e8d18e',
      accentHex: '#c9a453',
    },
    audioProfile: { fundamentalHz: 132.0, mode: 'forest_pali' },
    mantraChant: 'Namo Tassa Bhagavato Arahato Sammāsambuddhassa',
    liturgyTitle: 'Karaṇīya Mettā Sutta (Loving-Kindness) · 慈經巴利誦',
    sutraLines: [
      {
        original: 'Namo tassa bhagavato arahato sammāsambuddhassa',
        phonetic: 'Na-mo tas-sa bha-ga-va-to a-ra-ha-to sam-mā-sam-bud-dhas-sa',
        translation: 'Homage to the Blessed One, the Worthy One, the Fully Self-Awakened One.',
      },
      {
        original: 'Sukhino vā khemino hontu, sabbe sattā bhavantu sukhitattā',
        phonetic: 'Su-khi-no vā khe-mi-no hon-tu, sab-be sat-tā bha-van-tu su-khi-tat-tā',
        translation: 'May all beings be happy and secure; may all beings inwardly dwell at ease.',
      },
    ],
    teachings: [
      {
        themes: ['mindfulness', 'breath', 'simplicity', 'restless', 'meditation', 'calm', 'default'],
        sutraSource: 'Karaṇīya Mettā Sutta (Sutta Nipāta 1.8) & Ānāpānasati Sutta (MN 118)',
        citation: '“Just as a mother would protect her only child with her life, even so toward all beings cultivate a boundless heart.” — Sn 1.8',
        spokenWisdom:
          'Here in the forest sanctuary there are no ornate walls between mind and nature—only breath, rustling bamboo, and this present moment. Do not chase yesterday’s regrets or tomorrow’s plans. Know the long breath as long, the short breath as short, and let simplicity be enough.',
        guidedPractice:
          'Follow three natural breaths at the tip of the nostrils without altering them. On each out-breath, silently wish: “Sabbe sattā sukhitā hontu — May all beings be well.”',
      },
    ],
    singleOffering: {
      name: 'Dawn Alms Bowl & Jasmine Puja',
      chineseName: '森林茉莉花香供養',
      priceUsd: 4,
      visualType: 'lotus_lamp',
      description: 'Place a fragrant jasmine oil lamp along the forest lotus stream in the spirit of pure Dana.',
    },
    persistentOffering: {
      name: 'Sacred Forest Bodhi & Kathina Dana',
      chineseName: '護持森林菩提常明燈',
      priceUsd: 20,
      durationDays: 30,
    },
    basePractitioners: 209,
  },
  {
    id: 'heavenly_kings_gate',
    number: 0,
    ring: 'entrance',
    angleDeg: 0,
    name: 'Four Heavenly Kings — Grand Entrance Gate',
    chineseName: '四大天王・天王山門',
    sanskritOrLineageName: 'Catummahārājika · Guardians of the Four Directions',
    sanctuaryTitle: 'Celestial Mountain Threshold & Maitreya Archway',
    lineage: 'Pan-Buddhist · Fo Guang Tianwang Entrance Hall',
    intention: 'Peace',
    archetype: 'heavenly_kings_gate',
    architectureLore:
      'The monumental cloud-sea threshold gatehouse of Dharmadhatu guarded on four carved basalt bastions by East (Dhṛtarāṣṭra, Pipa), South (Virūḍhaka, Sword), West (Virūpākṣa, Cloud Dragon), and North (Vaiśravaṇa, Jewel Pagoda), opening to joyful Maitreya.',
    palette: {
      skyTop: '#19212e',
      skyHorizon: '#a88450',
      fogColor: '#4c4438',
      waterColor: '#1b2029',
      primaryStone: '#383634',
      deityMaterial: '#b88d48',
      auraGlow: '#f2cf7e',
      accentHex: '#d4a652',
    },
    audioProfile: { fundamentalHz: 136.1, mode: 'chinese_chant' },
    mantraChant: '風調雨順 國泰民安 · Harmonious Wind, Timely Rain & World Peace',
    liturgyTitle: 'Guardian Praise & Gate Threshold Blessing · 護法讚',
    sutraLines: [
      {
        original: '風調雨順 國泰民安 四大天王護道場',
        phonetic: 'Fēng tiáo yǔ shùn, guó tài mín ān, sì dà tiān wáng hù dào chǎng',
        translation: 'May winds be harmonious and rains timely; may the Four Heavenly Kings guard all lands and practitioners in peace.',
      },
    ],
    teachings: [
      {
        themes: ['travel', 'peace', 'protection', 'welcome', 'begin', 'default'],
        sutraSource: 'Suvarṇaprabhāsa Sūtra (Golden Light Sutra — Four Great Kings Chapter, CBETA T0665)',
        citation: '“Where harmony, ethical conduct, and compassion are honored, the Four Great Kings shield every horizon.” — Golden Light Sutra',
        spokenWisdom:
          'Pause at the Celestial Mountain Gate before entering the inner worlds. Tune your heart like Dhṛtarāṣṭra’s lute—neither strung too tight with anxiety nor too slack with neglect—and cross this bridge in peace.',
        guidedPractice:
          'Take one deep threshold breath, leaving worldly rush behind the cloud-gate as you step into the Lotus-Mandala.',
      },
    ],
    singleOffering: {
      name: 'Four-Directions Peace & Weather-Harmony Lantern',
      chineseName: '風調雨順平安燈',
      priceUsd: 5,
      visualType: 'lotus_lamp',
      description: 'Light a threshold peace lantern at the Four Heavenly Kings Gate for safe travels, household stability, and world harmony.',
    },
    persistentOffering: {
      name: 'Tianwang Four-Seasons Guardian Banner',
      chineseName: '四大天王護法吉祥燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 512,
  },
  {
    id: 'jambhala_wealth',
    number: 14,
    ring: 'halo',
    angleDeg: 0,
    name: 'Yellow Jambhala & Vaiśravaṇa (God of Wealth)',
    chineseName: '黃財神・財寶天王',
    sanskritOrLineageName: 'Dzambhala & Vaiśravaṇa · Sovereign of Ethical Abundance',
    sanctuaryTitle: 'Golden Waterfall Jewel Treasury',
    lineage: 'Vajrayana & Mahayana · Ethical Abundance & Dana',
    intention: 'Abundance',
    archetype: 'wealth_waterfalls',
    architectureLore:
      'Sunlit amber-gold terraced waterfalls cascading over carved emerald-jade lotus basins and cliffside pavilions where devotees pour luminous water offerings to awaken generosity and ethical flow.',
    palette: {
      skyTop: '#241b0e',
      skyHorizon: '#cc943b',
      fogColor: '#59421d',
      waterColor: '#174742',
      primaryStone: '#4a3d2a',
      deityMaterial: '#e8b343',
      auraGlow: '#ffe07d',
      accentHex: '#e6b245',
    },
    audioProfile: { fundamentalHz: 144.0, mode: 'tibetan_horn' },
    mantraChant: 'Om Jambhala Jalendraye Svaha · 嗡 藏巴拉 札楞札耶 梭哈',
    liturgyTitle: 'Yellow Jambhala Water-Offering Puja · 黃財神水供儀軌',
    sutraLines: [
      {
        original: '嗡 藏巴拉 札楞札耶 梭哈',
        phonetic: 'Oṃ Jambhala Jalendrāye Svāhā',
        translation: 'Homage to Jambhala, Lord of Flowing Waters and Ethical Abundance—may scarcity vanish and generosity flourish!',
      },
    ],
    teachings: [
      {
        themes: ['wealth', 'money', 'business', 'career', 'scarcity', 'generosity', 'abundance', 'default'],
        sutraSource: 'Ārya Jambhala-jalendra-yathālabdha-kalpa & Bodhisattva Perfection of Dāna',
        citation: '“True wealth is a flowing mountain river, never a stagnant pool; it grows when earned with integrity and shared with generosity.” — Jambhala Tradition',
        spokenWisdom:
          'Look upon these golden waterfalls: water stays sweet only because it keeps flowing outward. Seek honest livelihood not out of fearful hoarding, but so you may care well for your loved ones and lift others out of hardship.',
        guidedPractice:
          'Visualize pouring clear golden water over the altar while affirming one generous act—of time, kindness, or resources—you will share this week.',
      },
    ],
    singleOffering: {
      name: 'Jambhala Water-Pouring Jewel Bowl',
      chineseName: '黃財神招財水供',
      priceUsd: 6,
      visualType: 'crystal_bowl',
      description: 'Pour luminous nectar water into the emerald lotus terrace for honest livelihood, career flow, and freedom from scarcity.',
    },
    persistentOffering: {
      name: 'Five-Directions Wealth Treasury Lamp',
      chineseName: '五路財神福德常明燈',
      priceUsd: 28,
      durationDays: 30,
    },
    basePractitioners: 446,
  },
  {
    id: 'vajrasattva',
    number: 15,
    ring: 'halo',
    angleDeg: 45,
    name: 'Vajrasattva',
    chineseName: '金剛薩埵',
    sanskritOrLineageName: 'Vajrasattva · Diamond Being of Purification',
    sanctuaryTitle: 'Diamond-Ice Purification Glacier & Silver Springs',
    lineage: 'Vajrayana · Hundred-Syllable Purification',
    intention: 'Purification',
    archetype: 'diamond_glacier',
    architectureLore:
      'A serene cathedral glacier gorge of translucent diamond-blue ice arches, carved white-marble stupas, and steaming silver purification springs bathed in crystal dawn light.',
    palette: {
      skyTop: '#162436',
      skyHorizon: '#b9d4e8',
      fogColor: '#6f8ea6',
      waterColor: '#1d364a',
      primaryStone: '#dce6ed',
      deityMaterial: '#f5f9fc',
      auraGlow: '#e8f6ff',
      accentHex: '#a8d5f0',
    },
    audioProfile: { fundamentalHz: 180.0, mode: 'healing_bowl' },
    mantraChant: 'Om Benza Sato Hum · 嗡 班雜薩埵 吽',
    liturgyTitle: 'Hundred-Syllable Mantra of Purification · 金剛薩埵百字明咒',
    sutraLines: [
      {
        original: '嗡 班雜薩埵 吽',
        phonetic: 'Oṃ Vajrasattva Hūṃ',
        translation: 'Diamond clarity of unstained awareness—purify past regret and restore luminous wholeness!',
      },
    ],
    teachings: [
      {
        themes: ['guilt', 'regret', 'mistake', 'forgive', 'fresh start', 'cleanse', 'default'],
        sutraSource: 'Four Opponent Powers of Purification (Catur-dharma-nirdeśa Sūtra, 84000 Toh 249)',
        citation: '“Past errors are not carved in eternal stone; met with honest regret, resolve to mend, and compassionate action, they dissolve like frost in morning sun.” — Purification Sūtra',
        spokenWisdom:
          'Guilt that paralyzes heals no one; honest remorse paired with a clear resolve to act better sets you free. Let the pure silver nectar of this glacier wash away old shame so you may begin anew today.',
        guidedPractice:
          'Inhale bright white clarity at the crown; exhale grey smoke of old regret, resolving gently to walk cleaner from this breath onward.',
      },
    ],
    singleOffering: {
      name: '100-Syllable Crystal Nectar Vial',
      chineseName: '百字明淨化甘露瓶',
      priceUsd: 5,
      visualType: 'dew_vase',
      description: 'Offer a crystal purification vial for releasing regret, repairing relationships, and beginning anew.',
    },
    persistentOffering: {
      name: 'Diamond Clarity Purification Lamp',
      chineseName: '金剛薩埵淨業光明燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 231,
  },
  {
    id: 'mahasthamaprapta',
    number: 16,
    ring: 'halo',
    angleDeg: 90,
    name: 'Mahasthamaprapta Bodhisattva',
    chineseName: '大勢至菩薩',
    sanskritOrLineageName: 'Mahāsthāmaprāpta · Arrival of Great Strength',
    sanctuaryTitle: 'Starlit Pure Land Bell-Tower',
    lineage: 'Pure Land · Three Saints of the West (西方三聖)',
    intention: 'Wisdom',
    archetype: 'starlit_belltower',
    architectureLore:
      'A soaring cantilevered timber-and-silver bell tower rising from a moonlit indigo lotus lake, where a colossal engraved bronze Dharma bell sends ripples of golden starlight across the water.',
    palette: {
      skyTop: '#070e1c',
      skyHorizon: '#233b66',
      fogColor: '#152542',
      waterColor: '#091426',
      primaryStone: '#2c3547',
      deityMaterial: '#deb45b',
      auraGlow: '#ffe08a',
      accentHex: '#d9b25f',
    },
    audioProfile: { fundamentalHz: 136.1, mode: 'pure_land' },
    mantraChant: 'Namo Mahasthamaprapta Bodhisattva · 南無大勢至菩薩',
    liturgyTitle: 'Chapter on Perfect Realization via Buddha-Mindfulness · 大勢至菩薩念佛圓通章',
    sutraLines: [
      {
        original: '都攝六根 淨念相繼 得三摩地 斯為第一',
        phonetic: 'Dū shè liù gēn, jìng niàn xiāng jì, dé sān mó dì, sī wéi dì yī',
        translation: 'Gather in the six senses and let pure, clear mindfulness flow unbroken—this is the foremost gateway to deep stillness.',
      },
    ],
    teachings: [
      {
        themes: ['focus', 'distraction', 'strength', 'resilience', 'mindfulness', 'default'],
        sutraSource: 'Śūraṅgama Sūtra — Mahāsthāmaprāpta’s Chapter (CBETA T0945)',
        citation: '“Gathering scattered senses into one continuous thread of clear awareness awakens unshakable inner strength.” — Śūraṅgama Sūtra',
        spokenWisdom:
          'When attention scatters across a hundred screens and worries, the spirit grows exhausted. Hear this single starlit bell across the quiet lake—gather your senses home to one steady anchor.',
        guidedPractice:
          'Listen to one complete ring of the bell from strike to silence, keeping awareness undivided until the last vibration fades.',
      },
    ],
    singleOffering: {
      name: 'Starlit Wisdom-Light Lotus Lamp',
      chineseName: '大勢至智慧蓮燈',
      priceUsd: 5,
      visualType: 'lotus_lamp',
      description: 'Place a starlight lotus lamp beneath the Pure Land Bell-Tower for unwavering focus and inner strength.',
    },
    persistentOffering: {
      name: 'Three-Saints Pure Land Beacon',
      chineseName: '西方三聖常明慧燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 188,
  },
  {
    id: 'cundi',
    number: 17,
    ring: 'halo',
    angleDeg: 135,
    name: 'Cundi Bodhisattva',
    chineseName: '準提菩薩（七俱胝佛母）',
    sanskritOrLineageName: 'Cundī Bhagavatī · Eighteen-Armed Mother of Buddhas',
    sanctuaryTitle: 'Eighteen-Mirror Moon-Lake Floating Pavilion',
    lineage: 'Mahayana & Esoteric · Cundi Dharani',
    intention: 'Awakening',
    archetype: 'cundi_mirror_lake',
    architectureLore:
      'A circular white-jade and dark-timber Song pavilion floating on a glass-still misty lake beneath a colossal full moon, encircled by eighteen hovering antique-bronze sacred mirrors.',
    palette: {
      skyTop: '#0b1421',
      skyHorizon: '#39526b',
      fogColor: '#213345',
      waterColor: '#0c1824',
      primaryStone: '#cfd6dc',
      deityMaterial: '#e8c47d',
      auraGlow: '#fff0c4',
      accentHex: '#e0be79',
    },
    audioProfile: { fundamentalHz: 164.0, mode: 'ocean_compassion' },
    mantraChant: 'Om Cale Cule Cundi Svaha · 嗡 折隸 主隸 準提 梭哈',
    liturgyTitle: 'Cundi Dharani Sutra · 佛說七俱胝佛母心大準提陀羅尼經',
    sutraLines: [
      {
        original: '稽首皈依蘇悉帝 頭面頂禮七俱胝 我今稱讚大準提 惟願慈悲垂加護',
        phonetic: 'Qǐ shǒu guī yī sū xī dì, tóu miàn dǐng lǐ qī jù zhī, wǒ jīn chēng zàn dà zhǔn tí, wéi yuàn cí bēi chuí jiā hù',
        translation: 'Bowing in refuge to pure accomplishment, we praise Great Cundi—may your compassionate radiance guard and fulfill wholesome vows.',
      },
    ],
    teachings: [
      {
        themes: ['career', 'breakthrough', 'vow', 'clarity', 'protection', 'default'],
        sutraSource: 'Cundī Devī Dhāraṇī Sūtra (CBETA T1077)',
        citation: '“Like a spotless bronze mirror reflecting the full moon without distortion, a sincere heart aligns swiftly with wholesome causes.” — Cundī Tradition',
        spokenWisdom:
          'Cundi embraces laypeople in the midst of busy careers and households without asking you to abandon your life. Keep your intentions transparent as these eighteen moonlit mirrors, and sincere effort will find its opening.',
        guidedPractice:
          'Gaze at the moon’s reflection; repeat softly nine times “Om Cale Cule Cundi Svaha” dedicating your work to the benefit of others.',
      },
    ],
    singleOffering: {
      name: 'Cundi Sacred Mirror Plaque',
      chineseName: '準提佛母寶鏡牌',
      priceUsd: 6,
      visualType: 'sutra_scroll',
      description: 'Inscribe a golden mirror plaque at the Moon-Lake Pavilion for career breakthroughs and fulfilling wholesome vows.',
    },
    persistentOffering: {
      name: 'Eighteen-Mirror Fulfilled-Vow Lamp',
      chineseName: '準提滿願光明燈',
      priceUsd: 26,
      durationDays: 30,
    },
    basePractitioners: 264,
  },
  {
    id: 'amitayus',
    number: 18,
    ring: 'halo',
    angleDeg: 180,
    name: 'Amitayus Buddha',
    chineseName: '無量壽佛（長壽佛）',
    sanskritOrLineageName: 'Amitāyus · Buddha of Boundless Longevity',
    sanctuaryTitle: 'Ruby-Sunset Longevity Mountain & Elixir Falls',
    lineage: 'Mahayana & Vajrayana · Longevity Practice',
    intention: 'Healing',
    archetype: 'ruby_longevity_falls',
    architectureLore:
      'Crimson-gold Himalayan cliffs blooming with luminous ancient peach-blossom trees and red-lacquer shrines overlooking rose-tinted longevity elixir waterfalls.',
    palette: {
      skyTop: '#2b1218',
      skyHorizon: '#d97866',
      fogColor: '#6e3438',
      waterColor: '#29151c',
      primaryStone: '#593335',
      deityMaterial: '#c74248',
      auraGlow: '#ffad99',
      accentHex: '#e3786b',
    },
    audioProfile: { fundamentalHz: 132.0, mode: 'pure_land' },
    mantraChant: 'Om Amarani Jivantiye Svaha · 嗡 阿瑪拉尼 祖文底耶 梭哈',
    liturgyTitle: 'Aparimitāyur-jñāna Sūtra · 佛說大乘聖無量壽決定光明王如來陀羅尼經',
    sutraLines: [
      {
        original: '嗡 阿瑪拉尼 祖文底耶 梭哈',
        phonetic: 'Oṃ Amarāṇi Jīvantīye Svāhā',
        translation: 'Homage to Boundless Life and Vitality—may parents, elders, and all beings enjoy long, luminous, healthy years!',
      },
    ],
    teachings: [
      {
        themes: ['parents', 'elder', 'birthday', 'longevity', 'vitality', 'health', 'default'],
        sutraSource: 'Aparimitāyur-jñāna-nāma-mahāyāna-sūtra (84000 Toh 674 / CBETA T0937)',
        citation: '“Longevity gains its true radiance when every added year is filled with peace, gratitude, and loving presence.” — Amitāyus Sūtra',
        spokenWisdom:
          'When you pray for the long life of your parents, elders, or yourself, remember that gentleness toward the body and warmth toward one another are the living elixir inside the golden vase.',
        guidedPractice:
          'Visualize warm ruby-gold nectar filling the heart of the elder or loved one you cherish, wishing them ease, vitality, and joyful days.',
      },
    ],
    singleOffering: {
      name: 'Longevity Nectar Vase & Red Silk Lamp',
      chineseName: '長壽佛延壽寶瓶燈',
      priceUsd: 6,
      visualType: 'dew_vase',
      description: 'Offer a ruby-gold longevity lamp dedicated to parents’ birthdays, elders’ vitality, and healthy years.',
    },
    persistentOffering: {
      name: 'Peach-Blossom Longevity Shrine Lamp',
      chineseName: '無量壽延年益壽燈',
      priceUsd: 28,
      durationDays: 30,
    },
    basePractitioners: 279,
  },
  {
    id: 'vajrapani_mahakala',
    number: 19,
    ring: 'halo',
    angleDeg: 225,
    name: 'Vajrapani & Mahakala',
    chineseName: '金剛手菩薩・大黑天護法',
    sanskritOrLineageName: 'Vajrapāṇi · Embodiment of Enlightened Power',
    sanctuaryTitle: 'Lightning-Crowned Basalt Citadel',
    lineage: 'Vajrayana · Fierce Compassionate Protection',
    intention: 'Obstacle-Clearing',
    archetype: 'thunder_citadel',
    architectureLore:
      'A storm-swept indigo obsidian Himalayan fortress suspended amidst rolling thunderclouds and silent arcs of golden-sapphire lightning, draped in ancient protective prayer banners.',
    palette: {
      skyTop: '#070b14',
      skyHorizon: '#233554',
      fogColor: '#131d30',
      waterColor: '#080e1a',
      primaryStone: '#1c2230',
      deityMaterial: '#1f4987',
      auraGlow: '#78b8ff',
      accentHex: '#63a8f5',
    },
    audioProfile: { fundamentalHz: 96.0, mode: 'goma_taiko' },
    mantraChant: 'Om Vajrapani Hum · 嗡 班雜巴尼 吽',
    liturgyTitle: 'Vajrapāṇi Protective Invocation · 金剛手菩薩護法讚',
    sutraLines: [
      {
        original: '嗡 班雜巴尼 吽',
        phonetic: 'Oṃ Vajrapāṇi Hūṃ',
        translation: 'Diamond-thunderbolt strength of all Buddhas—shatter inner timidity and protect every upright step!',
      },
    ],
    teachings: [
      {
        themes: ['courage', 'protection', 'bully', 'adversity', 'fear', 'strength', 'default'],
        sutraSource: 'Guhyasamāja & Vajrapāṇi-abhiṣeka Tantra (84000 Toh 496)',
        citation: '“Compassion without courage bends before harm; courage without compassion turns cruel. Together they are the indestructible Vajra.” — Vajrapāṇi Tradition',
        spokenWisdom:
          'Stand tall in the storm. Enlightened power never seeks to dominate the weak—it rises like lightning solely to protect life, uphold truth, and cut through cowardice.',
        guidedPractice:
          'Straighten your spine like an obsidian peak. Exhale sharply with silent “Hūṃ”, anchoring fearless clarity in your center.',
      },
    ],
    singleOffering: {
      name: 'Vajra Lightning Incense Brazier',
      chineseName: '金剛護法除障香供',
      priceUsd: 5,
      visualType: 'gomagi_stick',
      description: 'Offer protective mountain incense at the Thunder Citadel for courage, resilience, and obstacle-clearing.',
    },
    persistentOffering: {
      name: 'Indestructible Vajra Guardian Beacon',
      chineseName: '金剛手無畏護法燈',
      priceUsd: 26,
      durationDays: 30,
    },
    basePractitioners: 204,
  },
  {
    id: 'akashagarbha',
    number: 20,
    ring: 'halo',
    angleDeg: 270,
    name: 'Akashagarbha Bodhisattva',
    chineseName: '虛空藏菩薩',
    sanskritOrLineageName: 'Ākāśagarbha · Space Treasury of Memory & Arts',
    sanctuaryTitle: 'Star-Ocean Floating Sutra & Music Library',
    lineage: 'Mahayana & Shingon · Gumonji Memory Practice',
    intention: 'Wisdom',
    archetype: 'star_sutra_library',
    architectureLore:
      'Carved cedarwood pagoda galleries suspended inside a deep sapphire twilight cosmos illuminated by the blazing Morning Star (Venus) and drifting golden musical calligraphy scrolls.',
    palette: {
      skyTop: '#060a17',
      skyHorizon: '#1c2f59',
      fogColor: '#101b36',
      waterColor: '#070e21',
      primaryStone: '#252d42',
      deityMaterial: '#5785d6',
      auraGlow: '#ffe79e',
      accentHex: '#7da7f0',
    },
    audioProfile: { fundamentalHz: 196.0, mode: 'healing_bowl' },
    mantraChant: 'Nōbō Akyasha Kyarabaya On Arikyamari Bori Sowaka',
    liturgyTitle: 'Akāśagarbha Morning-Star Gumonji Verse · 虛空藏求聞持誦',
    sutraLines: [
      {
        original: '南無虛空藏菩薩摩訶薩 智慧如海 記憶無礙',
        phonetic: 'Nā mó Xū Kōng Zàng Pú Sà Mó Hē Sà — Zhì huì rú hǎi, jì yì wú ài',
        translation: 'Homage to Space-Treasury Bodhisattva—may wisdom flow vast as space, and memory, art, and study shine unobstructed!',
      },
    ],
    teachings: [
      {
        themes: ['memory', 'art', 'music', 'creativity', 'study', 'learning', 'craft', 'default'],
        sutraSource: 'Ākāśagarbha Bodhisattva Sūtra (CBETA T0405 / T1145)',
        citation: '“Boundless space holds every star without crowding; a calm, uncluttered mind remembers and creates effortlessly.” — Ākāśagarbha Sūtra',
        spokenWisdom:
          'Creativity and clear memory dry up when you force them in panic. Like the Morning Star reflecting on still night water, give your craft quiet, devoted repetition and space to breathe.',
        guidedPractice:
          'Breathe in spaciousness as wide as the night sky; let one creative or study goal rest lightly in awareness without strain.',
      },
    ],
    singleOffering: {
      name: 'Morning-Star Sutra & Craft Scroll',
      chineseName: '求聞持文藝智慧卷',
      priceUsd: 5,
      visualType: 'sutra_scroll',
      description: 'Elevate a golden scroll into the Star-Ocean Library for memory, exams, music, writing, and artistic mastery.',
    },
    persistentOffering: {
      name: 'Space-Treasury Morning-Star Lamp',
      chineseName: '虛空藏明星智慧燈',
      priceUsd: 24,
      durationDays: 30,
    },
    basePractitioners: 171,
  },
  {
    id: 'eighteen_arhats',
    number: 21,
    ring: 'halo',
    angleDeg: 315,
    name: 'Eighteen Arhats Cloister & Water-Drop Teahouse',
    chineseName: '十八羅漢・雲海滴水坊',
    sanskritOrLineageName: 'Aṣṭādaśa Arhats · Fo Guang Bodhi Wisdom Cloister',
    sanctuaryTitle: 'Hanging Cliffside Bamboo Monastery & Teahouse',
    lineage: 'Pan-Buddhist · Fo Guang Humanistic Sangha',
    intention: 'Peace',
    archetype: 'arhats_tea_cloister',
    architectureLore:
      'Weathered dark-timber tea decks and stone meditation walkways cantilevered along misty jade bamboo cliffs above morning clouds, where the Eighteen Arhats (including three serene female Arhats) embody everyday joy and quiet gratitude.',
    palette: {
      skyTop: '#16211c',
      skyHorizon: '#948f78',
      fogColor: '#48544b',
      waterColor: '#1a2923',
      primaryStone: '#454a42',
      deityMaterial: '#8c7d64',
      auraGlow: '#f2d99b',
      accentHex: '#b8a36c',
    },
    audioProfile: { fundamentalHz: 140.0, mode: 'forest_pali' },
    mantraChant: '滴水之恩 湧泉相報 · A Single Drop of Kindness Repaid Like a Spring',
    liturgyTitle: 'Three Acts of Goodness & Sangha Gratitude Verse · 三好感恩偈',
    sutraLines: [
      {
        original: '做好事 說好話 存好心 滴水之恩 湧泉相報',
        phonetic: 'Zuò hǎo shì, shuō hǎo huà, cún hǎo xīn; dī shuǐ zhī ēn, yǒng quán xiāng bào',
        translation: 'Do good deeds, speak kind words, hold good thoughts; repay even a single drop of kindness like an overflowing mountain spring.',
      },
    ],
    teachings: [
      {
        themes: ['gratitude', 'tea', 'everyday', 'burnout', 'community', 'sangha', 'calm', 'default'],
        sutraSource: 'Fo Guang Humanistic Buddhism & Early Arhat Verses (Theragāthā / Therīgāthā)',
        citation: '“Enlightenment is not hidden beyond the clouds; it is present in a warm cup of tea shared with gratitude and an unhurried mind.” — Chan & Humanistic Dharma',
        spokenWisdom:
          'Sit beside the Arhats on this misty bamboo deck and put down the weight of trying to be extraordinary. Ordinary kindness—a warm meal, an attentive ear, a quiet cup of tea—is already the highest practice.',
        guidedPractice:
          'Relax your eyes on the drifting cloud-sea. Recall three small kindnesses you received this week and breathe out silent gratitude for each.',
      },
    ],
    singleOffering: {
      name: 'Water-Drop Tea & Sangha Alms Offering',
      chineseName: '滴水坊供僧茶香',
      priceUsd: 4,
      visualType: 'lotus_lamp',
      description: 'Offer warm mountain tea and Sangha Dana on the cliffside deck in gratitude to teachers and community.',
    },
    persistentOffering: {
      name: 'Eighteen Arhats Everyday Peace Lamp',
      chineseName: '羅漢雲海感恩常明燈',
      priceUsd: 20,
      durationDays: 30,
    },
    basePractitioners: 238,
  },
];

export interface LunarFestivalEvent {
  id: string;
  title: string;
  chineseTitle: string;
  lunarTiming: string;
  realmId: string;
  tierSummary: string;
  description: string;
}

export const GRAND_FESTIVALS: LunarFestivalEvent[] = [
  {
    id: 'lunar_new_year',
    title: 'Festival of Light & Thousand Buddhas Service',
    chineseTitle: '春節平安燈會・千佛法會',
    lunarTiming: 'Lunar 1st Month, Days 1–15',
    realmId: 'shakyamuni',
    tierSummary: 'Co-Sponsor $18 · Sponsor $54 · Inner-Altar $180',
    description: 'Fo Guang–inspired annual Wisdom Lamp Inauguration (上燈法會) illuminating 10,000 Bodhi-canopy niches for the year ahead.',
  },
  {
    id: 'lunar_fifth_wealth',
    title: 'Welcoming Ethical Abundance & Jambhala Water Puja',
    chineseTitle: '正月初五迎財神・黃財神水供祈福法會',
    lunarTiming: 'Lunar 1st Month, Day 5 (plus Monthly 5th)',
    realmId: 'jambhala_wealth',
    tierSummary: 'Water Bowl $12 · Treasury Lamp $36 · Patron $108',
    description: 'Grand Golden Waterfall water-pouring ceremony honoring Yellow Jambhala & Vaiśravaṇa for honest livelihood and generous Dana.',
  },
  {
    id: 'guanyin_feast',
    title: 'Guanyin Three Sacred Assemblies & Great Compassion Repentance',
    chineseTitle: '觀音聖誕・成道・出家大悲懺法會',
    lunarTiming: 'Lunar 2/19, 6/19 & 9/19 (Monthly 19th Cycle)',
    realmId: 'guanyin',
    tierSummary: 'Willow-Dew Lamp $18 · Mirror Lotus $54',
    description: '33-Mirror ocean waterfall purification chanting the Great Compassion Dharani and Universal Gate Chapter.',
  },
  {
    id: 'acala_monthly_goma',
    title: 'Grand 8,000-Stick Fudō Goma Wisdom-Fire Rite',
    chineseTitle: '不動明王八千枚護摩大火供',
    lunarTiming: '28th Evening of Every Month',
    realmId: 'acala',
    tierSummary: 'Gomagi Bundle $15 · Hearth Sponsor $54',
    description: 'Thousands of user-inscribed cedar Gomagi sticks are cast into roaring wisdom-flames to burn away misfortune and obstacles.',
  },
  {
    id: 'qingming_liang',
    title: 'Qingming Filial Remembrance & Emperor Liang Repentance',
    chineseTitle: '清明孝親報恩・梁皇寶懺',
    lunarTiming: 'April Solar Term · 7-Day Service',
    realmId: 'ksitigarbha',
    tierSummary: 'Small Lotus Plaque $18 · Large Plaque $54',
    description: 'Golden memorial plaques travel down Ksitigarbha’s subterranean Bodhi-root river into Amitabha’s Western Lotus Sea.',
  },
  {
    id: 'vesak_pilgrimage',
    title: 'Vesak Bathing the Buddha & Three-Steps-One-Bow Pilgrimage',
    chineseTitle: '佛誕節浴佛法會・朝山禮佛',
    lunarTiming: 'Lunar 4/8 & May Full Moon',
    realmId: 'shakyamuni',
    tierSummary: 'Star-Water Ladle Free / Merit Lamp $18',
    description: 'Synchronized regional pilgrimage ascending from the Four Heavenly Kings Gate up the Sky-Causeway past the Eight Floating Pagodas.',
  },
  {
    id: 'ullambana',
    title: 'Ullambana Filial Piety Month & Sangha Day',
    chineseTitle: '盂蘭盆孝道月・供僧與瑜伽焰口',
    lunarTiming: 'Entire 7th Lunar Month (Peak 7/15 & 7/30)',
    realmId: 'ksitigarbha',
    tierSummary: 'Sangha Dana $24 · Ancestral Lotus $54',
    description: 'Month-long Earth Store Sutra recitation, Eighteen Arhats Sangha offerings, and universal liberation lantern release.',
  },
  {
    id: 'medicine_birthday',
    title: 'Medicine Buddha Twelve-Vow Grand Healing Assembly',
    chineseTitle: '藥師琉璃光如來聖誕消災延壽法會',
    lunarTiming: 'Lunar 9/30 & Monthly 8th Day',
    realmId: 'medicine_buddha',
    tierSummary: 'Crystal Tower Lamp $28 · Longevity Plaque $54',
    description: 'Simultaneous ignition of 49 Seven-Tiered Lapis Crystal Lamp Towers throughout the waterfall rainforest.',
  },
  {
    id: 'water_and_land',
    title: 'Water & Land Grand Universal Dharma Service',
    chineseTitle: '法界聖凡水陸普度大齋勝會',
    lunarTiming: 'Autumn · Flagship 7-Day Cosmic Assembly',
    realmId: 'vairocana',
    tierSummary: 'Outer Altar $36 · Inner Altar Patron $180',
    description: 'Unites Inner Altar scrolls and Seven Outer Altars chanting simultaneously across water, land, and sky.',
  },
];
