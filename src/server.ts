import 'dotenv/config';
import crypto from 'node:crypto';
import http from 'node:http';
import cors from 'cors';
import express from 'express';
import { z } from 'zod';
import { REALM_AMULETS } from './data/realmAmulets.js';
import { GRAND_FESTIVALS, REALMS } from './data/realms.js';
import { REALM_STATIONS } from './data/realmStations.js';
import { db, decryptSecret, encryptSecret, ensureUser, initDatabase } from './db/database.js';
import { supabasePilgrimAuth } from './middleware/supabaseAuth.js';
import {
  generateAmuletSerial,
  getLunarDateLabel,
  renderAmuletSvg,
  renderPrintableAmuletHtml,
} from './services/amuletGenerator.js';
import { computeNatalDharmaReading } from './services/birthMandala.js';
import { getRegionalSchedule } from './services/ceremonyScheduler.js';
import { getUserMemorySummaries, handleDeityCommunion, wipeUserMemory } from './services/deityCommunion.js';
import { moderateDisplayName } from './services/moderation.js';
import { createStripeCheckoutSession, verifyStripeWebhookSignature } from './services/stripeRails.js';
import {
  isSupabaseConfigured,
  syncAmuletToSupabase,
  syncDanaLedgerToSupabase,
  syncOfferingToSupabase,
  verifySupabaseConnection,
} from './services/supabaseSync.js';
import { CeremonyShardHub } from './ws/ceremonyShard.js';

const DANA_RATE = 0.125; // 12.5% transparent Real-World Dana Humanitarian Pledge

const SUBSCRIPTION_PLANS = {
  lotus_individual: { id: 'lotus_individual', name: 'Individual Lotus Pass', priceUsd: 9.99, maxNames: 1, persistentLamps: 1 },
  mandala_family: { id: 'mandala_family', name: 'Family & Ancestral Mandala Pass', priceUsd: 24.99, maxNames: 10, persistentLamps: 3 },
  dharma_pillar: { id: 'dharma_pillar', name: 'Dharma Pillar Benefactor', priceUsd: 108.0, maxNames: 12, persistentLamps: 5 },
} as const;

