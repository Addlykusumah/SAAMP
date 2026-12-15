import { GoLink } from "@/components/nav";
import BerandaHeader from "@/components/beranda/Header";

export default function PanduanPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <title>{"Panduan & FAQ — Portal Pengaduan BEM & HMJ"}</title>
      <BerandaHeader active="Panduan" layout="portal" />
      <main id="top" className="flex-1">
        <section className="bg-gradient-to-b from-light-primary-tint/35 to-light-surface border-b border-light-outline-variant/40 py-14 lg:py-16">
          <div className="max-w-[1200px] mx-auto px-page-margin">
            <div className="max-w-2xl flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  menu_book
                </span>
                <span className="font-label text-label-md">Pusat Bantuan Mahasiswa</span>
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Panduan &amp; Pertanyaan Umum
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Pelajari langkah mudah menyampaikan aspirasi, cara melacak status pengaduan secara transparan,
                serta jaminan perlindungan privasi Anda di Portal Pengaduan BEM &amp; HMJ.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#panduan-langkah"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Mulai Pelajari</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="#faq"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Lihat FAQ</span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="panduan-langkah" className="py-section bg-light-surface">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-light-primary uppercase">Alur Pengaduan</span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Panduan Visual Langkah demi Langkah
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Ikuti empat langkah utama berikut untuk memastikan laporan Anda diterima dan ditangani oleh
                pihak BEM atau HMJ terkait.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">edit_document</span>
                    </div>
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface-variant">
                      <span className="font-label text-label-sm">Langkah 01</span>
                    </span>
                  </header>
                  <h3 className="font-title text-title-lg text-light-on-surface">Cara Membuat Pengaduan</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Pilih tujuan pengaduan (<strong>BEM</strong> untuk isu tingkat universitas/fakultas atau{" "}
                    <strong>HMJ</strong> untuk isu jurusan), lalu isi formulir kronologi dengan jelas.
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant/50 flex items-center gap-1.5 text-light-primary">
                  <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-label text-label-md">Lampirkan bukti pendukung</span>
                </footer>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
                    </div>
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface-variant">
                      <span className="font-label text-label-sm">Langkah 02</span>
                    </span>
                  </header>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Cara Mendapatkan Kode Tiket
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Setelah formulir dikirim, sistem akan menerbitkan <strong>Kode Tiket Unik</strong>{" "}
                    (contoh:{" "}
                    <span className="font-mono text-mono-md text-light-primary bg-light-primary-tint/50 px-1.5 py-0.5 rounded">
                      ADU-2025-894
                    </span>
                    ). Simpan atau salin kode ini.
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant/50 flex items-center gap-1.5 text-light-primary">
                  <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                    bookmark
                  </span>
                  <span className="font-label text-label-md">Jangan sampai hilang</span>
                </footer>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">track_changes</span>
                    </div>
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface-variant">
                      <span className="font-label text-label-sm">Langkah 03</span>
                    </span>
                  </header>
                  <h3 className="font-title text-title-lg text-light-on-surface">Cara Melacak Pengaduan</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Buka menu <strong>Lacak Pengaduan</strong> dan masukkan kode tiket Anda untuk memantau
                    progres, catatan petugas, dan timeline penyelesaian secara real-time.
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant/50 flex items-center gap-1.5 text-light-primary">
                  <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                    trending_up
                  </span>
                  <span className="font-label text-label-md">Pantau setiap pembaruan</span>
                </footer>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <div className="w-10 h-10 rounded-md bg-light-surface-container text-light-on-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                    </div>
                    <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface">
                      <span className="font-label text-label-sm">Privasi</span>
                    </span>
                  </header>
                  <h3 className="font-title text-title-lg text-light-on-surface">Sistem Pelapor Anonim</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Aktifkan opsi <strong>Kirim sebagai Anonim</strong> saat mengisi form. Identitas Anda
                    disembunyikan dari publik dan hanya kode tiket yang digunakan untuk komunikasi.
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant/50 flex items-center gap-1.5 text-light-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] shrink-0" aria-hidden="true">
                    verified_user
                  </span>
                  <span className="font-label text-label-md">Identitas aman terjaga</span>
                </footer>
              </article>
            </div>
          </div>
        </section>
        <section className="pb-section bg-light-surface">
          <div className="max-w-[1200px] mx-auto px-page-margin">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs max-w-2xl">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                  <span className="font-label text-label-md">Transparansi Status</span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
                  5 Tahapan Penanganan Pengaduan
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Setiap laporan melewati lima fase terstruktur agar dapat dipertanggungjawabkan hingga
                  tuntas.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg">
                <div className="flex flex-col items-center text-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">inbox</span>
                  </div>
                  <span className="font-label text-label-md text-light-primary">Tahap 1</span>
                  <h3 className="font-title text-title-md text-light-on-surface">Diterima</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Laporan masuk ke sistem dan kode tiket aktif.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">fact_check</span>
                  </div>
                  <span className="font-label text-label-md text-light-primary">Tahap 2</span>
                  <h3 className="font-title text-title-md text-light-on-surface">Verifikasi</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Tim BEM/HMJ memeriksa kelengkapan data &amp; bukti.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">sync</span>
                  </div>
                  <span className="font-label text-label-md text-light-primary">Tahap 3</span>
                  <h3 className="font-title text-title-md text-light-on-surface">Diproses</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Kajian internal dan koordinasi dengan pihak terkait.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">campaign</span>
                  </div>
                  <span className="font-label text-label-md text-light-primary">Tahap 4</span>
                  <h3 className="font-title text-title-md text-light-on-surface">Tindak Lanjut</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Audiensi atau eksekusi solusi bersama birokrasi.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center gap-gutter-sm">
                  <div className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">task_alt</span>
                  </div>
                  <span className="font-label text-label-md text-light-primary">Tahap 5</span>
                  <h3 className="font-title text-title-md text-light-on-surface">Selesai</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Hasil akhir dipublikasikan pada tiket Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="faq"
          className="bg-light-surface-container-low/70 border-t border-light-outline-variant/50 py-section"
        >
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase">Tanya Jawab</span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Pertanyaan yang Sering Diajukan (FAQ)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Temukan jawaban cepat seputar privasi, alur kerja BEM &amp; HMJ, serta ketentuan pelaporan.
              </p>
            </div>
            <div className="max-w-3xl w-full mx-auto flex flex-col gap-gutter-md">
              <details
                open
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Apakah identitas saya benar-benar aman jika memilih mode Anonim?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Ya, sepenuhnya aman. Jika Anda mengaktifkan opsi Anonim, nama, NIM, dan kontak Anda tidak
                  akan ditampilkan kepada publik maupun pihak teradu. Komunikasi tindak lanjut hanya dilakukan
                  melalui halaman pelacakan menggunakan Kode Tiket Unik Anda.
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Berapa lama batas waktu respon dari BEM atau HMJ?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Tim advokasi BEM atau HMJ memberikan respon awal maksimal dalam 1x24 jam pada hari kerja,
                  serta memperbarui status secara berkala hingga pengaduan selesai.
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Apa perbedaan pengaduan yang ditujukan ke BEM dan HMJ?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  BEM menangani isu tingkat universitas dan fakultas (UKT, fasilitas umum, kebijakan kampus),
                  sedangkan HMJ menangani isu tingkat jurusan dan program studi (praktikum, laboratorium,
                  jadwal perkuliahan).
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Format lampiran bukti apa saja yang didukung oleh portal?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Portal mendukung lampiran gambar (JPG, PNG) dan dokumen (PDF) sebagai bukti pendukung
                  laporan Anda.
                </p>
              </details>
            </div>
            <div className="max-w-3xl w-full mx-auto bg-light-primary-container text-light-on-primary rounded-lg p-gutter-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-light-on-primary">
                  Siap Menyampaikan Aspirasi Anda?
                </h3>
                <p className="font-body text-body-sm text-light-on-primary/90">
                  Suara Anda adalah langkah awal perubahan kampus yang lebih baik.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
                <GoLink
                  href="/pengaduan/langkah-1"
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-tint transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Buat Pengaduan</span>
                </GoLink>
                <GoLink
                  href="/lacak-status"
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded border border-light-on-primary/40 text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Lacak Pengaduan</span>
                </GoLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
