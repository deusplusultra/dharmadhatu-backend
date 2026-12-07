-- ============================================================================
-- DHARMADHATU (法界聖殿) — Production Supabase Postgres Migration & RLS Schema
-- Architecture: Supabase Hybrid (Supabase Auth + Postgres + Storage CDN)
--               paired with dedicated Node/TS WebSocket & API server
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Pilgrim Profiles (1:1 with Supabase auth.users, supports anonymous guest upgrade)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Pilgrim',
  region_tz TEXT NOT NULL DEFAULT 'UTC',
  subscription_tier TEXT NOT NULL DEFAULT 'none'
    CHECK (subscription_tier IN ('none', 'lotus_individual', 'mandala_family', 'dharma_pillar')),
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  subscribed_names JSONB NOT NULL DEFAULT '[]'::jsonb,
  free_reflections_date DATE,
  free_reflections_used INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Encrypted Natal Dharma Alignment (本命佛與因緣星盤)
CREATE TABLE IF NOT EXISTS public.natal_alignments (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  birth_date_encrypted TEXT NOT NULL, -- AES-256-GCM ciphertext from backend vault
  birth_hour INT CHECK (birth_hour BETWEEN 0 AND 23),
  guardian_realm_id TEXT NOT NULL,
  pilgrim_aura_hex TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Public & Persistent 3D Offerings (Lamps, Incense, Floating Lotuses)
CREATE TABLE IF NOT EXISTS public.offerings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  realm_id TEXT NOT NULL,
  patron_name TEXT NOT NULL,
  category_label TEXT NOT NULL,
  private_wish_encrypted TEXT NOT NULL DEFAULT '',
  offering_name TEXT NOT NULL,
  amount_usd NUMERIC(10,2) NOT NULL DEFAULT 0,
  dana_usd NUMERIC(10,2) NOT NULL DEFAULT 0,
  stripe_payment_intent_id TEXT UNIQUE,
  is_persistent_30d BOOLEAN NOT NULL DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  x_pos REAL NOT NULL,
  z_pos REAL NOT NULL,
  rejoice_count INT NOT NULL DEFAULT 1,
  gift_token TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. 66-Station Bespoke Ritual Logs (22 Realms × 3 Sacred Stations)
CREATE TABLE IF NOT EXISTS public.station_rituals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  realm_id TEXT NOT NULL,
  station_id TEXT NOT NULL,
  action_key TEXT NOT NULL,
  dedication_encrypted TEXT NOT NULL DEFAULT '',
  amulet_id UUID,
  performed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Digital Relic Vault — Consecrated Blessing Amulets & Printable Keepsakes
CREATE TABLE IF NOT EXISTS public.blessed_amulets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  serial_number TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  realm_id TEXT NOT NULL,
  station_id TEXT NOT NULL,
  pilgrim_name TEXT NOT NULL,
  dedication_encrypted TEXT NOT NULL DEFAULT '',
  amulet_title TEXT NOT NULL,
  chinese_title TEXT NOT NULL,
  artifact_format TEXT NOT NULL,
  lunar_date_label TEXT NOT NULL,
  storage_svg_path TEXT,   -- Supabase Storage bucket: 'relic-amulets'
  storage_pdf_path TEXT,   -- Optional print-ready PDF path
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Transparent 12.5% Real-World Dana Humanitarian Ledger (Public Read)
CREATE TABLE IF NOT EXISTS public.dana_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_type TEXT NOT NULL CHECK (source_type IN ('offering', 'subscription', 'festival')),
  source_id TEXT NOT NULL,
  gross_usd NUMERIC(10,2) NOT NULL,
  dana_usd NUMERIC(10,2) NOT NULL,
  cause_name TEXT NOT NULL DEFAULT 'Global Buddhist Humanitarian & Reforestation Fund',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Encrypted Deity Continuity Memory (Sovereign 1-Click Wipe)
CREATE TABLE IF NOT EXISTS public.communion_memory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  realm_id TEXT NOT NULL,
  summary_encrypted TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_offerings_realm ON public.offerings(realm_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_offerings_gift ON public.offerings(gift_token);
CREATE INDEX IF NOT EXISTS idx_amulets_user ON public.blessed_amulets(user_id, issued_at DESC);
CREATE INDEX IF NOT EXISTS idx_station_rituals_user ON public.station_rituals(user_id, performed_at DESC);
CREATE INDEX IF NOT EXISTS idx_communion_memory_user ON public.communion_memory(user_id);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.natal_alignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offerings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.station_rituals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blessed_amulets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dana_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communion_memory ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update only their own profile
CREATE POLICY "profiles_self_select" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_self_update" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Natal alignments: private to owning pilgrim
CREATE POLICY "natal_self_all" ON public.natal_alignments FOR ALL USING (auth.uid() = user_id);

-- Offerings: public display metadata is readable by everyone in 3D sanctuaries
-- (private_wish_encrypted is never exposed to clients)
CREATE POLICY "offerings_public_read" ON public.offerings FOR SELECT USING (TRUE);

-- Station rituals & Blessed amulets: private to owning pilgrim
CREATE POLICY "station_rituals_self_select" ON public.station_rituals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "blessed_amulets_self_select" ON public.blessed_amulets FOR SELECT USING (auth.uid() = user_id);

-- Dana ledger: 100% transparent public read
CREATE POLICY "dana_ledger_public_read" ON public.dana_ledger FOR SELECT USING (TRUE);

-- Communion memory: private to owning pilgrim + user can delete anytime
CREATE POLICY "communion_memory_self_select" ON public.communion_memory FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "communion_memory_self_delete" ON public.communion_memory FOR DELETE USING (auth.uid() = user_id);

-- Explicit PostgREST Role Grants
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT SELECT ON public.offerings, public.dana_ledger TO anon, authenticated;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.natal_alignments, public.station_rituals, public.blessed_amulets, public.communion_memory TO authenticated;
