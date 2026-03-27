-- ============================================================
-- GolfGives — Supabase / PostgreSQL Schema
-- Run this in your Supabase SQL Editor to bootstrap the DB
-- ============================================================

-- ── USERS ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name                TEXT NOT NULL,
  email                    TEXT UNIQUE NOT NULL,
  password_hash            TEXT NOT NULL,
  role                     TEXT NOT NULL DEFAULT 'subscriber' CHECK (role IN ('subscriber', 'admin')),

  -- Subscription
  is_subscribed            BOOLEAN NOT NULL DEFAULT false,
  subscription_status      TEXT NOT NULL DEFAULT 'inactive'
                             CHECK (subscription_status IN ('active','inactive','cancelled','lapsed')),
  stripe_customer_id       TEXT,
  stripe_subscription_id   TEXT,

  -- Charity
  charity_id               UUID REFERENCES charities(id) ON DELETE SET NULL,
  charity_contribution_pct INTEGER NOT NULL DEFAULT 10 CHECK (charity_contribution_pct BETWEEN 10 AND 100),

  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── CHARITIES ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS charities (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  description   TEXT,
  image_url     TEXT,
  website_url   TEXT,
  is_active     BOOLEAN NOT NULL DEFAULT true,
  is_featured   BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── SCORES ────────────────────────────────────────────────────────
-- Rolling 5-score system; the service layer enforces the rolling limit.
CREATE TABLE IF NOT EXISTS scores (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  score       INTEGER NOT NULL CHECK (score BETWEEN 1 AND 45),
  played_at   DATE NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scores_user_date ON scores(user_id, played_at DESC);

-- ── DRAWS ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS draws (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  month             TEXT NOT NULL UNIQUE,         -- 'YYYY-MM'
  drawn_numbers     INTEGER[] NOT NULL,            -- e.g. {3,12,27,31,40}
  draw_type         TEXT NOT NULL DEFAULT 'random' CHECK (draw_type IN ('random','algorithmic')),
  total_pool        NUMERIC(10,2) NOT NULL DEFAULT 0,
  jackpot_carryover NUMERIC(10,2) NOT NULL DEFAULT 0,
  jackpot_rolled    BOOLEAN NOT NULL DEFAULT false,
  pools             JSONB,                          -- { five, four, three }
  status            TEXT NOT NULL DEFAULT 'pending'
                      CHECK (status IN ('pending','simulated','published')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── WINNERS ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS winners (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draw_id              UUID NOT NULL REFERENCES draws(id) ON DELETE CASCADE,
  user_id              UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tier                 INTEGER NOT NULL CHECK (tier IN (3, 4, 5)),
  prize_amount         NUMERIC(10,2) NOT NULL DEFAULT 0,

  -- Verification
  status               TEXT NOT NULL DEFAULT 'pending'
                         CHECK (status IN ('pending','proof_submitted','approved','rejected','paid')),
  verification_status  TEXT CHECK (verification_status IN ('approved','rejected')),
  proof_url            TEXT,
  verified_at          TIMESTAMPTZ,
  paid_at              TIMESTAMPTZ,

  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── CHARITY EVENTS (for charity profile pages) ─────────────────────
CREATE TABLE IF NOT EXISTS charity_events (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  charity_id  UUID NOT NULL REFERENCES charities(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT,
  event_date  DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── updated_at trigger ─────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Row Level Security (RLS) — enable & basic policies ─────────────
ALTER TABLE users    ENABLE ROW LEVEL SECURITY;
ALTER TABLE scores   ENABLE ROW LEVEL SECURITY;
ALTER TABLE winners  ENABLE ROW LEVEL SECURITY;

-- Users can read/update only their own row
CREATE POLICY "users: own row" ON users
  USING (auth.uid()::text = id::text);

-- Users can read/insert their own scores
CREATE POLICY "scores: own" ON scores
  USING (auth.uid()::text = user_id::text);

-- Winners visible to the winner themselves and admins
CREATE POLICY "winners: own" ON winners
  USING (auth.uid()::text = user_id::text);

-- Charities and draws are publicly readable
CREATE POLICY "charities: public read" ON charities FOR SELECT USING (true);
CREATE POLICY "draws: public read"     ON draws     FOR SELECT USING (status = 'published');
ALTER TABLE charities       ENABLE ROW LEVEL SECURITY;
ALTER TABLE draws           ENABLE ROW LEVEL SECURITY;
ALTER TABLE charity_events  ENABLE ROW LEVEL SECURITY;
CREATE POLICY "charity_events: public read" ON charity_events FOR SELECT USING (true);
