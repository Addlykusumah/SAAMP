import { ClearDemoUser, GoButton, GoLink } from "@/components/nav";
import BerandaHeader from "@/components/beranda/Header";
import BerandaFooter from "@/components/beranda/Footer";
import BerandaGsap from "@/components/beranda/BerandaGsap";

export default function BerandaTamuPage() {
  return (
    <div className="min-h-[1024px] flex flex-col overflow-x-clip">
      <title>{"Beranda (Sebelum Login) — Portal Pengaduan BEM & HMJ"}</title>
      <ClearDemoUser />
      <BerandaGsap />
      <BerandaHeader active="Beranda" auth="guest" />
      <main id="top" className="flex-1">
        <section
          data-gsap-hero
          data-motion-skip
          className="relative isolate overflow-hidden border-b border-light-outline-variant/40 py-16 lg:py-24"
        >
          <img
            data-hero-image
            src="/images/header.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[35%_50%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(280deg,rgba(0,22,66,0.72)_0%,rgba(0,60,159,0.5)_45%,rgba(15,82,204,0.25)_75%,rgba(15,82,204,0.08)_100%)]"
          />
          <div className="max-w-[1200px] mx-auto px-page-margin">
            <div className="max-w-xl flex flex-col items-start gap-gutter-lg">
              <span
                data-hero-badge
                role="status"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white backdrop-blur-sm"
              >
                <span className="w-2 h-2 rounded-full bg-white/80" aria-hidden="true" />
                <span className="font-label text-label-md">Layanan Aspirasi Mahasiswa Terintegrasi</span>
              </span>
              <h1
                data-hero-title
                className="font-display text-display-lg-mobile lg:text-display-lg text-white text-balance"
              >
                Suaramu, Perubahan untuk Kampus.
              </h1>
              <p data-hero-copy className="font-body text-body-lg text-white/85 text-pretty">
                Sampaikan aspirasi, keluhan akademik, maupun laporan fasilitas kampus secara mudah, aman, dan
                transparan langsung kepada BEM dan HMJ. Setiap laporan tercatat dan dapat dipantau secara
                real-time.
              </p>
              <div data-hero-actions className="flex flex-wrap items-center gap-gutter-md">
                <GoLink
                  href="/pilih-peran"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    edit_document
                  </span>
                  <span className="font-label text-label-lg">Buat Pengaduan</span>
                </GoLink>
                <GoLink
                  href="/pilih-peran"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-white/10 text-white border border-white/35 backdrop-blur-sm hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary-container transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    track_changes
                  </span>
                  <span className="font-label text-label-lg">Lacak Pengaduan</span>
                </GoLink>
              </div>
              <div
                data-hero-stats
                className="w-full pt-gutter-lg mt-gutter-xs border-t border-white/25 grid grid-cols-3 gap-gutter-md"
              >
                <div>
                  <p className="font-headline text-headline-md text-white tabular-nums">1.240+</p>
                  <p className="font-body text-body-sm text-white/75">
                    Aspirasi Tersampaikan
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-md text-white tabular-nums">94%</p>
                  <p className="font-body text-body-sm text-white/75">Tingkat Penyelesaian</p>
                </div>
                <div>
                  <p className="font-headline text-headline-md text-white tabular-nums">
                    {"< 24 Jam"}
                  </p>
                  <p className="font-body text-body-sm text-white/75">Respon Awal</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="buat-pengaduan" className="py-section bg-light-surface">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                <span className="font-label text-label-md">Pilih Tujuan</span>
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Ke Mana Laporanmu Ditujukan?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Pilih lembaga kemahasiswaan yang paling sesuai dengan topik pengaduan atau aspirasi yang ingin
                kamu sampaikan.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-primary-container text-light-on-primary rounded-lg p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-on-primary/15 text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">account_balance</span>
                  </div>
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-on-primary/15 text-light-on-primary">
                    <span className="font-label text-label-sm">Tingkat Universitas &amp; Fakultas</span>
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-primary">
                    BEM (Badan Eksekutif Mahasiswa)
                  </h3>
                  <p className="font-body text-body-md text-light-on-primary/90 text-pretty">
                    Ditujukan untuk pengaduan kebijakan kampus, fasilitas umum universitas, UKT/beasiswa,
                    keamanan, serta advokasi kesejahteraan mahasiswa secara menyeluruh.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                    <li className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-on-primary shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-light-on-primary/90">
                        Advokasi Kebijakan &amp; Birokrasi Kampus
                      </span>
                    </li>
                    <li className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-on-primary shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-light-on-primary/90">
                        Fasilitas Umum, Parkir &amp; Ruang Publik
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-gutter-sm">
                  <GoButton
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
                    href="/pilih-peran"
                  >
                    <span className="font-label text-label-lg">Pilih</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </GoButton>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">school</span>
                  </div>
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                    <span className="font-label text-label-sm">Tingkat Program Studi / Jurusan</span>
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    HMJ (Himpunan Mahasiswa Jurusan)
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Ditujukan untuk aspirasi seputar perkuliahan jurusan, laboratorium, jadwal praktikum,
                    kurikulum program studi, serta kegiatan internal himpunan.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                    <li className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Akademik Jurusan &amp; Praktikum Laboratorium
                      </span>
                    </li>
                    <li className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Aspirasi Kegiatan &amp; Ruang Himpunan
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-gutter-sm">
                  <GoButton
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                    href="/pilih-peran"
                  >
                    <span className="font-label text-label-lg">Pilih</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </GoButton>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section
          id="panduan"
          className="bg-light-surface-container-low/70 border-y border-light-outline-variant/50 py-section"
        >
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                <span className="font-label text-label-md">Cara Kerja</span>
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Alur Pengaduan 4 Langkah
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Proses pelaporan yang terstruktur memastikan setiap aspirasi ditangani dengan cepat dan
                transparan.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">ads_click</span>
                  </div>
                  <span className="font-headline text-headline-md text-light-outline tabular-nums">01</span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    1. Pilih Tujuan Pengaduan
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Tentukan apakah laporan ditujukan kepada BEM (tingkat kampus) atau HMJ (tingkat jurusan).
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">edit_note</span>
                  </div>
                  <span className="font-headline text-headline-md text-light-outline tabular-nums">02</span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    2. Isi Formulir Pengaduan
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Lengkapi detail kejadian, kategori masalah, serta lampirkan bukti pendukung jika
                    diperlukan.
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">verified</span>
                  </div>
                  <span className="font-headline text-headline-md text-light-outline tabular-nums">03</span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">3. Verifikasi dan Kirim</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Periksa kembali data laporanmu, pilih opsi anonim bila perlu, lalu kirim untuk mendapatkan
                    kode tiket.
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">monitoring</span>
                  </div>
                  <span className="font-headline text-headline-md text-light-outline tabular-nums">04</span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    4. Pantau Status Pengaduan
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Gunakan kode tiket untuk melacak progres tindak lanjut dari tim advokasi BEM atau HMJ
                    secara real-time.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="kilas-berita" className="py-section bg-light-surface">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col items-start gap-gutter-xs">
                <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                  <span className="font-label text-label-md">Kilas Berita</span>
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Kabar &amp; Tindak Lanjut Terkini
                </h2>
              </div>
              <GoLink
                href="/kilas-berita"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-primary-tint text-light-on-primary-tint hover:bg-light-surface-variant transition-colors duration-state-change self-start sm:self-auto shrink-0"
              >
                <span className="font-label text-label-lg">Lihat Semua Berita</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </GoLink>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg overflow-hidden shadow-sm flex flex-col">
                <img
                  src="/images/berita-audiensi.jpg"
                  alt="Audiensi BEM dengan Rektorat terkait fasilitas Wi-Fi"
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center gap-1.5 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      calendar_today
                    </span>
                    <span className="font-body text-body-sm">12 November 2026</span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Audiensi BEM dengan Rektorat Terkait Perbaikan Fasilitas Wi-Fi...
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty flex-1">
                    Menindaklanjuti lebih dari 120 laporan mahasiswa, BEM resmi menyampaikan hasil survei
                    jaringan internet dan mendapatkan komitmen peningkatan...
                  </p>
                  <GoLink
                    href="/pilih-peran"
                    className="inline-flex items-center gap-1 text-light-primary hover:underline pt-gutter-xs"
                  >
                    <span className="font-label text-label-lg">Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </GoLink>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg overflow-hidden shadow-sm flex flex-col">
                <img
                  src="/images/berita-praktikum.jpg"
                  alt="Mahasiswa di laboratorium komputer Teknik Informatika"
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center gap-1.5 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      calendar_today
                    </span>
                    <span className="font-body text-body-sm">20 November 2026</span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    HMJ Teknologi Informasi Selesaikan Jadwal Ulang Praktikum Semester
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty flex-1">
                    Aspirasi mengenai bentrok jadwal praktikum telah dikoordinasikan bersama kepala
                    laboratorium dan kini jadwal baru sudah dapat diakses.
                  </p>
                  <GoLink
                    href="/pilih-peran"
                    className="inline-flex items-center gap-1 text-light-primary hover:underline pt-gutter-xs"
                  >
                    <span className="font-label text-label-lg">Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </GoLink>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg overflow-hidden shadow-sm flex flex-col">
                <img
                  src="/images/gedung-kampus.jpeg"
                  alt="Suasana lobi kampus modern untuk laporan transparansi"
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center gap-1.5 text-light-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      calendar_today
                    </span>
                    <span className="font-body text-body-sm">15 Desember 2026</span>
                  </div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Laporan Transparansi Penanganan Aspirasi Triwulan I Tahun 2025
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty flex-1">
                    Sebanyak 94% dari total pengaduan yang masuk pada triwulan pertama telah berhasil
                    ditindaklanjuti dan diselesaikan bersama pihak...
                  </p>
                  <GoLink
                    href="/pilih-peran"
                    className="inline-flex items-center gap-1 text-light-primary hover:underline pt-gutter-xs"
                  >
                    <span className="font-label text-label-lg">Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chevron_right
                    </span>
                  </GoLink>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-light-surface-container-low/70 border-t border-light-outline-variant/50 py-section">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                <span className="font-label text-label-md">FAQ</span>
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Pertanyaan Yang Sering Diajukan
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Temukan jawaban cepat seputar penggunaan Portal Pengaduan BEM &amp; HMJ.
              </p>
            </div>
            <div className="max-w-3xl w-full mx-auto flex flex-col gap-gutter-md">
              <details
                open
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Apakah identitas pelapor akan dirahasiakan?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-primary transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Ya. Kamu dapat memilih opsi pelaporan secara anonim saat mengisi formulir. Identitas pelapor
                  dilindungi dan hanya digunakan oleh tim advokasi resmi jika diperlukan verifikasi lanjutan
                  atas persetujuanmu.
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Berapa lama waktu yang dibutuhkan untuk mendapatkan respon?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Tim advokasi BEM atau HMJ memberikan respon awal dalam waktu kurang dari 24 jam pada hari
                  kerja, dan terus memperbarui status tindak lanjut secara berkala.
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Apa perbedaan mengirim pengaduan ke BEM dan HMJ?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  BEM menangani isu tingkat universitas dan fakultas seperti UKT, fasilitas umum, dan
                  kebijakan kampus, sedangkan HMJ menangani isu tingkat jurusan dan program studi seperti
                  jadwal praktikum dan laboratorium.
                </p>
              </details>
              <details className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm group">
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-light-on-surface">
                    Bagaimana cara melacak status pengaduan saya?
                  </span>
                  <span
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-sm text-pretty">
                  Setelah mengirim pengaduan, kamu akan menerima kode tiket unik yang dapat dimasukkan di
                  halaman Lacak Pengaduan untuk memantau progresnya secara real-time.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <BerandaFooter />
    </div>
  );
}
