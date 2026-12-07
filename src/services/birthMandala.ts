import { REALMS } from '../data/realms.js';

export interface NatalDharmaReading {
  birthDateIso: string;
  birthHourOptional?: number;
  chineseZodiac: {
    animal: string;
    earthlyBranch: string;
    chineseLabel: string;
  };
  fiveElement: {
    element: 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
    chineseElement: string;
    buddhaFamily: string;
    pilgrimAuraHex: string;
    temperament: string;
  };
  lifelongGuardian: {
    realmId: string;
    realmNumber: number;
    deityName: string;
    chineseName: string;
    sanctuaryTitle: string;
    rootMantra: string;
    canonicalOrigin: string;
    personalReading: string;
  };
  dayOfWeekPosture: {
    dayName: string;
    thaiName: string;
    postureTitle: string;
    connectedRealmId: string;
    storyAndGift: string;
  };
  annualCycleAlignment: {
    currentLunarYearLabel: string;
    cycleTheme: string;
    harmonyRealmId: string;
    harmonyDeityName: string;
    protectionRealmId: string;
    protectionDeityName: string;
    annualGuidance: string;
  };
  threeRealmPilgrimagePath: {
    step: number;
    role: string;
    realmId: string;
    realmName: string;
    suggestedRitual: string;
    cadence: 'Daily Anchor' | 'Weekly Practice' | 'New & Full Moon';
  }[];
  prayHereMost: {
    realmId: string;
    realmNumber: number;
    realmName: string;
    chineseName: string;
    affinityScore: number;
    whyPrayHereMost: string;
    recommendedCadence: string;
  };
  full22RealmAffinityRanking: {
    rank: number;
    realmId: string;
    realmNumber: number;
    realmName: string;
    chineseName: string;
    affinityScore: number;
    tier: 'Home Sanctuary (Pray Most)' | 'Core Triangle' | 'High Resonance' | 'Supporting Sanctuary';
    cadence: 'Daily' | 'Weekly' | 'New & Full Moon' | 'Seasonal / As Needed';
    reason: string;
  }[];
}

