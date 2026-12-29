-- Create responses table for English Club Kuisioner
create table public.responses (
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

-- Enable Row Level Security
alter table public.responses enable row level security;

-- Allow INSERT for anon (public form submission)
create policy "responses_insert_anon"
  on public.responses
  for insert
  to anon
  with check (true);

-- Allow SELECT only for authenticated users
create policy "responses_select_auth"
  on public.responses
  for select
  to authenticated
  using (true);
