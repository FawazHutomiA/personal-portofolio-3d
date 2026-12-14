# Portofolio — Taman Hiburan Karier

Portofolio interaktif berbentuk taman hiburan 3D isometrik. Dibangun dengan **Next.js (App Router) + TypeScript**, tanpa library animasi tambahan: semua gambar taman adalah SVG yang digambar lewat kode, dan semua animasi memakai CSS.

| Wahana | Section |
|---|---|
| Bianglala | Tentang (About) |
| Roller Coaster | Pengalaman (Experience) |
| Tenda Sirkus | Proyek (Projects) + halaman detail |
| Menara Jatuh Bebas | Sosial media |
| Loket Tiket | Kontak |

Fitur: kamera zoom ke wahana, balon udara yang terbang mengikuti pilihan, mode siang/malam, bahasa Indonesia/English, penghitung tiket + confetti, navigasi keyboard (← → Esc), dan tampilan mobile.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Mengisi konten

Semua teks dan link ada di **satu file**: `src/content/site.ts`.

- `site`: nama, inisial, email, peran, warna aksen, link CV, foto.
- `about`: paragraf dan keahlian.
- `experience`: riwayat kerja (tambah atau kurangi item sesukamu).
- `projects`: proyek, lengkap dengan detail (tantangan, solusi, hasil, teknologi, link).
- `socials`: akun media sosial.

Setiap teks punya versi `id` dan `en`. Gambar ditaruh di folder `public/` (misalnya `public/projects/app-1.jpg`), lalu ditulis sebagai `'/projects/app-1.jpg'`. Untuk CV, taruh file di `public/cv.pdf`.

Label antarmuka (tombol, judul section) ada di `src/content/ui.ts`.

## Struktur

```
src/
  app/            layout, halaman, CSS global
  components/
    Park.tsx      halaman utama: state, kamera, pin, panel, HUD
    ParkScene.tsx SVG taman (bianglala, roller coaster, kembang api)
    Panels.tsx    isi panel tiap section
  content/        konten (site.ts) dan teks UI (ui.ts)
  lib/park.ts     mesin isometrik yang menggambar taman
```

## Deploy

Paling mudah ke **Vercel**: push ke GitHub, lalu import repo di vercel.com. Bisa juga `npm run build && npm start` di server mana pun yang menjalankan Node.js.