// Canonical 12 Zodiac -> 8 Natal Guardian Buddhas (本命佛 from Mahāsaṃnipāta Sūtra 大集經)
const ZODIAC_GUARDIANS: {
  animal: string;
  branch: string;
  zh: string;
  realmId: string;
  reading: string;
}[] = [
  {
    animal: 'Rat',
    branch: 'Zi (子)',
    zh: '子鼠',
    realmId: 'guanyin',
    reading:
      'Quick-minded, perceptive, and deeply attuned to subtle currents around you. Thousand-Armed Guanyin transforms restless vigilance into calm, ocean-wide compassion so your sensitivity becomes a refuge rather than exhaustion.',
  },
  {
    animal: 'Ox',
    branch: 'Chou (丑)',
    zh: '丑牛',
    realmId: 'akashagarbha',
    reading:
      'Steadfast, patient, and quietly dependable—carrying heavy responsibilities without complaint. Akashagarbha opens the boundless Space-Treasury of memory, wisdom, and effortless abundance so endurance blossoms into grace.',
  },
  {
    animal: 'Tiger',
    branch: 'Yin (寅)',
    zh: '寅虎',
    realmId: 'akashagarbha',
    reading:
      'Bold, pioneering, and magnanimous in spirit. Akashagarbha’s Morning-Star stillness anchors fierce momentum in vast, unshakeable discernment and enduring creative mastery.',
  },
  {
    animal: 'Rabbit',
    branch: 'Mao (卯)',
    zh: '卯兔',
    realmId: 'manjushri',
    reading:
      'Gentle, artistic, and diplomatically perceptive. Manjushri’s blazing Prajna Sword grants crisp decisive clarity whenever kindness risks turning into hesitation or self-doubt.',
  },
  {
    animal: 'Dragon',
    branch: 'Chen (辰)',
    zh: '辰龍',
    realmId: 'samantabhadra',
    reading:
      'Visionary, inspiring, and drawn toward grand undertakings. Samantabhadra grounds lofty ideals into the Ten Great Vows of steady, humble, day-by-day realization above the sea of clouds.',
  },
  {
    animal: 'Snake',
    branch: 'Si (巳)',
    zh: '巳蛇',
    realmId: 'samantabhadra',
    reading:
      'Contemplative, intuitive, and deeply discerning beneath a tranquil surface. Samantabhadra channels inner depth outward into luminous, world-blessing action and unbreakable vows.',
  },
  {
    animal: 'Horse',
    branch: 'Wu (午)',
    zh: '午馬',
    realmId: 'mahasthamaprapta',
    reading:
      'Warm-hearted, spirited, and freedom-loving. Mahasthamaprapta’s starlit bell gathers scattered energies into single-pointed inner strength, illuminating a clear, steady path forward.',
  },
  {
    animal: 'Goat',
    branch: 'Wei (未)',
    zh: '未羊',
    realmId: 'vairocana',
    reading:
      'Empathetic, harmonious, and rich in inner imagination. Cosmic Vairocana reveals your place at the luminous heart of Indra’s Net, turning quiet gentleness into radiant self-assurance.',
  },
  {
    animal: 'Monkey',
    branch: 'Shen (申)',
    zh: '申猴',
    realmId: 'vairocana',
    reading:
      'Inventive, adaptable, and brilliant across many disciplines. Cosmic Vairocana unifies ten thousand swift insights into vast, centered Ocean-Seal stillness.',
  },
  {
    animal: 'Rooster',
    branch: 'You (酉)',
    zh: '酉雞',
    realmId: 'acala',
    reading:
      'Clear-eyed, principled, and exacting in craft. Immovable Wisdom King Acala burns away self-criticism and external obstacles in sacred Goma fire, leaving pure unshakable resolve.',
  },
  {
    animal: 'Dog',
    branch: 'Xu (戌)',
    zh: '戌狗',
    realmId: 'amitabha',
    reading:
      'Loyal, protective, and deeply devoted to justice and loved ones. Amitabha’s boundless sunset-gold light softens heavy burdens of duty into unconditional peace and warmth.',
  },
  {
    animal: 'Pig',
    branch: 'Hai (亥)',
    zh: '亥豬',
    realmId: 'amitabha',
    reading:
      'Sincere, generous, and open-hearted toward life. Amitabha’s forty-eight vows surround natural goodwill with serene discernment, longevity, and spiritual refuge.',
  },
];

// Heavenly Stem -> Five Elements & Five Dhyani Buddha Families (五方佛部)
const ELEMENT_FAMILIES: {
  element: 'Metal' | 'Water' | 'Wood' | 'Fire' | 'Earth';
  zh: string;
  family: string;
  auraHex: string;
  harmonyRealmId: string;
  temperament: string;
}[] = [
  {
    element: 'Metal',
    zh: '金行',
    family: 'Vajra Clarity Family (金剛部)',
    auraHex: '#e8eff7',
    harmonyRealmId: 'vajrasattva',
    temperament: 'Principled, luminous, and finely honed; thrives through purification and letting go of rigidity.',
  },
  {
    element: 'Water',
    zh: '水行',
    family: 'Mirror-Wisdom Tathāgata Family (如來藏水智)',
    auraHex: '#7cc8eb',
    harmonyRealmId: 'medicine_buddha',
    temperament: 'Deep, adaptive, and intuitive; thrives when stillness replenishes emotional and physical vitality.',
  },
  {
    element: 'Wood',
    zh: '木行',
    family: 'Karma Accomplishment Family (事業部)',
    auraHex: '#6bd9ac',
    harmonyRealmId: 'tara',
    temperament: 'Growing, compassionate, and action-ready; thrives when swift courage meets rooted patience.',
  },
  {
    element: 'Fire',
    zh: '火行',
    family: 'Padma Magnetizing Light Family (蓮華部)',
    auraHex: '#ffb066',
    harmonyRealmId: 'cundi',
    temperament: 'Radiant, warm, and catalytic; thrives when passion is guided by mirror-clear mindfulness.',
  },
  {
    element: 'Earth',
    zh: '土行',
    family: 'Ratna Equanimity & Abundance Family (寶生部)',
    auraHex: '#f2cc6e',
    harmonyRealmId: 'jambhala_wealth',
    temperament: 'Nurturing, grounded, and generous; thrives when material stability flows outward as Dana.',
  },
];

