# PROJECT_STATE.md — The Chronicles of Raihan

> **Tujuan file ini:** menyimpan "status terkini" proyek agar konteks tidak hilang saat sesi AI di-reset / percakapan jadi terlalu panjang.
> **Cara pakai:** setiap sesi baru, baca file ini **dulu** sebelum mulai kerja. Setelah selesai mengerjakan tugas, **perbarui** bagian terkait (terutama *Snapshot*, *Changelog*, dan *Pending*).
> **Cara update:** minta agent: *"update PROJECT_STATE.md"*.

- **Terakhir diperbarui:** 13 Desember 2026
- **Commit terakhir:** `229a244`
- **Status website:** 🟢 Live (HTTP 200). Domain utama `portfolio.raizenhans.my.id` sudah live & verified; apex `raizenhans.my.id` juga masih melayani (redirect 301 ditahan sementara)

---

## 1. Ringkasan Proyek

| Item | Detail |
|---|---|
| Nama | The Chronicles of Raihan — portfolio pribadi bertema medieval dark fantasy |
| Pemilik | Muhammad Raihan Nugraha |
| Lokasi kerja | `D:\MUHAMMAD_RAIHAN_NUGRAHA\Project_Laravel_dll\raihan_portfolio_web` |
| Stack | React 19 + Vite 8 + Tailwind CSS v3 + Framer Motion + Sanity.io + Vercel |
| Prinsip utama | **Semua konten dari Sanity Studio — tidak ada data hardcoded** (selain teks fallback darurat) |
| Bahasa konten | Inggris |

### Link penting

| Layanan | URL |
|---|---|
| **Domain kustom (UTAMA)** | **https://portfolio.raizenhans.my.id** ✅ *live & verified* |
| Domain kustom (apex) | https://raizenhans.my.id ✅ *live* (redirect → portfolio ditahan sementara) |
| Website live (Vercel) | https://raihanportfolioweb.vercel.app |
| Sanity Studio (CMS) | https://raihan-portfolio.sanity.studio |
| GitHub repo | https://github.com/raihanhomenet2121-cyber/portfolio-raihan01 |
| Vercel dashboard | https://vercel.com/raizen-cyber/raihan_portfolio_web |
| Sanity manage | https://sanity.io/manage/project/ssll9tsi |

### Domain kustom

- **Registrar:** Rumahweb (nameserver `nsid1–4.rumahweb.*` — **tetap dipakai**, tidak perlu pindah NS)
- **Primary domain (BARU, 13 Des 2026):** `portfolio.raizenhans.my.id`
  - ✅ **LIVE & verified** — SSL aktif, Vercel `valid configuration`
  - ✅ `CNAME` `portfolio` → `effcacf271e7aa62.vercel-dns-017.com` **sudah ditambah** di Rumahweb
  - ⏳ `CNAME` `www.portfolio` → *belum* ditambah (user: "www nanti")
  - ⏳ Redirect 301 apex/www/.vercel.app → `portfolio.` **BELUM dipasang** — sengaja ditahan agar situs tetap bisa diakses dari jaringan user (negative-cache DNS belum hilang)
  - **Verifikasi:** `vercel domains verify portfolio.raizenhans.my.id` → ok
  - CORS Sanity: ✅ sudah ditambah untuk `portfolio.` + `www.portfolio.`
  - ⚠️ **Catatan negative-cache:** resolver router/ISP user (`10.252.90.197`) masih meng-cache NXDOMAIN (SOA Rumahweb minimum `86400` ≈ bisa s/d 24 jam). `8.8.8.8`/`1.1.1.1` sudah normal → situs live secara global
  - **Trik akses sekarang:** pakai data seluler, atau set DNS PC ke `8.8.8.8`/`1.1.1.1`, atau tunggu cache habis
- **Record DNS lama (Rumahweb) — tetap valid:**
  - `A` `@` → `216.198.79.1`
  - `A` `@` → `64.29.17.1`
  - `CNAME` `www` → `effcacf271e7aa62.vercel-dns-017.com`
  - ✅ A lama `103.52.110.10` **sudah terhapus dari semua node** (isu propagasi tuntas 13 Des 2026)
- **Subdomain lain:** `oh.raizenhans.my.id` (A → `103.52.110.10`) hanya halaman **default nginx** (bukan project aktif) — diabaikan
- **Catatan:** pindah nameserver ke Vercel **TIDAK diperlukan** (opsi cadangan bila zona Rumahweb bermasalah lagi). Zona DNS Vercel sudah siap (ALIAS `@` + wildcard + CAA).
- **SEO:** `index.html` (canonical/OG → `portfolio.raizenhans.my.id`) + `public/robots.txt` + `public/sitemap.xml` (semua URL sudah diarahkan ke domain baru)
- ⚠️ `public/sitemap.xml` perlu diperbarui manual kalau ada project baru

