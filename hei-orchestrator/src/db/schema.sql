-- REFERENCE SCHEMA. Replace with your real D1 schema, then adapt src/db/sqlBuilder.ts to match.
-- Get your current one with:
--   npx wrangler d1 execute <DB> --remote --command "SELECT name, sql FROM sqlite_master WHERE type='table'"
CREATE TABLE IF NOT EXISTS institutions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_name TEXT,
  type TEXT NOT NULL CHECK (type IN ('public','private')),
  category TEXT, city TEXT, province TEXT, region TEXT,
  website TEXT, description TEXT,
  programs_json TEXT, tuition_note TEXT,
  contact_email TEXT, contact_phone TEXT, address TEXT,
  headline TEXT, summary TEXT, highlights_json TEXT,
  scholarships_overview TEXT, disclaimer TEXT,
  source_urls_json TEXT,
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS scholarships (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  institution_id INTEGER NOT NULL REFERENCES institutions(id),
  slug TEXT NOT NULL,
  name TEXT NOT NULL, provider TEXT, type TEXT,
  benefits TEXT, eligibility_json TEXT,
  required_documents_json TEXT, how_to_apply_json TEXT,
  deadline TEXT, source_url TEXT,
  overview TEXT, who_can_apply_json TEXT, tips_json TEXT, deadline_note TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT,
  UNIQUE (institution_id, slug)
);
