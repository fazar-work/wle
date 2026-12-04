# icantooth — Belajar Bahasa Inggris dari Nol ke IELTS Band 7.0+

**icantooth** adalah aplikasi web *mobile-first* yang dirancang untuk membawa murid Indonesia dari **NOL (CEFR A0)** hingga mencapai target **IELTS Band 7.0+** bersama **Coach icantooth**—tutor AI pribadi yang bertindak sebagai *diagnostician*, *planner*, *content creator*, *examiner*, dan *advisor*.

---

## Arsitektur & Fitur Fase 1 (MVP)

1. **Autentikasi & Profil Murid (`/masuk`, `/profil`)**
   - Login/Daftar dengan **Email + Kata Sandi** dan **Google OAuth** melalui Supabase Auth (`@supabase/ssr`).
   - Dilengkapi *Local Persistence Fallback* otomatis saat dijalankan di mesin lokal sebelum variabel Supabase diisi, sehingga aplikasi langsung dapat diuji tanpa hambatan.
   - Menyimpan target band, tanggal tes, waktu belajar harian, level CEFR (`A0–C2`), estimasi band 4 skill, kekuatan, kelemahan, pola kesalahan berulang, riwayat sesi, dan streak.
2. **Onboarding 5 Pertanyaan & Jalur Pemula Total (`/onboarding`)**
   - Menanyakan target IELTS & alasan, waktu realistis harian, pengalaman sebelumnya, skill yang paling ditakuti, dan gaya belajar.
   - Jika murid memilih **Pemula Total (Mulai dari NOL / A0)**, aplikasi langsung melewati tes panjang agar tidak membebani murid dan menyusun strategi fondasi A0.
3. **Tes Penempatan Adaptif 3 Tahap (`/tes-penempatan`)**
   - Mencakup *Vocabulary*, *Grammar*, dan *Reading* pendek dari mudah (`A1–A2`) → menengah (`B1`) → akademik (`B2–C1`), otomatis berhenti lebih awal jika murid banyak salah pada suatu tahap.
   - Ditutup dengan 1 tugas produksi singkat (**Menulis** atau **Berbicara** via *Web Speech API Speech-to-Text*).
4. **Laporan Level Transparan (`/laporan-level`)**
   - Menampilkan CEFR, estimasi band per skill (diberi label tegas **ESTIMASI AI**), 3 kekuatan, 3 kelemahan, jarak ke target band, rentang waktu realistis, dan keputusan strategis Coach.
5. **Sesi Belajar Materi Buatan AI Saat Itu Juga (`/belajar`, `/belajar/[sessionId]`)**
   - Mode **"Lanjut Belajar"** (AI memilih 1 fokus terbaik dari profil & pola kesalahan murid) atau **ketik topik sendiri**.
   - 7 komponen wajib: Tujuan 1 kalimat, Penjelasan sesuai level CEFR, Contoh kalimat natural (+ tombol audio pengucapan), Kesalahan umum penutur Indonesia, Latihan bertahap (Mudah → Sedang → Menantang), Tugas produksi wajib (Menulis/Berbicara), dan **Kunci jawaban yang dikunci di level server** hingga murid mengirim seluruh jawaban.
   - Setiap evaluasi mengeluarkan JSON terstruktur untuk memperbarui skor sesi, level/band baru, pola kesalahan berulang (`error_patterns`), serta antrean kartu *Spaced Repetition* (`review_items`).

---

## Tech Stack

- **Frontend**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + `next-themes` (Dark/Light Mode) + `lucide-react`
- **Backend / Database / Auth**: Supabase (PostgreSQL + Auth + Row Level Security penuh)
- **AI Engine**: Anthropic Claude API (`@anthropic-ai/sdk` di sisi server saja dengan proteksi `server-only` & *sliding-window rate limiter*)
- **Validasi**: `zod` untuk seluruh input endpoint dan validasi skema JSON respons AI

---

## Cara Instalasi & Menjalankan Secara Lokal

### 1. Instal Dependensi
```bash
npm install
```

### 2. Siapkan Environment Variable
Salin `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Isi variabel di dalam `.env.local`:

| Variabel | Wajib di Produksi | Keterangan |
| :--- | :---: | :--- |
| `ANTHROPIC_API_KEY` | Ya | API Key Anthropic Claude untuk pembuatan naskah karakter, materi, & evaluasi (hanya di server) |
| `ANTHROPIC_MODEL` | Opsional | Default `claude-sonnet-5-5` (otomatis *fallback* ke `claude-sonnet-4-6` / `claude-sonnet-4-5`) |
| `GEMINI_API_KEY` | Ya | API Key Google Gemini untuk suara studio real 5 karakter (`Puck`, `Kore`, `Orus`, `Charon`, `Aoede`) via Gemini TTS |
| `GEMINI_TTS_MODEL` | Opsional | Default `gemini-2.5-flash-preview-tts` |
| `NEXT_PUBLIC_SUPABASE_URL` | Ya | Project URL dari dashboard Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Ya | Anon/Public Key dari dashboard Supabase |
| `NEXT_PUBLIC_SITE_URL` | Opsional | URL aplikasi (default `http://localhost:3000`) |

> **Catatan Pengembangan Lokal**: Apabila `NEXT_PUBLIC_SUPABASE_URL` atau `ANTHROPIC_API_KEY` belum diisi, aplikasi tetap berjalan mulus menggunakan penyimpanan lokal `.data/local-store.json` dan mesin diagnostik lokal agar alur produk dapat langsung diuji.

### 3. Jalankan Migrasi Database Supabase (Untuk Cloud / Produksi)
1. Buka proyek di [Supabase Dashboard](https://supabase.com/dashboard) → menu **SQL Editor**.
2. Salin seluruh isi file `supabase/migrations/001_initial_schema.sql` lalu klik **Run**.
   - Ini akan membuat ke-11 tabel (`profiles`, `placement_results`, `roadmap_progress`, `sessions`, `exercises`, `answers`, `error_patterns`, `review_items`, `writing_submissions`, `speaking_attempts`, `weekly_reports`), trigger pembuatan profil otomatis, dan kebijakan **Row Level Security (RLS)** agar setiap murid hanya bisa mengakses datanya sendiri.
3. Untuk mengaktifkan **Login Google**: buka **Authentication → Providers → Google** di Supabase, masukkan Client ID & Secret Google Cloud, dan tambahkan `http://localhost:3000/auth/callback` (serta domain Vercel Anda) ke **Redirect URLs**.

### 4. Jalankan Server Development
```bash
npm run dev
```
Buka `http://localhost:3000` di browser (atau akses lewat HP di jaringan Wi-Fi yang sama untuk menguji tampilan *mobile-first*).

---

## Deploy ke Vercel

1. Push repositori ke GitHub/GitLab.
2. Import proyek di Vercel.
3. Masukkan seluruh *environment variable* (`ANTHROPIC_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`) di pengaturan proyek Vercel.
4. Klik **Deploy**.