// Theravada 8 Day-of-Week Birthday Buddha Postures (พระประจำวันเกิด)
function getDayOfWeekPosture(dayIndex: number, birthHour?: number) {
  if (dayIndex === 3 && typeof birthHour === 'number' && birthHour >= 18) {
    return {
      dayName: 'Wednesday Evening',
      thaiName: 'Pang Pa Lelai',
      postureTitle: 'The Forest Retreat Buddha',
      connectedRealmId: 'theravada_forest',
      storyAndGift:
        'Commemorates the Buddha dwelling in serene forest solitude attended by nature; bestows calm independence, honesty, and quiet restorative strength.',
    };
  }
  const table = [
    {
      dayName: 'Sunday',
      thaiName: 'Pang Thawai Net',
      postureTitle: 'Seven-Day Gaze upon the Bodhi Tree',
      connectedRealmId: 'shakyamuni',
      storyAndGift:
        'Honors the Buddha gazing in silent gratitude at the Bodhi Tree after awakening; bestows clear vision, dignity, and natural respect.',
    },
    {
      dayName: 'Monday',
      thaiName: 'Pang Ham Yati',
      postureTitle: 'Pacifying the Relatives',
      connectedRealmId: 'heavenly_kings_gate',
      storyAndGift:
        'Right palm raised in peaceful reconciliation over shared waters; bestows strong memory, thoughtful diplomacy, and peacemaking grace.',
    },
    {
      dayName: 'Tuesday',
      thaiName: 'Pang Sai Yat',
      postureTitle: 'The Serene Reclining Buddha',
      connectedRealmId: 'theravada_forest',
      storyAndGift:
        'Humbles pride through vast, effortless repose; bestows fearless determination balanced by deep restorative rest.',
    },
    {
      dayName: 'Wednesday',
      thaiName: 'Pang Umbat',
      postureTitle: 'Holding the Sacred Alms Bowl',
      connectedRealmId: 'eighteen_arhats',
      storyAndGift:
        'Allows the world to cultivate merit through generosity; bestows artistic warmth, kindness, and genuine connection.',
    },
    {
      dayName: 'Thursday',
      thaiName: 'Pang Samathi',
      postureTitle: 'Supreme Bodhi Meditation',
      connectedRealmId: 'shakyamuni',
      storyAndGift:
        'Seated in unshakable Dhyana mudra beneath the Bodhi canopy; bestows judicial calm, integrity, and deep contemplative insight.',
    },
    {
      dayName: 'Friday',
      thaiName: 'Pang Ram Phueng',
      postureTitle: 'Hands Crossed Over the Compassionate Heart',
      connectedRealmId: 'guanyin',
      storyAndGift:
        'Reflecting on how to share liberating truth with every temperament; bestows empathy, magnetism, and uplifting vision.',
    },
    {
      dayName: 'Saturday',
      thaiName: 'Pang Nak Prok',
      postureTitle: 'Sheltered by the Seven-Hooded Naga King',
      connectedRealmId: 'vajrapani_mahakala',
      storyAndGift:
        'Meditating unmoved while Mucalinda shields from seven days of storm; bestows logic, resilience, and fierce spiritual protection.',
    },
  ];
  return table[dayIndex] || table[0];
}