export function createDharmadhatuServer() {
  initDatabase();

  const app = express();
  app.use(cors());
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        (req as express.Request & { rawBody?: string }).rawBody = buf.toString('utf8');
      },
    })
  );
  app.use(supabasePilgrimAuth);

  const httpServer = http.createServer(app);
  const shardHub = new CeremonyShardHub(httpServer);

  // 1. Health & Architecture Info
  app.get('/api/health', async (_req, res) => {
    const totalStations = Object.values(REALM_STATIONS).reduce((acc, s) => acc + s.length, 0);
    const supabaseStatus = isSupabaseConfigured() ? await verifySupabaseConnection() : { connected: false };
    res.json({
      status: 'ok',
      service: 'dharmadhatu-backend',
      architecture: 'supabase-hybrid',
      storageMode: supabaseStatus.connected ? 'supabase_live_hybrid' : 'local_sqlite_dev',
      supabaseConnected: supabaseStatus.connected,
      paymentRail: process.env.STRIPE_SECRET_KEY ? 'stripe_live' : 'stripe_dev_simulation',
      realmsCount: REALMS.length,
      stationsCount: totalStations,
      amuletsCatalogCount: Object.keys(REALM_AMULETS).length,
      danaPledgePercent: DANA_RATE * 100,
      timestamp: new Date().toISOString(),
    });
  });

  // 2. 22-Realm World Bible Catalog, 66 Bespoke Stations & 22 Blessing Amulet Specs
  app.get('/api/realms', (req, res) => {
    const intention = typeof req.query.intention === 'string' ? req.query.intention : null;
    const base = intention && intention !== 'All' ? REALMS.filter((r) => r.intention === intention) : REALMS;
    const list = base.map((realm) => ({
      ...realm,
      freeRoamEnabled: true,
      stations: REALM_STATIONS[realm.id] || [],
      amuletSpec: REALM_AMULETS[realm.id] || null,
    }));
    res.json({ realms: list, count: list.length });
  });

  app.get('/api/realms/:id', (req, res) => {
    const realm = REALMS.find((r) => r.id === req.params.id);
    if (!realm) return res.status(404).json({ error: 'Realm not found' });
    const offerings = db
      .prepare(
        `SELECT id, user_id, realm_id, patron_name, category_label, offering_name,
                is_persistent_30d, expires_at, x_pos, z_pos, rejoice_count, gift_token, created_at
         FROM offerings WHERE realm_id = ? ORDER BY created_at DESC LIMIT 80`
      )
      .all(realm.id);
    res.json({
      realm: {
        ...realm,
        freeRoamEnabled: true,
        stations: REALM_STATIONS[realm.id] || [],
        amuletSpec: REALM_AMULETS[realm.id] || null,
      },
      offerings,
    });
  });

  app.get('/api/realms/:id/stations', (req, res) => {
    const realm = REALMS.find((r) => r.id === req.params.id);
    if (!realm) return res.status(404).json({ error: 'Realm not found' });
    res.json({
      realmId: realm.id,
      realmName: realm.name,
      freeRoamEnabled: true,
      stations: REALM_STATIONS[realm.id] || [],
      amuletSpec: REALM_AMULETS[realm.id] || null,
    });
  });

  const performStationSchema = z.object({
    userId: z.string().min(2).max(80).optional(),
    pilgrimName: z.string().min(1).max(48).optional(),
    dedication: z.string().max(240).optional().default(''),
  });

  // Perform a Bespoke Deity Station Ritual -> Broadcast 3D FX, Mint Printable Amulet & Sync to Supabase Storage
  app.post('/api/realms/:id/stations/:stationId/perform', async (req, res) => {
    const realm = REALMS.find((r) => r.id === req.params.id);
    if (!realm) return res.status(404).json({ error: 'Realm not found' });

    const stations = REALM_STATIONS[realm.id] || [];
    const station = stations.find((s) => s.stationId === req.params.stationId);
    if (!station) return res.status(404).json({ error: 'Sacred station not found in this realm' });

    const parsed = performStationSchema.safeParse(req.body || {});
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid station ritual payload', details: parsed.error.flatten() });
    }

    const userId = parsed.data.userId || req.pilgrim?.userId || 'guest-pilgrim';
    const user = ensureUser(userId);
    const rawName = parsed.data.pilgrimName?.trim() || user.display_name || 'Pilgrim of the Lotus';
    const mod = moderateDisplayName(rawName);
    const pilgrimName = mod.ok ? mod.cleaned : 'Pilgrim of the Lotus';

    const ritualId = crypto.randomUUID();
    const amuletId = crypto.randomUUID();
    const serialNumber = generateAmuletSerial(realm.number);
    const nowIso = new Date().toISOString();
    const lunarDateLabel = getLunarDateLabel();
    const amuletSpec = REALM_AMULETS[realm.id] || REALM_AMULETS.shakyamuni;
    const encDedication = encryptSecret(parsed.data.dedication || '');

    db.prepare(
      `INSERT INTO blessed_amulets (
        id, serial_number, user_id, realm_id, station_id, pilgrim_name,
        dedication_encrypted, amulet_title, chinese_title, artifact_format,
        lunar_date_label, issued_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      amuletId,
      serialNumber,
      userId,
      realm.id,
      station.stationId,
      pilgrimName,
      encDedication,
      amuletSpec.amuletTitle,
      amuletSpec.chineseTitle,
      amuletSpec.artifactFormat,
      lunarDateLabel,
      nowIso
    );

    db.prepare(
      `INSERT INTO station_rituals (
        id, user_id, realm_id, station_id, action_key, dedication_encrypted, amulet_id, performed_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(ritualId, userId, realm.id, station.stationId, station.uniqueActivity.actionKey, encDedication, amuletId, nowIso);

    const svgMarkup = renderAmuletSvg({
      serialNumber,
      realmId: realm.id,
      stationId: station.stationId,
      pilgrimName,
      dedication: parsed.data.dedication || '',
      issuedAtIso: nowIso,
      lunarDateLabel,
    });

    const supabaseMirror = await syncAmuletToSupabase({
      id: amuletId,
      serialNumber,
      userId,
      realmId: realm.id,
      stationId: station.stationId,
      pilgrimName,
      dedicationEncrypted: encDedication,
      amuletTitle: amuletSpec.amuletTitle,
      chineseTitle: amuletSpec.chineseTitle,
      artifactFormat: amuletSpec.artifactFormat,
      lunarDateLabel,
      issuedAt: nowIso,
      svgMarkup,
    });

    shardHub.broadcastStationRitual(realm.id, {
      userId,
      realmId: realm.id,
      stationId: station.stationId,
      actionKey: station.uniqueActivity.actionKey,
      visualShaderEffect: station.uniqueActivity.visualShaderEffect,
      audioCue: station.uniqueActivity.audioCue,
      amuletSerial: serialNumber,
    });

    res.status(201).json({
      ritualId,
      realmId: realm.id,
      station,
      triggerPayload: {
        actionKey: station.uniqueActivity.actionKey,
        gestureType: station.uniqueActivity.gestureType,
        visualShaderEffect: station.uniqueActivity.visualShaderEffect,
        audioCue: station.uniqueActivity.audioCue,
      },
      blessedAmulet: {
        id: amuletId,
        serialNumber,
        pilgrimName,
        realmId: realm.id,
        stationId: station.stationId,
        amuletTitle: amuletSpec.amuletTitle,
        chineseTitle: amuletSpec.chineseTitle,
        artifactFormat: amuletSpec.artifactFormat,
        materialDescription: amuletSpec.materialDescription,
        mantraLine: amuletSpec.mantraLine,
        blessingVerse: amuletSpec.blessingVerse,
        printableDimensions: amuletSpec.printableDimensions,
        lunarDateLabel,
        issuedAt: nowIso,
        svgUrl: `/api/amulets/${amuletId}/svg`,
        printHtmlUrl: `/api/amulets/${amuletId}/print`,
        supabaseStoragePath: supabaseMirror.storagePath || null,
        supabaseSignedUrl: supabaseMirror.signedUrl || null,
      },
    });
  });

  // 2b. Sacred Blessing Amulets Catalog, Relic Vault, Dynamic SVG & Printable HTML/PDF
  app.get('/api/amulets/catalog', (_req, res) => {
    res.json({ amulets: Object.values(REALM_AMULETS), count: Object.keys(REALM_AMULETS).length });
  });

  app.get('/api/amulets/vault/:userId', (req, res) => {
    const rows = db
      .prepare(
        `SELECT id, serial_number, user_id, realm_id, station_id, pilgrim_name,
                amulet_title, chinese_title, artifact_format, lunar_date_label, issued_at
         FROM blessed_amulets WHERE user_id = ? ORDER BY issued_at DESC LIMIT 100`
      )
      .all(req.params.userId) as {
        id: string;
        serial_number: string;
        user_id: string;
        realm_id: string;
        station_id: string;
        pilgrim_name: string;
        amulet_title: string;
        chinese_title: string;
        artifact_format: string;
        lunar_date_label: string;
        issued_at: string;
      }[];

    res.json({
      userId: req.params.userId,
      count: rows.length,
      amulets: rows.map((r) => ({
        ...r,
        svgUrl: `/api/amulets/${r.id}/svg`,
        printHtmlUrl: `/api/amulets/${r.id}/print`,
      })),
    });
  });

  app.get('/api/amulets/:amuletId/svg', (req, res) => {
    const row = db
      .prepare('SELECT * FROM blessed_amulets WHERE id = ?')
      .get(req.params.amuletId) as
      | {
          id: string;
          serial_number: string;
          realm_id: string;
          station_id: string;
          pilgrim_name: string;
          dedication_encrypted: string;
          lunar_date_label: string;
          issued_at: string;
        }
      | undefined;
    if (!row) return res.status(404).json({ error: 'Blessed amulet not found' });

    const svg = renderAmuletSvg({
      serialNumber: row.serial_number,
      realmId: row.realm_id,
      stationId: row.station_id,
      pilgrimName: row.pilgrim_name,
      dedication: decryptSecret(row.dedication_encrypted),
      issuedAtIso: row.issued_at,
      lunarDateLabel: row.lunar_date_label,
    });
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.send(svg);
  });

  app.get('/api/amulets/:amuletId/print', (req, res) => {
    const row = db
      .prepare('SELECT * FROM blessed_amulets WHERE id = ?')
      .get(req.params.amuletId) as
      | {
          id: string;
          serial_number: string;
          realm_id: string;
          station_id: string;
          pilgrim_name: string;
          dedication_encrypted: string;
          amulet_title: string;
          lunar_date_label: string;
          issued_at: string;
        }
      | undefined;
    if (!row) return res.status(404).json({ error: 'Blessed amulet not found' });

    const svg = renderAmuletSvg({
      serialNumber: row.serial_number,
      realmId: row.realm_id,
      stationId: row.station_id,
      pilgrimName: row.pilgrim_name,
      dedication: decryptSecret(row.dedication_encrypted),
      issuedAtIso: row.issued_at,
      lunarDateLabel: row.lunar_date_label,
    });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(renderPrintableAmuletHtml(svg, row.amulet_title));
  });

  // 3. 8 Annual Grand Dharma Festivals & Subscription Plans Catalog
  app.get('/api/festivals', (_req, res) => {
    res.json({ festivals: GRAND_FESTIVALS, subscriptionPlans: Object.values(SUBSCRIPTION_PLANS) });
  });

  // 4. Regional Sun-Cycle Ceremony Schedule & Sky-Scroll Dedication Names
  app.get('/api/ceremonies/schedule', (req, res) => {
    const tz = typeof req.query.tz === 'string' ? req.query.tz : 'UTC';
    res.json(getRegionalSchedule(tz));
  });

  app.get('/api/ceremonies/:realmId/sky-scroll', (req, res) => {
    const realmId = req.params.realmId;
    const lampNames = db
      .prepare('SELECT DISTINCT patron_name FROM offerings WHERE realm_id = ? ORDER BY created_at DESC LIMIT 40')
      .all(realmId) as { patron_name: string }[];

    const subscriberRows = db
      .prepare("SELECT subscribed_names_json FROM users WHERE subscription_tier != 'none' LIMIT 40")
      .all() as { subscribed_names_json: string }[];

    const names = new Set<string>();
    for (const row of subscriberRows) {
      try {
        const parsed = JSON.parse(row.subscribed_names_json) as string[];
        parsed.forEach((n) => names.add(n));
      } catch {
        // ignore invalid json
      }
    }
    lampNames.forEach((r) => names.add(r.patron_name));
    names.add('All Sentient Beings · 法界一切眾生');

    res.json({ realmId, ascendingNames: Array.from(names).slice(0, 60) });
  });

  // 5. Enshrine Named Offering (with AI Etiquette Moderation, Private AES-256 Wish, & 12.5% Dana Ledger)
  const createOfferingSchema = z.object({
    userId: z.string().min(2).max(80),
    realmId: z.string(),
    patronName: z.string().min(2).max(48),
    categoryLabel: z.string().min(2).max(80),
    privateWish: z.string().max(300).optional().default(''),
    isPersistent30d: z.boolean().optional().default(false),
  });

  app.post('/api/offerings', (req, res) => {
    const parsed = createOfferingSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid offering payload', details: parsed.error.flatten() });
    }
    const { userId, realmId, patronName, categoryLabel, privateWish, isPersistent30d } = parsed.data;
    const realm = REALMS.find((r) => r.id === realmId);
    if (!realm) return res.status(404).json({ error: 'Unknown realmId' });

    const mod = moderateDisplayName(patronName);
    if (!mod.ok) return res.status(422).json({ error: mod.reason });

    ensureUser(userId);
    const id = crypto.randomUUID();
    const amountUsd = isPersistent30d ? realm.persistentOffering.priceUsd : realm.singleOffering.priceUsd;
    const danaUsd = Number((amountUsd * DANA_RATE).toFixed(2));
    const offeringName = isPersistent30d
      ? `${realm.persistentOffering.name} (${realm.persistentOffering.chineseName})`
      : `${realm.singleOffering.name} (${realm.singleOffering.chineseName})`;

    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + (isPersistent30d ? 30 : 1) * 86400 * 1000).toISOString();
    const xPos = Number(((Math.random() - 0.5) * 8.5).toFixed(2));
    const zPos = Number((1.5 + Math.random() * 6.5).toFixed(2));
    const giftToken = crypto.randomBytes(6).toString('hex');

    db.prepare(`
      INSERT INTO offerings (
        id, user_id, realm_id, patron_name, category_label, private_wish_encrypted,
        offering_name, amount_usd, dana_usd, is_persistent_30d, expires_at,
        x_pos, z_pos, rejoice_count, gift_token, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
    `).run(
      id,
      userId,
      realmId,
      mod.cleaned,
      categoryLabel,
      encryptSecret(privateWish),
      offeringName,
      amountUsd,
      danaUsd,
      isPersistent30d ? 1 : 0,
      expiresAt,
      xPos,
      zPos,
      giftToken,
      now
    );

    const danaId = crypto.randomUUID();
    db.prepare(
      'INSERT INTO dana_ledger (id, source_type, source_id, gross_usd, dana_usd, cause_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(danaId, 'offering', id, amountUsd, danaUsd, 'Global Buddhist Humanitarian & Reforestation Fund', now);

    // Fire-and-forget live mirror to Supabase Postgres when configured
    void syncOfferingToSupabase({
      id,
      userId,
      realmId,
      patronName: mod.cleaned,
      categoryLabel,
      privateWishEncrypted: encryptSecret(privateWish),
      offeringName,
      amountUsd,
      danaUsd,
      isPersistent30d,
      expiresAt,
      xPos,
      zPos,
      rejoiceCount: 1,
      giftToken,
      createdAt: now,
    });
    void syncDanaLedgerToSupabase({
      id: danaId,
      sourceType: 'offering',
      sourceId: id,
      grossUsd: amountUsd,
      danaUsd,
      causeName: 'Global Buddhist Humanitarian & Reforestation Fund',
      createdAt: now,
    });

    const publicOffering = {
      id,
      userId,
      realmId,
      patronName: mod.cleaned,
      categoryLabel,
      offeringName,
      amountUsd,
      danaUsd,
      isPersistent30d,
      expiresAt,
      xPos,
      zPos,
      rejoiceCount: 1,
      giftToken,
      createdAt: now,
    };

    shardHub.broadcastOfferingEnshrined(realmId, publicOffering);
    res.status(201).json({ offering: publicOffering });
  });

  // 6. Mudita Rejoice (隨喜讚嘆) on any 3D Lamp
  app.post('/api/offerings/:id/rejoice', (req, res) => {
    const row = db.prepare('SELECT id, realm_id, rejoice_count FROM offerings WHERE id = ?').get(req.params.id) as
      | { id: string; realm_id: string; rejoice_count: number }
      | undefined;
    if (!row) return res.status(404).json({ error: 'Offering not found' });

    const nextCount = row.rejoice_count + 1;
    db.prepare('UPDATE offerings SET rejoice_count = ? WHERE id = ?').run(nextCount, row.id);
    shardHub.broadcastRejoice(row.realm_id, row.id, nextCount);

    res.json({ id: row.id, realmId: row.realm_id, rejoiceCount: nextCount });
  });

  // 7. Resolve Gift-a-Blessing Link
  app.get('/api/gifts/:token', (req, res) => {
    const row = db
      .prepare(
        `SELECT id, realm_id, patron_name, category_label, offering_name, x_pos, z_pos, rejoice_count, created_at
         FROM offerings WHERE gift_token = ?`
      )
      .get(req.params.token);
    if (!row) return res.status(404).json({ error: 'Gift blessing link not found' });
    res.json({ gift: row });
  });

  // 8. Activate Perpetual Merit Subscription (All-Ceremony Registry)
  const subSchema = z.object({
    userId: z.string().min(2).max(80),
    tier: z.enum(['lotus_individual', 'mandala_family', 'dharma_pillar']),
    names: z.array(z.string().min(2).max(48)).min(1).max(12),
    regionTz: z.string().optional().default('UTC'),
  });

  app.post('/api/subscriptions', (req, res) => {
    const parsed = subSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid subscription payload', details: parsed.error.flatten() });
    }
    const { userId, tier, names, regionTz } = parsed.data;
    const plan = SUBSCRIPTION_PLANS[tier];

    const cleanedNames: string[] = [];
    for (const rawName of names.slice(0, plan.maxNames)) {
      const m = moderateDisplayName(rawName);
      if (!m.ok) return res.status(422).json({ error: m.reason });
      cleanedNames.push(m.cleaned);
    }

    ensureUser(userId, regionTz);
    db.prepare('UPDATE users SET subscription_tier = ?, subscribed_names_json = ?, region_tz = ? WHERE id = ?').run(
      tier,
      JSON.stringify(cleanedNames),
      regionTz,
      userId
    );

    const danaUsd = Number((plan.priceUsd * DANA_RATE).toFixed(2));
    db.prepare(
      'INSERT INTO dana_ledger (id, source_type, source_id, gross_usd, dana_usd, cause_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(
      crypto.randomUUID(),
      'subscription',
      userId,
      plan.priceUsd,
      danaUsd,
      'Global Buddhist Humanitarian & Reforestation Fund',
      new Date().toISOString()
    );

    res.status(201).json({
      userId,
      plan,
      subscribedNames: cleanedNames,
      danaUsd,
    });
  });

  // 9. My Merit Book (功德簿) & Transparent Real-World Dana Ledger
  app.get('/api/merit-book/:userId', (req, res) => {
    const user = ensureUser(req.params.userId);
    const offerings = db
      .prepare(
        `SELECT id, realm_id, patron_name, category_label, offering_name, amount_usd, dana_usd,
                is_persistent_30d, expires_at, x_pos, z_pos, rejoice_count, gift_token, created_at
         FROM offerings WHERE user_id = ? ORDER BY created_at DESC`
      )
      .all(user.id) as { dana_usd: number }[];

    const userDana = offerings.reduce((acc, o) => acc + Number(o.dana_usd || 0), 0);
    const memories = getUserMemorySummaries(user.id);

    res.json({
      userId: user.id,
      subscriptionTier: user.subscription_tier,
      subscribedNames: JSON.parse(user.subscribed_names_json || '[]'),
      offerings,
      totalUserDanaUsd: Number(userDana.toFixed(2)),
      continuityMemoryCount: memories.length,
    });
  });

  app.get('/api/dana/ledger', (_req, res) => {
    const totals = db
      .prepare('SELECT COALESCE(SUM(gross_usd), 0) as gross, COALESCE(SUM(dana_usd), 0) as dana, COUNT(*) as entries FROM dana_ledger')
      .get() as { gross: number; dana: number; entries: number };
    const recent = db.prepare('SELECT * FROM dana_ledger ORDER BY created_at DESC LIMIT 20').all();
    res.json({
      pledgePercent: DANA_RATE * 100,
      totalGrossUsd: Number(totals.gross.toFixed(2)),
      totalDanaUsd: Number(totals.dana.toFixed(2)),
      entriesCount: totals.entries,
      recent,
    });
  });

  // 10. Scripture-Grounded Deity Communion & Sovereign Memory Wipe
  const communeSchema = z.object({
    userId: z.string().min(2).max(80),
    query: z.string().min(2).max(600),
    regionTz: z.string().optional(),
  });

  app.post('/api/deities/:realmId/commune', async (req, res) => {
    const parsed = communeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid communion inquiry', details: parsed.error.flatten() });
    }
    try {
      const result = await handleDeityCommunion({
        userId: parsed.data.userId,
        realmId: req.params.realmId,
        query: parsed.data.query,
        regionTz: parsed.data.regionTz,
      });
      res.json(result);
    } catch (err) {
      const e = err as Error & { statusCode?: number };
      res.status(e.statusCode || 500).json({ error: e.message });
    }
  });

  app.delete('/api/deities/memory/:userId', (req, res) => {
    const deleted = wipeUserMemory(req.params.userId);
    res.json({ wiped: true, deletedEntries: deleted });
  });

  // 11. Sacred Natal Dharma Alignment & Birth-Mandala Reading (本命佛與因緣星盤)
  const natalSchema = z.object({
    userId: z.string().min(2).max(80).optional(),
    birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD'),
    birthHour: z.number().int().min(0).max(23).optional(),
  });

  app.post('/api/alignment/reading', (req, res) => {
    const parsed = natalSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid birth date payload', details: parsed.error.flatten() });
    }
    try {
      const reading = computeNatalDharmaReading(parsed.data.birthDate, parsed.data.birthHour);
      if (parsed.data.userId) {
        ensureUser(parsed.data.userId);
        db.prepare(
          `INSERT INTO natal_alignments (user_id, birth_date_encrypted, birth_hour, guardian_realm_id, pilgrim_aura_hex, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(user_id) DO UPDATE SET
             birth_date_encrypted = excluded.birth_date_encrypted,
             birth_hour = excluded.birth_hour,
             guardian_realm_id = excluded.guardian_realm_id,
             pilgrim_aura_hex = excluded.pilgrim_aura_hex,
             updated_at = excluded.updated_at`
        ).run(
          parsed.data.userId,
          encryptSecret(parsed.data.birthDate),
          parsed.data.birthHour ?? null,
          reading.lifelongGuardian.realmId,
          reading.fiveElement.pilgrimAuraHex,
          new Date().toISOString()
        );
      }
      res.json({ reading });
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
    }
  });

  app.get('/api/alignment/:userId', (req, res) => {
    const row = db
      .prepare('SELECT birth_date_encrypted, birth_hour FROM natal_alignments WHERE user_id = ?')
      .get(req.params.userId) as { birth_date_encrypted: string; birth_hour: number | null } | undefined;
    if (!row) return res.status(404).json({ error: 'No saved natal alignment for user' });
    const dob = decryptSecret(row.birth_date_encrypted);
    const reading = computeNatalDharmaReading(dob, row.birth_hour ?? undefined);
    res.json({ userId: req.params.userId, reading });
  });

  // 12. Stripe Core Global Checkout (Cards, Apple/Google Pay, Alipay, WeChat Pay, Link)
  const checkoutSchema = z.object({
    userId: z.string().min(2).max(80).optional(),
    kind: z.enum(['offering_single', 'offering_30d', 'subscription']),
    realmId: z.string().optional(),
    tier: z.enum(['lotus_individual', 'mandala_family', 'dharma_pillar']).optional(),
    successUrl: z.string().url().optional(),
    cancelUrl: z.string().url().optional(),
  });

  app.post('/api/payments/checkout', async (req, res) => {
    const parsed = checkoutSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid checkout payload', details: parsed.error.flatten() });
    }
    const { kind, realmId, tier } = parsed.data;
    const userId = parsed.data.userId || req.pilgrim?.userId || 'guest-pilgrim';
    const baseFrontend = process.env.FRONTEND_BASE_URL || 'https://dharmadhatu.app';
    const successUrl = parsed.data.successUrl || `${baseFrontend}/merit-book?status=blessed`;
    const cancelUrl = parsed.data.cancelUrl || `${baseFrontend}/sanctuary`;

    try {
      if (kind === 'subscription') {
        const plan = SUBSCRIPTION_PLANS[tier || 'lotus_individual'];
        const session = await createStripeCheckoutSession({
          mode: 'subscription',
          userId,
          itemName: `Dharmadhatu ${plan.name}`,
          amountUsd: plan.priceUsd,
          successUrl,
          cancelUrl,
          metadata: { kind, tier: plan.id, userId, danaPercent: '12.5' },
        });
        return res.status(201).json({ checkout: session, plan });
      }

      const realm = REALMS.find((r) => r.id === (realmId || 'shakyamuni'));
      if (!realm) return res.status(404).json({ error: 'Realm not found for offering checkout' });
      const offering = kind === 'offering_30d' ? realm.persistentOffering : realm.singleOffering;
      const session = await createStripeCheckoutSession({
        mode: 'payment',
        userId,
        itemName: `${offering.name} (${offering.chineseName}) — ${realm.name}`,
        amountUsd: offering.priceUsd,
        successUrl,
        cancelUrl,
        metadata: { kind, realmId: realm.id, userId, danaPercent: '12.5' },
      });
      return res.status(201).json({ checkout: session, offering, realmId: realm.id });
    } catch (err) {
      return res.status(502).json({ error: (err as Error).message });
    }
  });

  // 13. Verified Stripe Webhook Handler (writes 12.5% Dana Ledger on checkout.session.completed)
  app.post('/api/webhooks/stripe', (req, res) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const rawBody = (req as express.Request & { rawBody?: string }).rawBody || JSON.stringify(req.body || {});
    if (webhookSecret) {
      const sig = typeof req.headers['stripe-signature'] === 'string' ? req.headers['stripe-signature'] : undefined;
      if (!verifyStripeWebhookSignature(rawBody, sig, webhookSecret)) {
        return res.status(400).json({ error: 'Invalid Stripe webhook signature' });
      }
    }

    const eventType = req.body?.type || 'unknown';
    if (eventType === 'checkout.session.completed') {
      const sessionObj = req.body?.data?.object || {};
      const amountTotal = Number(sessionObj.amount_total || 0) / 100;
      const sourceId = String(sessionObj.id || crypto.randomUUID());
      const sourceType = sessionObj.mode === 'subscription' ? 'subscription' : 'offering';
      if (amountTotal > 0) {
        const danaUsd = Number((amountTotal * DANA_RATE).toFixed(2));
        db.prepare(
          'INSERT INTO dana_ledger (id, source_type, source_id, gross_usd, dana_usd, cause_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ).run(
          crypto.randomUUID(),
          sourceType,
          sourceId,
          amountTotal,
          danaUsd,
          'Global Buddhist Humanitarian & Reforestation Fund',
          new Date().toISOString()
        );
      }
    }

    res.json({ received: true, eventType, verified: Boolean(webhookSecret) });
  });

  return { app, httpServer, shardHub };
}

// Start standalone server when executed directly
const isMain = process.argv[1]?.endsWith('server.ts') || process.argv[1]?.endsWith('server.js');
if (isMain) {
  const port = Number(process.env.PORT || 4000);
  const { httpServer } = createDharmadhatuServer();
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Dharmadhatu Backend API & WebSocket Shard listening on http://0.0.0.0:${port}`);
  });
}
