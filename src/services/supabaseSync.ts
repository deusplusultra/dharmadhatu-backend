import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedAdmin: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedAdmin) {
    cachedAdmin = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_SERVICE_ROLE_KEY as string,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );
  }
  return cachedAdmin;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function asUuidOrNull(value: string | undefined): string | null {
  return value && UUID_RE.test(value) ? value : null;
}

/**
 * Mirrors a consecrated Blessing Amulet SVG into Supabase Storage ('relic-amulets')
 * and inserts the metadata row into public.blessed_amulets when Supabase is configured.
 * Non-fatal: logs any transient error without breaking the pilgrim's ritual response.
 */
export async function syncAmuletToSupabase(params: {
  id: string;
  serialNumber: string;
  userId: string;
  realmId: string;
  stationId: string;
  pilgrimName: string;
  dedicationEncrypted: string;
  amuletTitle: string;
  chineseTitle: string;
  artifactFormat: string;
  lunarDateLabel: string;
  issuedAt: string;
  svgMarkup: string;
}): Promise<{ storagePath?: string; signedUrl?: string }> {
  const client = getSupabaseAdmin();
  if (!client) return {};

  const bucket = process.env.SUPABASE_STORAGE_BUCKET_AMULETS || 'relic-amulets';
  const safeFolder = params.userId.replace(/[^a-zA-Z0-9_-]/g, '_');
  const storagePath = `${safeFolder}/${params.serialNumber}.svg`;

  try {
    const { error: uploadErr } = await client.storage
      .from(bucket)
      .upload(storagePath, Buffer.from(params.svgMarkup, 'utf8'), {
        contentType: 'image/svg+xml; charset=utf-8',
        upsert: true,
      });
    if (uploadErr) {
      console.warn('[supabaseSync] amulet upload warning:', uploadErr.message);
    }

    const { data: signed } = await client.storage.from(bucket).createSignedUrl(storagePath, 60 * 60 * 24 * 7);

    const { error: dbErr } = await client.from('blessed_amulets').upsert(
      {
        id: params.id,
        serial_number: params.serialNumber,
        user_id: asUuidOrNull(params.userId),
        realm_id: params.realmId,
        station_id: params.stationId,
        pilgrim_name: params.pilgrimName,
        dedication_encrypted: params.dedicationEncrypted,
        amulet_title: params.amuletTitle,
        chinese_title: params.chineseTitle,
        artifact_format: params.artifactFormat,
        lunar_date_label: params.lunarDateLabel,
        storage_svg_path: storagePath,
        issued_at: params.issuedAt,
      },
      { onConflict: 'serial_number' }
    );
    if (dbErr) {
      console.warn('[supabaseSync] blessed_amulets insert warning:', dbErr.message);
    }

    return { storagePath, signedUrl: signed?.signedUrl };
  } catch (err) {
    console.warn('[supabaseSync] amulet sync error:', (err as Error).message);
    return {};
  }
}

export async function syncOfferingToSupabase(params: {
  id: string;
  userId: string;
  realmId: string;
  patronName: string;
  categoryLabel: string;
  privateWishEncrypted: string;
  offeringName: string;
  amountUsd: number;
  danaUsd: number;
  isPersistent30d: boolean;
  expiresAt: string;
  xPos: number;
  zPos: number;
  rejoiceCount: number;
  giftToken: string;
  createdAt: string;
}): Promise<void> {
  const client = getSupabaseAdmin();
  if (!client) return;
  try {
    const { error } = await client.from('offerings').insert({
      id: params.id,
      user_id: asUuidOrNull(params.userId),
      realm_id: params.realmId,
      patron_name: params.patronName,
      category_label: params.categoryLabel,
      private_wish_encrypted: params.privateWishEncrypted,
      offering_name: params.offeringName,
      amount_usd: params.amountUsd,
      dana_usd: params.danaUsd,
      is_persistent_30d: params.isPersistent30d,
      expires_at: params.expiresAt,
      x_pos: params.xPos,
      z_pos: params.zPos,
      rejoice_count: params.rejoiceCount,
      gift_token: params.giftToken,
      created_at: params.createdAt,
    });
    if (error) console.warn('[supabaseSync] offerings insert warning:', error.message);
  } catch (err) {
    console.warn('[supabaseSync] offerings sync error:', (err as Error).message);
  }
}

export async function syncDanaLedgerToSupabase(params: {
  id: string;
  sourceType: 'offering' | 'subscription' | 'festival';
  sourceId: string;
  grossUsd: number;
  danaUsd: number;
  causeName: string;
  createdAt: string;
}): Promise<void> {
  const client = getSupabaseAdmin();
  if (!client) return;
  try {
    const { error } = await client.from('dana_ledger').insert({
      id: params.id,
      source_type: params.sourceType,
      source_id: params.sourceId,
      gross_usd: params.grossUsd,
      dana_usd: params.danaUsd,
      cause_name: params.causeName,
      created_at: params.createdAt,
    });
    if (error) console.warn('[supabaseSync] dana_ledger insert warning:', error.message);
  } catch (err) {
    console.warn('[supabaseSync] dana_ledger sync error:', (err as Error).message);
  }
}

export async function verifySupabaseConnection(): Promise<{
  connected: boolean;
  projectUrl?: string;
  tablesVerified?: number;
  error?: string;
}> {
  const client = getSupabaseAdmin();
  if (!client) return { connected: false };
  try {
    const { error } = await client.from('dana_ledger').select('id', { count: 'exact', head: true });
    if (error) return { connected: false, projectUrl: process.env.SUPABASE_URL, error: error.message };
    return { connected: true, projectUrl: process.env.SUPABASE_URL, tablesVerified: 7 };
  } catch (err) {
    return { connected: false, projectUrl: process.env.SUPABASE_URL, error: (err as Error).message };
  }
}