export function computeNatalDharmaReading(birthDateIso: string, birthHourOptional?: number): NatalDharmaReading {
  const parsed = new Date(`${birthDateIso}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error('Invalid birthDateIso; expected YYYY-MM-DD');
  }

  const gYear = parsed.getUTCFullYear();
  const gMonth = parsed.getUTCMonth() + 1;
  const gDay = parsed.getUTCDate();
  const dayOfWeek = parsed.getUTCDay();

  // Lichun (立春, approx Feb 4) solar-term boundary used in traditional stem-branch astrology
  const astroYear = gMonth < 2 || (gMonth === 2 && gDay < 4) ? gYear - 1 : gYear;

  const zodiacIndex = ((astroYear - 1900) % 12 + 12) % 12;
  const zodiacInfo = ZODIAC_GUARDIANS[zodiacIndex];
  const guardianRealm = REALMS.find((r) => r.id === zodiacInfo.realmId) || REALMS[0];

  // Heavenly stem element (0,1 Metal; 2,3 Water; 4,5 Wood; 6,7 Fire; 8,9 Earth when offset from 1900 Geng=Metal)
  const stemIndex = ((astroYear - 1900) % 10 + 10) % 10;
  const elementInfo = ELEMENT_FAMILIES[Math.floor(stemIndex / 2)];
  const harmonyRealm = REALMS.find((r) => r.id === elementInfo.harmonyRealmId) || REALMS[2];

  const postureInfo = getDayOfWeekPosture(dayOfWeek, birthHourOptional);

  // Current Lunar Year Cycle (2026 Bing-Wu Fire Horse -> 2027 Ding-Wei)
  const nowYear = new Date().getUTCFullYear();
  const currentZodiacIdx = ((nowYear - 1900) % 12 + 12) % 12;
  const diff = Math.abs(zodiacIndex - currentZodiacIdx);
  const needsObstacleClearing = diff === 0 || diff === 6 || diff === 3;

  const protectionRealmId = needsObstacleClearing
    ? 'acala'
    : gDay % 2 === 0
      ? 'guru_rinpoche'
      : 'amitayus';
  const protectionRealm = REALMS.find((r) => r.id === protectionRealmId) || REALMS[9];

  const cycleTheme = needsObstacleClearing
    ? 'Threshold Transformation Year (本命／沖合轉化年) — Dissolve Friction into Breakthrough'
    : 'Auspicious Expansion Cycle (福慧雙修順遂年) — Deepen Vows & Generous Flow';

  const annualGuidance = needsObstacleClearing
    ? `Your birth branch enters a dynamic turning cycle this year. Begin by kindling your Natal Guardian Lamp before ${guardianRealm.name}, then visit ${protectionRealm.name} to cast old friction into wisdom-light.`
    : `Your natal star moves in supportive harmony this year. Anchor your morning or evening focus with ${guardianRealm.name}, and cultivate ${harmonyRealm.name}’s sanctuary to turn momentum into lasting merit.`;

  // Score all 22 Realms deterministically so the user sees which sanctuary to pray at most
  const scoredRealms = REALMS.map((realm) => {
    let score = 58 + (((realm.number * 7 + gMonth * 5 + gDay * 3 + (birthHourOptional ?? 6)) % 18));
    let tier: 'Home Sanctuary (Pray Most)' | 'Core Triangle' | 'High Resonance' | 'Supporting Sanctuary' =
      'Supporting Sanctuary';
    let cadence: 'Daily' | 'Weekly' | 'New & Full Moon' | 'Seasonal / As Needed' = 'Seasonal / As Needed';
    let reason = `Supports ${realm.intention.toLowerCase()} whenever your life season calls for ${realm.name}.`;

    if (realm.id === guardianRealm.id) {
      score = 100;
      tier = 'Home Sanctuary (Pray Most)';
      cadence = 'Daily';
      reason = `Your lifelong Mahāsaṃnipāta Natal Guardian (本命佛) for ${zodiacInfo.animal} (${zodiacInfo.zh}) — your #1 daily spiritual anchor.`;
    } else if (realm.id === harmonyRealm.id) {
      score = 94;
      tier = 'Core Triangle';
      cadence = 'Weekly';
      reason = `Harmonizes your ${elementInfo.element} (${elementInfo.zh}) Heavenly Stem within the ${elementInfo.family}.`;
    } else if (realm.id === protectionRealm.id) {
      score = 91;
      tier = 'Core Triangle';
      cadence = 'New & Full Moon';
      reason = needsObstacleClearing
        ? `Primary annual shield during your ${nowYear} Threshold Transformation cycle.`
        : `Nourishes longevity and steady momentum during your ${nowYear} Expansion cycle.`;
    } else if (realm.id === postureInfo.connectedRealmId) {
      score = 88;
      tier = 'High Resonance';
      cadence = 'Weekly';
      reason = `Resonates with your ${postureInfo.dayName} Birth-Day Buddha (${postureInfo.thaiName}).`;
    } else if (realm.id === 'heavenly_kings_gate') {
      score = 84;
      tier = 'High Resonance';
      cadence = 'New & Full Moon';
      reason = 'Threshold protection for household stability, travel, and entering each pilgrimage cycle.';
    } else if (realm.id === 'shakyamuni' || realm.id === 'jambhala_wealth' || realm.id === 'medicine_buddha') {
      score = Math.max(score, 80);
      tier = 'High Resonance';
      cadence = 'New & Full Moon';
      reason = `Foundational pillar for ${realm.intention.toLowerCase()} alongside your birth mandala.`;
    }

    return {
      realmId: realm.id,
      realmNumber: realm.number,
      realmName: realm.name,
      chineseName: realm.chineseName,
      affinityScore: Math.min(100, score),
      tier,
      cadence,
      reason,
    };
  })
    .sort((a, b) => b.affinityScore - a.affinityScore || a.realmNumber - b.realmNumber)
    .map((item, idx) => ({ rank: idx + 1, ...item }));

  return {
    birthDateIso,
    birthHourOptional,
    chineseZodiac: {
      animal: zodiacInfo.animal,
      earthlyBranch: zodiacInfo.branch,
      chineseLabel: zodiacInfo.zh,
    },
    fiveElement: {
      element: elementInfo.element,
      chineseElement: elementInfo.zh,
      buddhaFamily: elementInfo.family,
      pilgrimAuraHex: elementInfo.auraHex,
      temperament: elementInfo.temperament,
    },
    lifelongGuardian: {
      realmId: guardianRealm.id,
      realmNumber: guardianRealm.number,
      deityName: guardianRealm.name,
      chineseName: guardianRealm.chineseName,
      sanctuaryTitle: guardianRealm.sanctuaryTitle,
      rootMantra: guardianRealm.mantraChant,
      canonicalOrigin: 'Mahāsaṃnipāta Sūtra (大集經・十二生肖本命佛)',
      personalReading: zodiacInfo.reading,
    },
    dayOfWeekPosture: postureInfo,
    annualCycleAlignment: {
      currentLunarYearLabel: `${nowYear} Lunar Dharma Cycle`,
      cycleTheme,
      harmonyRealmId: harmonyRealm.id,
      harmonyDeityName: harmonyRealm.name,
      protectionRealmId: protectionRealm.id,
      protectionDeityName: protectionRealm.name,
      annualGuidance,
    },
    threeRealmPilgrimagePath: [
      {
        step: 1,
        role: 'Lifelong Natal Guardian (本命佛)',
        realmId: guardianRealm.id,
        realmName: `${guardianRealm.name} (${guardianRealm.chineseName})`,
        suggestedRitual: `Kindle your Natal Guardian Lamp (本命元辰燈) & recite ${guardianRealm.liturgyTitle}`,
        cadence: 'Daily Anchor',
      },
      {
        step: 2,
        role: `${elementInfo.element} Element & Vital Harmony`,
        realmId: harmonyRealm.id,
        realmName: `${harmonyRealm.name} (${harmonyRealm.chineseName})`,
        suggestedRitual: `Offer ${harmonyRealm.singleOffering.chineseName} during local Morning or Evening Chanting`,
        cadence: 'Weekly Practice',
      },
      {
        step: 3,
        role: 'Annual Cycle Protection & Longevity',
        realmId: protectionRealm.id,
        realmName: `${protectionRealm.name} (${protectionRealm.chineseName})`,
        suggestedRitual: `Offer ${protectionRealm.singleOffering.chineseName} & sit 60s in Altar Communion`,
        cadence: 'New & Full Moon',
      },
    ],
    prayHereMost: {
      realmId: guardianRealm.id,
      realmNumber: guardianRealm.number,
      realmName: `${guardianRealm.name} (${guardianRealm.chineseName})`,
      chineseName: guardianRealm.chineseName,
      affinityScore: 100,
      whyPrayHereMost: `As a ${elementInfo.element} ${zodiacInfo.animal} (${zodiacInfo.zh}) born on ${postureInfo.dayName}, ${guardianRealm.name} is your lifelong Home Sanctuary. Returning here first each morning or evening aligns your root vow before visiting ${harmonyRealm.name} and ${protectionRealm.name}.`,
      recommendedCadence: 'Daily 3-minute ritual at Station 02 + Weekly visit to your Element Harmony Realm',
    },
    full22RealmAffinityRanking: scoredRealms,
  };
}
