import { GoLink } from "@/components/nav";
import BerandaHeader from "@/components/beranda/Header";

export default function TentangKamiPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <title>{"Tentang Kami — SAAMP POLINEMA"}</title>
      <BerandaHeader active="Tentang Kami" brand="saamp" />
      <main id="top" className="flex-1">
        <section className="bg-light-surface-container-low border-b border-light-outline-variant/50 py-14 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  verified_user
                </span>
                <span className="font-label text-label-md">
                  Transparan • Anonim Terverifikasi • Respons ≤ 3 Hari Kerja
                </span>
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Satu Pintu Resmi untuk Suara Mahasiswa POLINEMA
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                SAAMP (Saluran Aspirasi Mahasiswa) hadir menyatukan informasi advokasi dan penyampaian keluhan
                mahasiswa POLINEMA. Mahasiswa dapat mengirim aspirasi anonim terverifikasi dan memantau
                progresnya bersama BEM serta HMJ secara terbuka hingga tuntas.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Hubungi Kami</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="#cara-kerja"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary-tint text-light-on-primary-tint hover:bg-light-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">Cara Kerja Sistem</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]">hub</span>
                    </div>
                    <div>
                      <h2 className="font-title text-title-md text-light-on-surface">Aspirasi Terpadu</h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Sinergi BEM &amp; HMJ POLINEMA
                      </p>
                    </div>
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint shrink-0"
                  >
                    <span className="font-label text-label-md">Aktif 24/7</span>
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex items-start gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      calendar_month
                    </span>
                    <div>
                      <h3 className="font-label text-label-lg text-light-on-surface">
                        Kotak Aspirasi Selalu Buka
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Dilengkapi kalender jaring aspirasi serta pengingat tenggat H-7, H-3, dan H-1.
                      </p>
                    </div>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex items-start gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <div>
                      <h3 className="font-label text-label-lg text-light-on-surface">
                        Anonim Terverifikasi OTP
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Verifikasi email institusi dipisah dari isi aduan sesuai prinsip minimisasi data UU
                        PDP.
                      </p>
                    </div>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md flex items-start gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      timeline
                    </span>
                    <div>
                      <h3 className="font-label text-label-lg text-light-on-surface">
                        Lacak Status Berlinimasa
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Pantau progres dengan kode tiket unik (mis.{" "}
                        <span className="font-mono text-mono-md text-light-primary">SAAMP-0142</span>) dan
                        balasan dua arah.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="py-section">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase">
                Arah &amp; Komitmen
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Visi &amp; Misi SAAMP POLINEMA
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
                <header className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">lightbulb</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">Visi Kami</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Satu pintu aspirasi resmi POLINEMA
                    </p>
                  </div>
                </header>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Menjadi pusat informasi dan layanan aspirasi mahasiswa POLINEMA yang terstruktur, aman, dan
                  transparan—menggantikan penyampaian keluhan yang terpecah agar setiap suara terpantau hingga
                  tuntas.
                </p>
                <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/50">
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md">
                    <span className="font-label text-label-md text-light-primary block mb-1">
                      Akses Terpusat
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Satu tautan dan QR resmi di Tenda Advokasi, HMJ, dan PKKMB.
                    </p>
                  </div>
                  <div className="bg-light-surface-container-low rounded-md p-gutter-md">
                    <span className="font-label text-label-md text-light-primary block mb-1">
                      Akuntabilitas Nyata
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      100% aspirasi memiliki status jelas dan riwayat tindak lanjut terbuka.
                    </p>
                  </div>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
                <header className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">task_alt</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">Misi Kami</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Menjawab 6 akar masalah penyaluran aspirasi
                    </p>
                  </div>
                </header>
                <ul className="flex flex-col gap-gutter-md">
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Menyatukan informasi advokasi BEM &amp; HMJ lengkap dengan label pembaruan dan jadwal
                      Tenda Advokasi.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Memandu alur pelaporan lewat pemilih tujuan <em>“Ke mana aduanku?”</em> dan formulir 4
                      langkah di bawah 3 menit.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Menyediakan ruang anonim terverifikasi OTP email institusi sebagai alternatif resmi yang
                      aman.
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Membangun transparansi publik melalui kode tiket, batas respons 3 hari kerja, dan papan{" "}
                      <em>“Kamu Bilang, Kami Tindak”</em>.
                    </span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-light-surface-container-low/70 border-y border-light-outline-variant/50 py-section">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-light-primary uppercase">
                Sinergi Organisasi
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Peran BEM &amp; HMJ dalam Advokasi
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Pembagian kewenangan dalam satu ruang kerja terpusat memastikan setiap aduan langsung
                ditangani unit yang paling tepat.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-start gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">account_balance</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                      <span className="font-label text-label-sm">Tingkat Kampus • Tenda Advokasi BEM</span>
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Badan Eksekutif Mahasiswa (BEM)
                    </h3>
                  </div>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Menangani isu strategis berskala kampus dan institusi POLINEMA—seperti kebijakan UKT,
                  fasilitas umum, layanan kemahasiswaan, serta audiensi dengan pimpinan—dengan target respons
                  pertama maksimal 3 hari kerja.
                </p>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-start gap-gutter-md">
                  <div className="w-11 h-11 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]">school</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                      <span className="font-label text-label-sm">Tingkat Jurusan / Prodi</span>
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Himpunan Mahasiswa Jurusan (HMJ)
                    </h3>
                  </div>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Fokus pada aspirasi spesifik di tingkat jurusan dan program studi, meliputi jadwal
                  perkuliahan, laboratorium, dan bimbingan akademik, serta terhubung dalam satu ruang kerja
                  untuk pengalihan tiket lintas BEM–HMJ.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="cara-kerja" className="py-section">
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-primary uppercase">Alur Transparan</span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Cara Kerja Sistem SAAMP
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Empat tahapan terstruktur dari pengiriman aspirasi hingga publikasi hasil di papan
                transparansi.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">edit_document</span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                    <span className="font-label text-label-md">Langkah 01</span>
                  </span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">Pilih Tujuan &amp; Kirim</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Gunakan pemandu <em>“Ke mana aduanku?”</em>
                    {
                      ", verifikasi OTP email institusi, lalu isi formulir 4 langkah (< 3 menit) dengan draf tersimpan di perangkat."
                    }
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">confirmation_number</span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                    <span className="font-label text-label-md">Langkah 02</span>
                  </span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">Terima Kode Tiket</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Dapatkan kode tiket unik (mis.{" "}
                    <span className="font-mono text-mono-md text-light-primary">SAAMP-0142</span>) yang bisa
                    diunduh untuk memantau linimasa status secara real-time.
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">sync_alt</span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                    <span className="font-label text-label-md">Langkah 03</span>
                  </span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Verifikasi &amp; Tindak Lanjut
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Pengurus BEM atau HMJ menelaah di kotak masuk terpusat, membalas anonim dua arah, atau
                    mengalihkan ke unit berwenang maksimal 3 hari kerja.
                  </p>
                </div>
              </article>
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">fact_check</span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint">
                    <span className="font-label text-label-md">Langkah 04</span>
                  </span>
                </header>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-title text-title-md text-light-on-surface">Publikasi &amp; Evaluasi</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Hasil tindak lanjut—termasuk alasan jelas bila status <em>“Ditutup”</em>
                    —ditampilkan di papan <em>“Kamu Bilang, Kami Tindak”</em> untuk dinilai mahasiswa.
                  </p>
                </div>
              </article>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant/60 rounded-lg p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  shield
                </span>
                <div>
                  <h3 className="font-label text-label-lg text-light-on-surface">Minimisasi Data UU PDP</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Data verifikasi dan isi aduan dipisah; formulir memberi peringatan bila isi berpotensi
                    mengenali pengirim.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  qr_code_scanner
                </span>
                <div>
                  <h3 className="font-label text-label-lg text-light-on-surface">
                    Cek Keaslian Tautan &amp; QR
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Pastikan QR PKKMB, Tenda Advokasi, dan tautan yang diakses berasal dari domain resmi SAAMP
                    POLINEMA.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-[22px] text-light-primary mt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  install_mobile
                </span>
                <div>
                  <h3 className="font-label text-label-lg text-light-on-surface">Ringan &amp; Ramah Akses</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Dirancang mobile-first sebagai PWA ringan yang dapat dipasang di ponsel dan ramah pembaca
                    layar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="kontak"
          className="bg-light-surface-container-low/70 border-t border-light-outline-variant/50 py-section"
        >
          <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-light-primary uppercase">Hubungi Kami</span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Kontak Resmi
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Punya pertanyaan seputar prosedur pengaduan, jadwal jaring aspirasi, atau ingin berkoordinasi
                dengan tim advokasi? Hubungi kami melalui kanal resmi di bawah ini.
              </p>
            </div>
            <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-xl">
              <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/50">
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">Informasi Kontak</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Sekretariat Bersama Tenda Advokasi BEM &amp; HMJ POLINEMA
                  </p>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    aria-label="Instagram resmi BEM POLINEMA"
                    className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                  </button>
                  <button
                    type="button"
                    aria-label="WhatsApp Informasi Tenda Advokasi"
                    className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[20px]">chat</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Portal Cek Keaslian Tautan"
                    className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[20px]">language</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Kanal Video Informasi"
                    className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-[20px]">smart_display</span>
                  </button>
                </div>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                <div className="flex items-start gap-gutter-md">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                  <div>
                    <span className="font-label text-label-md text-light-on-surface-variant block">
                      Email Resmi
                    </span>
                    <a
                      href="mailto:advokasi@saamp.polinema.ac.id"
                      className="font-title text-title-md text-light-primary hover:underline"
                    >
                      advokasi@saamp.polinema.ac.id
                    </a>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Koordinasi resmi &amp; pertanyaan prosedur
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">location_on</span>
                  </div>
                  <div>
                    <span className="font-label text-label-md text-light-on-surface-variant block">
                      Lokasi Tenda Advokasi &amp; Sekretariat
                    </span>
                    <p className="font-title text-title-md text-light-on-surface">
                      Gedung Student Center Lt. 2, POLINEMA
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Jl. Soekarno Hatta No. 9, Malang • Ruang Advokasi BEM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md">
                  <div className="w-10 h-10 rounded-md bg-light-primary-tint text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">schedule</span>
                  </div>
                  <div>
                    <span className="font-label text-label-md text-light-on-surface-variant block">
                      Jam Layanan &amp; Respons
                    </span>
                    <p className="font-title text-title-md text-light-on-surface">
                      Senin – Jumat, 08.00 – 16.00 WIB
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      Kotak aspirasi daring aktif 24/7 • Target respons ≤ 3 hari kerja
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/60 py-gutter-xl">
        <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-light-primary">SAAMP POLINEMA</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              © 2026 Saluran Aspirasi Mahasiswa BEM &amp; HMJ POLINEMA.
            </span>
          </div>
          <nav aria-label="Navigasi Footer" className="flex flex-wrap items-center gap-gutter-lg">
            <GoLink
              href="/beranda"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Beranda
            </GoLink>
            <GoLink
              href="/pengaduan/langkah-1"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Buat Pengaduan
            </GoLink>
            <GoLink
              href="/lacak-status"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Lacak Pengaduan
            </GoLink>
            <GoLink
              href="/panduan"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Panduan
            </GoLink>
            <GoLink
              href="/kilas-berita"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            >
              Kilas Berita
            </GoLink>
            <GoLink href="/tentang-kami" className="font-label text-label-lg text-light-primary">
              Tentang Kami
            </GoLink>
          </nav>
        </div>
      </footer>
    </div>
  );
}