---

## 2. Akun & Autentikasi (PENTING)

Dua akun berbeda yang **tidak boleh tertukar**:

| Kebutuhan | Akun | Keterangan |
|---|---|---|
| Git commit & push | `raihanhomenet2121-cyber` | Kredensial tersimpan di Windows Credential Manager |
| Sanity CLI / Studio | `raizenHans` (raihanmuhammadnugraha2121@gmail.com) | Token tersimpan di `C:\Users\ASUS\.config\sanity\config.json` |

- Cek status Sanity: `npx sanity whoami`
- `VITE_SANITY_TOKEN` di `.env` adalah token **Viewer (read-only)** → **tidak bisa upload/patch**. Untuk operasi tulis pakai token CLI (`raizenHans`) — lihat script di bagian 6.

### Kredensial layanan

| Item | Nilai |
|---|---|
| Sanity Project ID | `ssll9tsi` |
| Sanity Dataset | `production` |
| Sanity API version | `2024-01-01` |
| Sanity Studio host | `raihan-portfolio` (appId `edocsfm58n8pjilq49ilsojk`) |
| Vercel project | `raizen-cyber/raihan_portfolio_web` (`prj_Ntrwlc3Rg7VMdDV69Qyn1LBM1ygZ`) |

CORS Sanity yang terdaftar: `https://raizenhans.my.id`, `https://www.raizenhans.my.id`, `https://raihanportfolioweb.vercel.app`, `http://localhost:5173`, `http://localhost:3333`.

---

## 3. Struktur Folder (terkini)

```
raihan_portfolio_web/
├── src/
│   ├── sections/        Hero, About, Expertise, Projects, Achievements, Leadership, Interests, Contact
│   ├── pages/           ProjectDetail.jsx  (route /project/:slug)
│   ├── components/      layout/ (Navbar, Footer, SectionWrapper), medieval/ (CastleSilhouette, FogLayer,
│   │                    MedievalParticles, HeraldicEmblem, OrnamentalFrame), SectionFallback, AnimatedBackground
│   ├── hooks/           useSanity.js  ← SEMUA GROQ query ada di sini (QUERIES map)
│   ├── lib/             sanityClient.js  (client + urlFor)
│   └── App.jsx          SiteDataContext + useSiteData() + routing + lazy sections
├── sanity/schemas/      profile, project, award, organization, education, interest,
│                        skillCategory, proficiency, experience, index
├── scripts/             util Node (lihat bagian 6)
├── docs/                dokumen, seeder, gambar CV & profil
├── public/              cv.pdf, favicon.svg, icons.svg
├── vercel.json          ← SPA rewrites (WAJIB ada, fix 404 deep-link)
├── sanity.config.js     config Studio
├── sanity.cli.js        config CLI (studioHost)
└── .env                 VITE_SANITY_* (tidak di-commit)
```

---

## 4. Model Data Sanity (8 tipe aktif)

Semua tipe punya field `order` (urutan tampil) dan `_id` dokumen.

| Tipe | Jumlah dok di `production` | Kegunaan |
|---|---|---|
| `profile` | 1 (`profile-main`) | identitas: name, title, epithet, chronicle, motto, summary, philosophy, **photo**, email, linkedin, instagram, cvFile |
| `project` | 8 | Royal Archives + halaman detail `/project/:slug` |
| `award` | 12 | Hall of Achievements |
| `organization` | 9 | The Guild (Leadership) |
| `education` | 5 | Academic Record di About |
| `interest` | 6 | Beyond the Kingdom |
| `skillCategory` | 5 | The Arsenal |
| `proficiency` | 12 | bar skill |

**Total dokumen: 58.**

### Daftar project (urutan live)

| Order | Numeral | Judul | Slug | Tahun |
|---|---|---|---|---|
| 1 | I | Disaster Management & Logistics Information System | `disaster-management-logistics-system` | 2026 |
| 2 | III | Interactive Chess Game Application | `interactive-chess-game` | 2026 |
| 2 | II | Mobile Health Management System | `mobile-health-management-system` | 2026 |
| 3 | V | School Management Information System Mobile App | `school-management-mobile-app` | 2025 |
| 4 | IV | Pastry Cafe Point of Sale System | `pastry-cafe-pos` | 2025 – 2026 |
| 6 | VI | Ramen Restaurant Point of Sale System | `ramen-restaurant-pos` | 2024 – 2025 |
| 7 | VII | IoT Museum Painting Security System | `iot-museum-painting-security` | 2024 |
| 8 | VIII | Kumpulan Doa Anak — Java Prayer & Sholawat Application | `kumpulan-doa-anak-java` | 2025 |

