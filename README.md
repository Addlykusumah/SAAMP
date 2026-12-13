# Portal Pengaduan BEM & HMJ (Next.js + Tailwind)

Konversi frontend dari mockup HTML. Tidak ada backend/API.

## Menjalankan
Butuh Node.js 20.9 ke atas.

    npm install
    npm run dev      # http://localhost:3000

## Struktur
    app/(beranda)/       beranda, panduan, tentang kami  -> tema tailwind.beranda.config.ts
    app/(portal)/        halaman lainnya                 -> tema tailwind.config.ts
    components/          header, footer, tombol navigasi
    lib/demo-auth.ts     login pura-pura (localStorage)

## Rute
    /                        beranda sebelum login
    /beranda                 beranda setelah login
    /login  /verifikasi-otp  /reset-password
    /pengaduan/langkah-1 .. 4   /pengaduan/sukses
    /lacak-status  /kemana-aduanku  /panduan  /tentang-kami
    /kilas-berita  /kilas-berita/detail  /kebijakan-privasi  /statistik

## Perlu diketahui
- Login menerima NIM dan password apa saja. Ini hanya untuk demo, bukan pengamanan.
- Isian formulir tidak terbawa antar langkah (sama seperti mockup).
- Gambar berita dan logo masih memakai link Google (lh3.googleusercontent.com) yang bisa kedaluwarsa.
  Sebaiknya unduh ke `public/images/` lalu ganti `src`-nya.
- `public/images/gedung-kampus.webp` adalah potongan dari `gambar-1.webp`; ganti dengan foto asli.
- Tailwind sengaja v3, sama dengan CDN di mockup, agar tampilan tidak berubah.
- Header dan footer di halaman portal disatukan menjadi satu komponen.
