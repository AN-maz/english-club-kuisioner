# Migrasi: Google Sheets → Supabase

## Yang Sudah Diubah

- `src/lib/api.ts` → sekarang pakai Supabase REST API (bukan Apps Script lagi)
- `.env.example` → variabel baru: `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`
- `backend/supabase-setup.sql` → SQL untuk buat table di Supabase

## Langkah Setup

### 1. Buat Project Supabase (5 menit)

1. Buka https://supabase.com → login (pakai Google account)
2. Klik **"New project"**
3. Isi:
   - Name: `english-club-kuisioner`
   - Database password: (buat yang kuat, simpan)
   - Region: pilih yang dekat (Singapore / Asia Pacific)
4. Tunggu ~1-2 menit sampai project siap

### 2. Jalankan SQL (2 menit)

1. Di Supabase dashboard → klik **"SQL Editor"** (ikon `</>` di sidebar)
2. Klik **"New query"**
3. Copy-paste seluruh isi file `backend/supabase-setup.sql`
4. Klik **"Run"**
5. Seharusnya muncul: `CREATE TABLE`, `ALTER TABLE`, `CREATE POLICY` (x4) — semua sukses

### 3. Copy API Credentials

1. Di Supabase dashboard → klik **"Settings"** (gear icon) → **"API"**
2. Copy dua hal ini:
   - **Project URL**: format `https://xxxxxxx.supabase.co`
   - **anon public key**: string panjang (ini BUKAN secret, aman di client-side)

### 4. Set Environment Variables

**Opsi A: Deploy via Cloudflare Pages (recommended)**
   - Cloudflare Dashboard → `english-club-kusioner` → Settings → Builds
   - Di "Build variables" tambah:
     - `VITE_SUPABASE_URL` = `https://xxxxxxx.supabase.co`
     - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOi...` (anon key)
   - Hapus variabel lama (`VITE_API_URL`, `VITE_SECRET_TOKEN`)
   - Trigger new deployment

**Opsi B: Build local + upload**
   - Edit file `.env` di project:
     ```
     VITE_SUPABASE_URL=https://xxxxxxx.supabase.co
     VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
     ```
   - `npm run build`
   - Deploy `dist/` ke Cloudflare

### 5. Test

1. Buka https://kuisioner-ec.developur.art/
2. Isi form lengkap → submit
3. Cek di Supabase dashboard → **"Table Editor"** → table `responses`
4. Baris baru harusnya muncul

## Lihat Data / Export

- **Supabase Dashboard → Table Editor → responses**
  - Lihat semua response
  - Filter, sort, search
  - Klik kanan → "Export" → CSV
- **SQL query manual:**
  ```sql
  SELECT * FROM responses ORDER BY created_at DESC LIMIT 50;
  ```

## Keamanan

| Aspect | Status |
|--------|--------|
| Insert (tulis) | Open — siapa saja bisa submit (form publik) |
| Read (baca) | Hanya authenticated user (organizer) |
| Anon key | BUKAN secret — hanya bisa insert, tidak bisa read |
| Data di transit | HTTPS (encrypted) |

## Rollback (kalau mau balik ke Google Sheets)

- `git checkout src/lib/api.ts` → balik ke versi Apps Script
- Hapus Supabase env vars, balik ke `VITE_API_URL` + `VITE_SECRET_TOKEN`
