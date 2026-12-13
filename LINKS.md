# LINKS.md — The Chronicles of Raihan

> Semua URL, alamat, dan akun penting proyek. **Terakhir diperbarui:** 13 Desember 2026.
> Lihat juga: [`PROJECT_STATE.md`](PROJECT_STATE.md) (status teknis & changelog).

---

## 🌐 1. Website / Domain

| Peran | URL | Status |
|---|---|---|
| **Domain utama** | **https://portfolio.raizenhans.my.id** | ⏳ menunggu CNAME `portfolio` di Rumahweb |
| Varian www (domain utama) | https://www.portfolio.raizenhans.my.id | → 301 ke portfolio.raizenhans.my.id |
| **Main domain (aktif sekarang)** | **https://raizenhans.my.id** | ✅ live (200) |
| Varian www (apex) | https://www.raizenhans.my.id | → 301 ke raizenhans.my.id |
| Link default Vercel | https://raihanportfolioweb.vercel.app | → 301 ke raizenhans.my.id |
| Halaman detail project | `https://<domain>/project/<slug>` | contoh di bawah |

**Contoh halaman project:**

- https://raizenhans.my.id/project/disaster-management-logistics-system
- https://raizenhans.my.id/project/mobile-health-management-system
- https://raizenhans.my.id/project/interactive-chess-game
- https://raizenhans.my.id/project/school-management-mobile-app
- https://raizenhans.my.id/project/pastry-cafe-pos
- https://raizenhans.my.id/project/ramen-restaurant-pos
- https://raizenhans.my.id/project/iot-museum-painting-security
- https://raizenhans.my.id/project/kumpulan-doa-anak-java

**File lain:** CV → `/cv.pdf` · Favicon → `/favicon.svg`

> Setelah DNS `portfolio.` aktif: `raizenhans.my.id`, `www.raizenhans.my.id`, `www.portfolio.raizenhans.my.id`, dan `.vercel.app` akan **301 redirect** ke `portfolio.raizenhans.my.id`.

---

## 🎛️ 2. Sanity (CMS)

| Fungsi | URL |
|---|---|
| **Studio / CMS (edit konten)** | **https://raihan-portfolio.sanity.studio** |
| Studio (URL langsung) | https://www.sanity.io/@o9celwhft/studio/edocsfm58n8pjilq49ilsojk |
| Sanity Manage (dashboard) | https://www.sanity.io/manage/project/ssll9tsi |
| Sanity API (data) | `https://ssll9tsi.api.sanity.io` |
| Sanity CDN (gambar) | `https://cdn.sanity.io/images/ssll9tsi/production/…` |

- **Project ID:** `ssll9tsi`
- **Dataset:** `production`
- **Organisasi:** `o9celwhft` (nama: "raizenHans")
- **Studio host:** `raihan-portfolio` (appId `edocsfm58n8pjilq49ilsojk`)
- ⚠️ **Login CMS dengan akun `raizenHans` (via GitHub)** — akun Google `raihanhomenet2121@gmail.com` belum punya akses penuh ke Studio.

---

## 🚀 3. Hosting, Repo & Deploy

| Layanan | URL |
|---|---|
| GitHub repo | https://github.com/raihanhomenet2121-cyber/portfolio-raihan01 |
| Vercel dashboard | https://vercel.com/raizen-cyber/raihan_portfolio_web |
| Vercel — Domains | https://vercel.com/raizen-cyber/raihan_portfolio_web/settings/domains |
| Vercel — Deployments | https://vercel.com/raizen-cyber/raihan_portfolio_web/deployments |
| Vercel team | `raizen-cyber` (`team_kqW8TmgE3PFaUFyZfEjigUrU`) |
| Vercel project ID | `prj_Ntrwlc3Rg7VMdDV69Qyn1LBM1ygZ` |

---

## 🗂️ 4. File SEO

- Sitemap: https://portfolio.raizenhans.my.id/sitemap.xml
- Robots: https://portfolio.raizenhans.my.id/robots.txt
- (sementara/domain lama: `https://raizenhans.my.id/sitemap.xml`)

> ⚠️ `public/sitemap.xml` diperbarui **manual** setiap ada project baru.

---

## 🛠️ 5. Development (lokal)

| Fungsi | URL |
|---|---|
| Website (Vite dev) | http://localhost:5173 |
| Sanity Studio (dev) | http://localhost:3333 |

Perintah berguna:

```bash
npm run dev          # website (Vite)
npm run build        # build produksi
npm run studio       # Sanity Studio lokal
npm run studio:deploy # deploy Studio (kalau ubah schema)
```

---

## 🔑 6. DNS (Rumahweb) & IP Vercel

**Registrar:** Rumahweb · **Nameserver:** `nsid1–4.rumahweb.*` (tidak perlu diubah)

| Tipe | Domain | Nilai | Status |
|---|---|---|---|
| A | `@` | `216.198.79.1` | ✅ ada |
| A | `@` | `64.29.17.1` | ✅ ada |
| CNAME | `www` | `effcacf271e7aa62.vercel-dns-017.com` | ✅ ada |
| CNAME | `portfolio` | `effcacf271e7aa62.vercel-dns-017.com` | ⏳ **belum** |
| CNAME | `www.portfolio` | `effcacf271e7aa62.vercel-dns-017.com` | ⏳ **belum** |

**IP edge Vercel (bila perlu A):** `216.198.79.1` · `64.29.17.1`
**Target CNAME Vercel (alternatif):** `cname.vercel-dns.com`

---

## 👤 7. Akun (jangan sampai tertukar)

| Kebutuhan | Akun |
|---|---|
| Git commit/push & GitHub | `raihanhomenet2121-cyber` |
| Sanity Studio (administrator) | `raizenHans` — email `raihanmuhammadnugraha2121@gmail.com`, **login via GitHub** |
| Sanity (member) | `raihanhomenet2121@gmail.com` — **login via Google** |
| Vercel | `raihanhomenet2121-cyber` — team `raizen-cyber` |

---

## ⭐ Ringkasan 3 link terpenting

1. **Portfolio (utama):** https://portfolio.raizenhans.my.id
2. **Portfolio (aktif sekarang):** https://raizenhans.my.id
3. **CMS:** https://raihan-portfolio.sanity.studio
