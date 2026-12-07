export interface DailyServiceSlot {
  id: 'dawn_morning' | 'noon_offering' | 'evening_pureland' | 'night_chan';
  title: string;
  chineseTitle: string;
  localHour: number;
  localMinute: number;
  durationMinutes: number;
  featuredRealmId: string;
}

export const DAILY_SERVICE_SLOTS: DailyServiceSlot[] = [
  {
    id: 'dawn_morning',
    title: 'Dawn Bell & Morning Chanting',
    chineseTitle: '晨鐘早課・楞嚴心經',
    localHour: 6,
    localMinute: 30,
    durationMinutes: 45,
    featuredRealmId: 'shakyamuni',
  },
  {
    id: 'noon_offering',
    title: 'Noon Universal Offering',
    chineseTitle: '佛前大供・午供法會',
    localHour: 12,
    localMinute: 0,
    durationMinutes: 30,
    featuredRealmId: 'medicine_buddha',
  },
  {
    id: 'evening_pureland',
    title: 'Evening Drum & Pure Land Service',
    chineseTitle: '暮鼓晚課・彌陀懺儀',
    localHour: 19,
    localMinute: 0,
    durationMinutes: 45,
    featuredRealmId: 'amitabha',
  },
  {
    id: 'night_chan',
    title: 'Night Silent Chan & Compassion Light',
    chineseTitle: '養息香・觀音靜坐',
    localHour: 21,
    localMinute: 30,
    durationMinutes: 30,
    featuredRealmId: 'guanyin',
  },
];

export const CEREMONY_PHASES = [
  { index: 0, id: 'bell', label: 'Phase I · 108 Bronze Bell Invocation', chineseLabel: '晨鐘暮鼓', posture: 'idle' },
  { index: 1, id: 'incense', label: 'Phase II · Heart-Incense & Halo Awakening', chineseLabel: '爐香讚', posture: 'bowing' },
  { index: 2, id: 'chanting', label: 'Phase III · Lineage Sutra Recitation', chineseLabel: '誦經持咒', posture: 'idle' },
  { index: 3, id: 'circumambulate', label: 'Phase IV · Luminous Circumambulation', chineseLabel: '繞佛經行', posture: 'circumambulating' },
  { index: 4, id: 'meditation', label: 'Phase V · Silent Contemplation', chineseLabel: '靜坐止觀', posture: 'meditating' },
  { index: 5, id: 'dedication', label: 'Phase VI · Sky-Scroll Dedication of Merit', chineseLabel: '功德回向', posture: 'bowing' },
] as const;

export function getRegionalSchedule(timeZone: string) {
  let safeTz = 'UTC';
  try {
    Intl.DateTimeFormat('en-US', { timeZone }).format(new Date());
    safeTz = timeZone;
  } catch {
    safeTz = 'UTC';
  }

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: safeTz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const currentMins = hour * 60 + minute;

  let activeService: DailyServiceSlot | null = null;
  let nextService: DailyServiceSlot = DAILY_SERVICE_SLOTS[0];
  let minutesUntilNext = 24 * 60;

  for (const slot of DAILY_SERVICE_SLOTS) {
    const startMins = slot.localHour * 60 + slot.localMinute;
    const endMins = startMins + slot.durationMinutes;
    if (currentMins >= startMins && currentMins < endMins) {
      activeService = slot;
    }
    const diff = startMins > currentMins ? startMins - currentMins : 24 * 60 - currentMins + startMins;
    if (diff < minutesUntilNext) {
      minutesUntilNext = diff;
      nextService = slot;
    }
  }

  // Deterministic 6-phase clock (cycles every 60 seconds in preview/demo or synced to service elapsed time)
  const deterministicPhaseIdx = Math.floor((Date.now() / 10000) % CEREMONY_PHASES.length);

  return {
    regionTimeZone: safeTz,
    localTimeFormatted: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    isLiveNow: activeService !== null,
    activeService,
    nextService,
    minutesUntilNext,
    currentPhase: CEREMONY_PHASES[deterministicPhaseIdx],
    allDailySlots: DAILY_SERVICE_SLOTS,
  };
}