> ⚠️ Live Sanity adalah **sumber kebenaran**. File `docs/sanity-seed.ndjson` bisa drift kalau konten diubah lewat Studio tanpa update seed.

---

## 5. Palet & Font (tema Medieval)

| Token | Warna |
|---|---|
| Obsidian | `#151515` |
| Stone | `#292927` |
| Burgundy | `#632D35` |
| Gold | `#C5A46D` |
| Parchment | `#E7D9B9` |
| Mystic Blue | `#536E85` |

Font: **Cinzel** (display), **Cormorant Garamond** (editorial), **Inter** (body), **IBM Plex Mono** (mono).
Section: I Hero · II About (The Scribe) · III Expertise (The Arsenal) · IV Projects (Royal Archives) · V Achievements (Hall) · VI Leadership (The Guild) · VII Interests (Beyond the Kingdom) · VIII Contact (The Next Chapter).

---

## 6. Scripts

### npm scripts

| Perintah | Fungsi |
|---|---|
| `npm run dev` | dev server (localhost:5173) |
| `npm run build` | build produksi → `dist/` |
| `npm run preview` | pratinjau hasil build |
| `npm run studio` | Sanity Studio lokal |
| `npm run studio:deploy` | deploy Studio (setelah ubah schema) |
| `npm run lint` | oxlint |

### Script Node kustom (untuk operasi tulis Sanity — pakai token CLI `raizenHans`)

| Perintah | Fungsi |
|---|---|
| `node scripts/update-profile.mjs [foto]` | upload foto profil + set `photo`, `title`, `summary` di `profile-main` |
| `node scripts/seed-dataset.mjs <file.ndjson>` | **seeder generik**: createOrReplace semua dok dalam file NDJSON |
| `node scripts/sync-seed.mjs [seeder.ndjson]` | sinkronkan `docs/sanity-seed.ndjson` dengan live (non-destruktif) |
| `node scripts/upload-profile-photo.mjs` | (lama) upload `docs/logocv.png` ke `profile-main.photo` |
| `node scripts/generate-cv-pdf.mjs` | generate `public/cv.pdf` dari screenshot CV (pdfkit) |

> Pola: `.env` dibaca manual (dotenv bukan dependency); token diambil dari `~/.config/sanity/config.json` (owner) supaya bisa menulis.

### Seeder

- Master: `docs/sanity-seed.ndjson` (snapshot 51 dok)
- Per-project: `docs/seeder-project-doa-anak.ndjson`
- Import penuh (hati-hati, menimpa): `npx sanity dataset import docs/sanity-seed.ndjson production --replace`

---

## 7. Alur Deploy

```powershell
npm run build                          # opsional, cek dulu
git add -A
git commit -m "pesan"
git push origin main                   # → Vercel auto deploy
```

- Verifikasi setelah ±90 detik: `curl.exe -s -o NUL -w "%{http_code}" https://raihanportfolioweb.vercel.app/`
- `git push` kadang timeout dari shell → jalankan sebagai background command (berhasil).
- Ubah **schema** → wajib `npx sanity deploy` agar Studio online ikut update.

---

## 8. Known Issues & Gotchas

1. **Deep-link 404 (SUDAH DIPERBAIKI).** Penyebab: tidak ada `vercel.json`. Solusi: rewrite semua path → `/index.html`. **Jangan hapus `vercel.json`.**
2. **Token `.env` read-only.** Upload/patch gagal dengan `Insufficient permissions; permission "create" required` → gunakan script Node (token CLI owner).
3. **Windows PowerShell:** `&&` tidak jalan → pakai `;` atau perintah terpisah. Peringatan stderr (`NativeCommandError`) sering benign.
4. **Sanity CLI:** warning "Positional dataset argument is deprecated" — import tetap berhasil.
5. **Live drift:** konten yang diubah lewat Studio tidak otomatis masuk `docs/sanity-seed.ndjson`.
6. **Foto profil:** di Hero tampil sebagai medali bulat (fallback ke emblem heraldic kalau `photo` kosong).

---

## 9. Pending / Rencana

- [ ] (Opsional) Rotasi token: `VITE_SANITY_TOKEN` (Viewer) & GitHub PAT pernah terekspos di chat.
- [ ] (Opsional) Verifikasi tech stack project "Kumpulan Doa Anak" (Java Swing/NetBeans = asumsi).
- [ ] Phase 3 PRD: model 3D (knight/dragon GLB) via React Three Fiber.
- [ ] Ide V2: filter project by tech, blog, custom domain, multi-bahasa, Vercel Analytics.

---

## 10. Security Notes

Token berikut pernah terekspos → disarankan dirotasi:

