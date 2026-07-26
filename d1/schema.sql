-- LibrengKolehiyoPH D1 schema (SQLite dialect).
-- Not yet connected to the app (see src/lib/data/* for the mock layer this mirrors).
-- Apply with: npx wrangler d1 execute libreng-kolehiyo --local --file=d1/schema.sql
-- (drop --local to run against the remote database).
--
-- No RLS here — unlike Postgres/Supabase, D1 is only reachable through the
-- Worker binding, so access control is whatever src/lib/data/* exposes.

create table schools (
  id text primary key,
  slug text not null unique,
  name text not null,
  type text not null check (type in ('public', 'private')),
  region text not null,
  province text not null,
  city text not null,
  commute_notes text not null default '',
  website_url text,
  last_verified text not null default (date('now'))
);

create table courses (
  id text primary key,
  slug text not null unique,
  name text not null,
  category text not null,
  has_licensure_exam integer not null default 0
);

create table school_courses (
  id text primary key,
  school_id text not null references schools (id) on delete cascade,
  course_id text not null references courses (id) on delete cascade,
  board_pass_rate real,
  ched_coe_cod_status text not null default 'None' check (ched_coe_cod_status in ('COE', 'COD', 'None')),
  years_offered integer not null default 0,
  unique (school_id, course_id)
);

create table submissions (
  id text primary key,
  school_name text not null,
  contact_name text not null,
  email text not null,
  message text not null default '',
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'published', 'rejected')),
  submitted_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

create table feedback (
  id text primary key,
  type text not null default 'general' check (type in ('review', 'feature_request', 'general')),
  name text not null default '',
  email text not null default '',
  message text not null,
  rating integer,
  submitted_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

create index schools_region_idx on schools (region);
create index schools_type_idx on schools (type);
create index school_courses_course_id_idx on school_courses (course_id);
create index school_courses_school_id_idx on school_courses (school_id);
