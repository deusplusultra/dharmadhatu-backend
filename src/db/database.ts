import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'dharmadhatu.sqlite');
export const db = new DatabaseSync(DB_PATH);

// AES-256-GCM key for encrypting private heart wishes and Deity continuity memory at rest
const ENC_KEY = crypto
  .createHash('sha256')
  .update(process.env.VAULT_SECRET || 'dharmadhatu-dev-vault-key-change-in-production')
  .digest();

export function encryptSecret(plaintext: string): string {
  if (!plaintext) return '';
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', ENC_KEY, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}.${tag.toString('hex')}.${encrypted.toString('hex')}`;
}

export function decryptSecret(payload: string): string {
  if (!payload) return '';
  const [ivHex, tagHex, encHex] = payload.split('.');
  if (!ivHex || !tagHex || !encHex) return '';
  const decipher = crypto.createDecipheriv('aes-256-gcm', ENC_KEY, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encHex, 'hex')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
}

export function initDatabase(): void {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL DEFAULT 'Pilgrim',
      region_tz TEXT NOT NULL DEFAULT 'UTC',
      subscription_tier TEXT NOT NULL DEFAULT 'none',
      subscribed_names_json TEXT NOT NULL DEFAULT '[]',
      free_reflections_date TEXT NOT NULL DEFAULT '',
      free_reflections_used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS offerings (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      realm_id TEXT NOT NULL,
      patron_name TEXT NOT NULL,
      category_label TEXT NOT NULL,
      private_wish_encrypted TEXT NOT NULL DEFAULT '',
      offering_name TEXT NOT NULL,
      amount_usd REAL NOT NULL DEFAULT 0,
      dana_usd REAL NOT NULL DEFAULT 0,
      is_persistent_30d INTEGER NOT NULL DEFAULT 0,
      expires_at TEXT NOT NULL,
      x_pos REAL NOT NULL,
      z_pos REAL NOT NULL,
      rejoice_count INTEGER NOT NULL DEFAULT 1,
      gift_token TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS dana_ledger (
      id TEXT PRIMARY KEY,
      source_type TEXT NOT NULL,
      source_id TEXT NOT NULL,
      gross_usd REAL NOT NULL,
      dana_usd REAL NOT NULL,
      cause_name TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS communion_memory (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      realm_id TEXT NOT NULL,
      summary_encrypted TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ceremony_attendance (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      realm_id TEXT NOT NULL,
      service_slot TEXT NOT NULL,
      region_tz TEXT NOT NULL,
      joined_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS natal_alignments (
      user_id TEXT PRIMARY KEY,
      birth_date_encrypted TEXT NOT NULL,
      birth_hour INTEGER,
      guardian_realm_id TEXT NOT NULL,
      pilgrim_aura_hex TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS station_rituals (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      realm_id TEXT NOT NULL,
      station_id TEXT NOT NULL,
      action_key TEXT NOT NULL,
      dedication_encrypted TEXT NOT NULL DEFAULT '',
      amulet_id TEXT,
      performed_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS blessed_amulets (
      id TEXT PRIMARY KEY,
      serial_number TEXT NOT NULL UNIQUE,
      user_id TEXT NOT NULL,
      realm_id TEXT NOT NULL,
      station_id TEXT NOT NULL,
      pilgrim_name TEXT NOT NULL,
      dedication_encrypted TEXT NOT NULL DEFAULT '',
      amulet_title TEXT NOT NULL,
      chinese_title TEXT NOT NULL,
      artifact_format TEXT NOT NULL,
      lunar_date_label TEXT NOT NULL,
      issued_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_offerings_realm ON offerings(realm_id);
    CREATE INDEX IF NOT EXISTS idx_offerings_user ON offerings(user_id);
    CREATE INDEX IF NOT EXISTS idx_offerings_gift ON offerings(gift_token);
    CREATE INDEX IF NOT EXISTS idx_memory_user ON communion_memory(user_id);
    CREATE INDEX IF NOT EXISTS idx_station_rituals_user ON station_rituals(user_id);
    CREATE INDEX IF NOT EXISTS idx_amulets_user ON blessed_amulets(user_id);
  `);

  // Seed initial serene Sangha offerings if database is fresh
  const countRow = db.prepare('SELECT COUNT(*) as c FROM offerings').get() as { c: number };
  if (countRow.c === 0) {
    const now = new Date().toISOString();
    const exp = new Date(Date.now() + 30 * 86400 * 1000).toISOString();
    const insert = db.prepare(`
      INSERT INTO offerings (
        id, user_id, realm_id, patron_name, category_label, private_wish_encrypted,
        offering_name, amount_usd, dana_usd, is_persistent_30d, expires_at,
        x_pos, z_pos, rejoice_count, gift_token, created_at
      ) VALUES (?, ?, ?, ?, ?, '', ?, ?, ?, 1, ?, ?, ?, ?, ?, ?)
    `);

    const seeds = [
      ['seed-1', 'sangha', 'shakyamuni', 'Lin Shu-Fen & Family', 'Peace & Clarity · 平安吉祥', 'Ten-Thousand Buddhas Wisdom Lamp (萬佛光明燈)', 24, 3.0, -3.2, 2.5, 18],
      ['seed-2', 'sangha', 'shakyamuni', 'Kenji Takahashi', 'Wisdom & Study · 文昌智慧', 'Golden Sutra-Tracing Scroll (金字寫經供養)', 5, 0.63, 3.4, 4.2, 11],
      ['seed-3', 'sangha', 'guanyin', 'Chen Wei-Ting', 'Family Harmony · 闔家安康', 'Willow-Dew Purification Vase (楊枝甘露淨瓶)', 5, 0.63, -3.0, 3.0, 24],
      ['seed-4', 'sangha', 'medicine_buddha', 'Dr. Anand Patel', 'Healing & Longevity · 消災延壽', 'Seven-Tiered Healing Longevity Lamp (七層藥師消災延壽燈)', 28, 3.5, 3.1, 3.2, 31],
      ['seed-5', 'sangha', 'amitabha', 'In Memory of Grandmother Hsu', 'Loving Remembrance · 報恩超薦', 'Inscribed Golden Lotus Boat (極樂金蓮花燈)', 5, 0.63, -2.5, 4.5, 27],
      ['seed-6', 'sangha', 'acala', 'Haruto Sato', 'Obstacle-Clearing · 息災解厄', 'Inscribed Cedar Gomagi Fire Stick (祈願護摩木)', 5, 0.63, -2.4, -4.5, 19],
      ['seed-7', 'sangha', 'ksitigarbha', 'For Beloved Companion Momo', 'Loving Remembrance · 報恩超薦', 'Cavern River Memorial Lantern (報恩超薦河燈)', 6, 0.75, 2.8, 3.8, 22],
    ] as const;

    for (const s of seeds) {
      insert.run(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], exp, s[8], s[9], s[10], crypto.randomBytes(6).toString('hex'), now);
    }
  }
}

export function ensureUser(userId: string, regionTz = 'UTC'): {
  id: string;
  display_name: string;
  region_tz: string;
  subscription_tier: string;
  subscribed_names_json: string;
  free_reflections_date: string;
  free_reflections_used: number;
} {
  const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as
    | {
        id: string;
        display_name: string;
        region_tz: string;
        subscription_tier: string;
        subscribed_names_json: string;
        free_reflections_date: string;
        free_reflections_used: number;
      }
    | undefined;
  if (existing) return existing;

  const now = new Date().toISOString();
  db.prepare(
    'INSERT INTO users (id, display_name, region_tz, subscription_tier, subscribed_names_json, free_reflections_date, free_reflections_used, created_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?)'
  ).run(userId, 'Pilgrim', regionTz, 'none', '[]', '', now);

  return ensureUser(userId, regionTz);
}