| Token | Lokasi rotasi |
|---|---|
| Sanity token | https://sanity.io/manage → project `ssll9tsi` → API → Tokens → ganti `.env` + Vercel env |
| GitHub PAT | https://github.com/settings/tokens → update Windows Credential Manager |

Perintah update kredensial git:
```powershell
cmdkey /delete:git:https://github.com
cmdkey /generic:git:https://github.com /user:raihanhomenet2121-cyber /pass:<TOKEN_BARU>
```

---

## 11. Changelog (terbaru di atas)

| Tanggal | Commit | Perubahan |
|---|---|---|
| 2026-12-13 | _(ini)_ | 🔘 Tiap banner/kartu project (featured + grid) kini punya tombol **"View Detail"** yang selalu terlihat (dulu label hanya muncul saat hover) |
| 2026-12-13 | `30a5802` | 🧭 Navbar berfungsi juga di halaman detail project; tombol Back diperjelas + diarahkan ke section `/#projects`; `ScrollToHash` + scroll-to-top |
| 2026-12-13 | `55a8d33` | ✅ `portfolio.raizenhans.my.id` LIVE & verified (CNAME Rumahweb + SSL). Redirect 301 dari apex ditahan sementara (negative-cache DNS). Tambah `LINKS.md` |
| 2026-12-13 | `229a244` | 🆕 Domain utama dipindah ke `portfolio.raizenhans.my.id`: ditambahkan di Vercel (+`www.portfolio`→301), CORS Sanity, canonical/OG/sitemap diarahkan ke domain baru. Pending: CNAME Rumahweb |
| 2026-12-13 | `fa77b86` | ✅ DNS Rumahweb tuntas: `103.52.110.10` terhapus dari semua node; `raizenhans.my.id` LIVE (200) tanpa ubah nameserver; `www` & `.vercel.app` → 301 apex |
| 2026-12-13 | `242bb64` | Catat isu propagasi DNS Rumahweb (IP lama masih di 2/4 node); `raihanportfolioweb.vercel.app` diubah jadi serve langsung sebagai fallback |
| 2026-12-13 | — | Keputusan: pindahkan nameserver domain ke Vercel (`ns1/ns2.vercel-dns.com`) untuk menuntaskan masalah DNS Rumahweb |
| 2026-12-13 | `ed67998` | Update PROJECT_STATE (primary domain, redirects, SEO) |
| 2026-12-13 | `0f9482a` | Primary domain `raizenhans.my.id` + redirect 301 (www & .vercel.app); meta/SEO baru (canonical, OG/Twitter) + robots.txt + sitemap.xml |
| 2026-12-13 | `5623734` | ✅ Domain kustom `raizenhans.my.id` LIVE & terverifikasi (Vercel + DNS Rumahweb + SSL) |
| 2026-12-13 | `677e1f8` | Setup domain kustom `raizenhans.my.id`: ditambahkan ke Vercel (apex + www) & CORS Sanity; DNS Rumahweb menunggu |
| 2026-12-13 | `df55da5` | Hapus URL LinkedIn (Contact, Footer, data profil). Channel LinkedIn kini tampil hanya jika diisi di Sanity |
| 2026-12-13 | `4b52c18` | The Arsenal: +kategori "Cloud, Database & Storage" (Supabase, Firebase, PostgreSQL, Backblaze, Cloudinary); Technical Proficiency: +PostgreSQL 70, Flutter & Dart, Node.js & Express, C#/.NET, C++, Python |
| 2026-12-13 | `6a939ee` | Fix deskripsi project Disaster Management: bukan Laravel, tapi Express.js + React + Supabase + Backblaze + Flutter (+ seeder khusus) |
| 2026-12-13 | `965b656` | Fix 404 deep-link (`vercel.json` SPA rewrites); ganti foto profil; ubah summary → final-year Software Engineering student; +project "Kumpulan Doa Anak" (seeder + script) |
| 2026-12-13 | `c8bd41b` | Foto profil muncul di Hero & About (Sanity-managed) |
| 2026-08-23 | `b64f283` | 2 pengalaman organisasi baru, update LinkedIn, CV PDF berfungsi |
| 2026-08-23 | `9758e88` | Aspect ratio foto 16:9 landscape |
| 2026-08-23 | `5f0957b` | Seed Sanity (48 dok) |
| 2026-08-23 | `4382bcc` | Integrasi Sanity penuh, 8 schema, section baca dari CMS |

---

## 12. Protokol Resume (untuk agent AI)

1. Baca `PROJECT_STATE.md` (file ini) **dan** `RANGKUMAN_SETUP.md`.
2. Cek `git log --oneline -5` & `git status` untuk melihat perubahan belum di-commit.
3. Untuk data live, query Sanity (jangan asumsikan seed = live).
4. Setelah tugas selesai: build → commit → push → verifikasi live → **update file ini**.
