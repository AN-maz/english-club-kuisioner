-- ============================================================
-- Supabase Setup: English Club Kuisioner
-- Jalankan ini di Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. Buat table
create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null,
  nim text not null,
  jurusan text not null,
  angkatan text not null,
  contact_type text not null check (contact_type in ('whatsapp', 'email')),
  contact_value text not null,
  q1 text default '',
  q2 text default '',
  q3 text default '',
  q3_other text default '',
  q4 text default '',
  q5 text default '',
  q6 text default '',
  q6_other text default '',
  q7 text default '',
  q8 text default '',
  q9 text default '',
  q9_other text default '',
  q10 text default '',
  q11 text default '',
  q12 text default '',
  q12_other text default '',
  q13 text default '',
  q14 text default '',
  q14_other text default '',
  q15 text default '',
  q16 text default '',
  q17 text default '',
  q18 text default '',
  q19 text default '',
  q19_other text default '',
  q20 text default ''
);

-- 2. Enable Row Level Security
alter table public.responses enable row level security;

-- 3. Policy: Allow INSERT for anyone (form submission)
--    Ini intentional — form bisa diisi siapa saja
create policy "Allow public insert"
  on public.responses
  for insert
  to anon, authenticated
  using (true);

-- 4. Policy: SELECT only for authenticated users
--    (organizer yang login ke Supabase bisa lihat data)
create policy "Authenticated select only"
  on public.responses
  for select
  to authenticated
  using (true);

-- 5. (Opsional) Policy: UPDATE/DELETE only for authenticated
create policy "Authenticated update"
  on public.responses
  for update
  to authenticated
  using (true);

create policy "Authenticated delete"
  on public.responses
  for delete
  to authenticated
  using (true);

-- ============================================================
-- SELESAI
-- ============================================================
-- Langkah selanjutnya:
-- 1. Copy "Project URL" dari Settings → API di Supabase dashboard
-- 2. Copy "anon" public key dari Settings → API
-- 3. Masukkan ke .env di project ini (lihat .env.example)
-- ============================================================
