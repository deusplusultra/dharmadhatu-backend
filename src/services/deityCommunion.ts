import crypto from 'node:crypto';
import { REALMS, type CanonicalTeaching, type RealmSpec } from '../data/realms.js';
import { db, decryptSecret, encryptSecret, ensureUser } from '../db/database.js';
import { detectAcuteCrisis } from './moderation.js';

export interface CommunionResult {
  realmId: string;
  deityName: string;
  isCrisisResponse: boolean;
  spokenWisdom: string;
  guidedPractice: string;
  sutraSource: string;
  citation: string;
  memoryCount: number;
  remainingFreeToday: number | 'unlimited';
  voiceSynthesisReady: boolean;
}

function scoreTeachingRelevance(query: string, teaching: CanonicalTeaching): number {
  const words = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  let score = 0;
  for (const theme of teaching.themes) {
    if (theme === 'default') continue;
    if (query.toLowerCase().includes(theme)) score += 5;
  }
  const haystack = `${teaching.spokenWisdom} ${teaching.citation} ${teaching.sutraSource}`.toLowerCase();
  for (const w of words) {
    if (haystack.includes(w)) score += 1;
  }
  return score;
}

export function retrieveCanonicalTeaching(realm: RealmSpec, query: string): CanonicalTeaching {
  let best = realm.teachings[0];
  let bestScore = -1;
  for (const t of realm.teachings) {
    const sc = scoreTeachingRelevance(query, t);
    if (sc > bestScore) {
      bestScore = sc;
      best = t;
    }
  }
  return best;
}

export function getUserMemorySummaries(userId: string): { id: string; realmId: string; summary: string; createdAt: string }[] {
  const rows = db
    .prepare('SELECT id, realm_id, summary_encrypted, created_at FROM communion_memory WHERE user_id = ? ORDER BY created_at DESC LIMIT 12')
    .all(userId) as { id: string; realm_id: string; summary_encrypted: string; created_at: string }[];

  return rows.map((r) => ({
    id: r.id,
    realmId: r.realm_id,
    summary: decryptSecret(r.summary_encrypted),
    createdAt: r.created_at,
  }));
}

export function wipeUserMemory(userId: string): number {
  const res = db.prepare('DELETE FROM communion_memory WHERE user_id = ?').run(userId);
  return Number(res.changes ?? 0);
}

export async function handleDeityCommunion(params: {
  userId: string;
  realmId: string;
  query: string;
  regionTz?: string;
}): Promise<CommunionResult> {
  const realm = REALMS.find((r) => r.id === params.realmId);
  if (!realm) {
    throw new Error(`Unknown realm: ${params.realmId}`);
  }

  const user = ensureUser(params.userId, params.regionTz || 'UTC');
  const today = new Date().toISOString().slice(0, 10);
  const isSubscriber = user.subscription_tier !== 'none';

  // Acute safety care routing always overrides limits
  if (detectAcuteCrisis(params.query)) {
    return {
      realmId: realm.id,
      deityName: realm.name,
      isCrisisResponse: true,
      spokenWisdom:
        'Your life holds immeasurable worth and you do not have to carry this darkness alone. Please pause and connect immediately with a caring human crisis counselor right now—call or text 988 (US/Canada), 111 (UK), or your local emergency support line.',
      guidedPractice:
        'Place one hand over your heart, breathe slowly, and reach out to a trusted person or crisis helpline right now.',
      sutraSource: 'Compassionate Life Protection Guardrail',
      citation: 'Immediate human care takes precedence over all digital contemplation.',
      memoryCount: getUserMemorySummaries(params.userId).length,
      remainingFreeToday: isSubscriber ? 'unlimited' : Math.max(0, 1 - (user.free_reflections_date === today ? user.free_reflections_used : 0)),
      voiceSynthesisReady: Boolean(process.env.ELEVENLABS_API_KEY),
    };
  }

  const usedToday = user.free_reflections_date === today ? user.free_reflections_used : 0;
  if (!isSubscriber && usedToday >= 1) {
    const err = new Error('Daily free altar reflection already received. Subscribe to a Perpetual Merit Pass for extended voice communion.') as Error & { statusCode?: number };
    err.statusCode = 402;
    throw err;
  }

  const canonical = retrieveCanonicalTeaching(realm, params.query);

  // Increment daily free reflection counter for non-subscribers
  db.prepare('UPDATE users SET free_reflections_date = ?, free_reflections_used = ? WHERE id = ?').run(
    today,
    usedToday + 1,
    params.userId
  );

  // Persist encrypted continuity memory for subscribers
  if (isSubscriber) {
    const conciseSummary = `${realm.name} (${today}): Reflected on "${params.query.trim().slice(0, 80)}"`;
    db.prepare(
      'INSERT INTO communion_memory (id, user_id, realm_id, summary_encrypted, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(crypto.randomUUID(), params.userId, realm.id, encryptSecret(conciseSummary), new Date().toISOString());
  }

  const memoryCount = getUserMemorySummaries(params.userId).length;

  return {
    realmId: realm.id,
    deityName: realm.name,
    isCrisisResponse: false,
    spokenWisdom: canonical.spokenWisdom,
    guidedPractice: canonical.guidedPractice,
    sutraSource: canonical.sutraSource,
    citation: canonical.citation,
    memoryCount,
    remainingFreeToday: isSubscriber ? 'unlimited' : 0,
    voiceSynthesisReady: Boolean(process.env.ELEVENLABS_API_KEY),
  };
}
