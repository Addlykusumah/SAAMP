"use client";

import { useEffect, useState } from "react";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

export default function KebijakanPrivasiPage() {
  const [active, setActive] = useState("pengumpulan-data");

  // Sorot daftar isi sesuai bagian yang sedang dibaca.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-20% 0px -65% 0px" },
    );
    document.querySelectorAll(".policy-section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-surface text-on-surface font-body-lg text-body-lg antialiased min-h-screen flex flex-col isolate">
      <title>{"Kebijakan Privasi & Perlindungan Pelapor - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-fixed/40 via-surface to-surface pt-12 pb-10 md:pt-16 md:pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed-variant px-4 py-1.5 rounded-full font-label-sm text-label-sm mb-5">
                <span
                  className="material-symbols-outlined text-primary text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <span>100% Enkripsi &amp; Opsi Anonim</span>
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-4">
                Kebijakan Privasi &amp; Perlindungan Pelapor
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                Komitmen BEM &amp; HMJ dalam menjaga kerahasiaan data, keamanan identitas, serta hak privasi
                setiap mahasiswa yang menyampaikan aspirasi maupun pengaduan.
              </p>
              <div className="inline-flex items-center gap-2 text-on-surface-variant font-body-md text-body-md bg-surface-container-lowest px-4 py-2 rounded-lg shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]">
                <span className="material-symbols-outlined text-primary text-[18px]">calendar_today</span>
                <span>
                  Terakhir diperbarui: <strong className="text-on-surface font-semibold">15 Mei 2025</strong>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="material-symbols-outlined text-primary">toc</span>
                  <h2 className="font-title-md text-title-md text-on-surface">Daftar Isi Kebijakan</h2>
                </div>
                <nav aria-label="Daftar Isi Kebijakan Privasi" className="space-y-1.5" id="toc-nav">
                  <a
                    href="#pengumpulan-data"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg transition-colors duration-200",
                      active === "pengumpulan-data"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "pengumpulan-data"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      1
                    </span>
                    <span>Pengumpulan Data</span>
                  </a>
                  <a
                    href="#penggunaan-data"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
                      active === "penggunaan-data"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "penggunaan-data"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      2
                    </span>
                    <span>Penggunaan Data</span>
                  </a>
                  <a
                    href="#perlindungan-informasi"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
                      active === "perlindungan-informasi"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "perlindungan-informasi"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      3
                    </span>
                    <span>Perlindungan Informasi Pengguna</span>
                  </a>
                  <a
                    href="#kerahasiaan-identitas"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
                      active === "kerahasiaan-identitas"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "kerahasiaan-identitas"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      4
                    </span>
                    <span>Kerahasiaan Identitas Pelapor</span>
                  </a>
                  <a
                    href="#penyimpanan-data"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
                      active === "penyimpanan-data"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "penyimpanan-data"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      5
                    </span>
                    <span>Penyimpanan Data</span>
                  </a>
                  <a
                    href="#hak-pengguna"
                    className={cx(
                      "toc-link flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
                      active === "hak-pengguna"
                        ? "text-primary bg-primary-fixed/60"
                        : "text-on-surface-variant hover:bg-surface-container-low",
                    )}
                  >
                    <span
                      className={cx(
                        "w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0",
                        active === "hak-pengguna"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant",
                      )}
                    >
                      6
                    </span>
                    <span>Hak Pengguna</span>
                  </a>
                </nav>
                <div className="mt-6 pt-5 border-t border-outline-variant/50">
                  <p className="font-body-md text-body-md text-on-surface-variant mb-3">
                    Ada pertanyaan terkait privasi atau keamanan laporan Anda?
                  </p>
                  <a
                    className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors"
                    href="#"
                  >
                    <span className="material-symbols-outlined text-[18px]">mail</span>
                    <span>Hubungi Tim Advokasi BEM</span>
                  </a>
                </div>
              </div>
            </aside>
            <div className="lg:col-span-8 space-y-6">
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="pengumpulan-data"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      database
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 01
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">1. Pengumpulan Data</h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Portal Pengaduan Mahasiswa BEM &amp; HMJ hanya mengumpulkan informasi yang relevan dan
                    diperlukan untuk menindaklanjuti laporan atau aspirasi Anda secara akurat dan bertanggung
                    jawab.
                  </p>
                  <ul className="space-y-2.5 pl-1">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Data Identitas (Opsional):</strong>{" "}
                        Nama lengkap, NIM, program studi, dan kontak email kampus apabila Anda memilih mode
                        pelaporan teridentifikasi.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Detail Pengaduan:</strong> Kategori
                        laporan (Akademik, Fasilitas, atau Ormawa), kronologi kejadian, serta dokumen atau
                        foto pendukung yang Anda unggah secara sukarela.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        check_circle
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Data Teknis Minimal:</strong> Token
                        pelacakan tiket dan log aktivitas sistem yang diperlukan untuk menjaga keandalan
                        layanan tanpa melacak lokasi fisik Anda.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="penggunaan-data"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      analytics
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 02
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">2. Penggunaan Data</h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Setiap informasi yang masuk digunakan secara eksklusif untuk kepentingan advokasi
                    mahasiswa dan peningkatan kualitas layanan kampus. Kami tidak pernah memperjualbelikan
                    atau membagikan data Anda kepada pihak ketiga untuk tujuan komersial.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <h3 className="font-title-md text-title-md text-on-surface mb-1">
                        Verifikasi &amp; Tindak Lanjut
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Memproses aduan dan meneruskannya kepada unit kerja terkait atau pimpinan
                        fakultas/universitas.
                      </p>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <h3 className="font-title-md text-title-md text-on-surface mb-1">
                        Pembaruan Status Tiket
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Memberikan notifikasi perkembangan penyelesaian laporan melalui halaman Lacak
                        Pengaduan.
                      </p>
                    </div>
                  </div>
                </div>
              </article>
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="perlindungan-informasi"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      lock
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 03
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      3. Perlindungan Informasi Pengguna
                    </h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Kami menerapkan standar keamanan digital berlapis untuk memastikan seluruh data pengaduan
                    terlindungi dari akses tidak sah, kebocoran, maupun modifikasi pihak yang tidak berwenang.
                  </p>
                  <ul className="space-y-2.5 pl-1">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        enhanced_encryption
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Enkripsi End-to-End:</strong>{" "}
                        Seluruh pertukaran data antara peramban Anda dan server kami dienkripsi menggunakan
                        protokol TLS/HTTPS terbaru.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        admin_panel_settings
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Kontrol Akses Terbatas:</strong>{" "}
                        Hanya pengurus BEM/HMJ bidang Advokasi yang telah terverifikasi dan menandatangani
                        pakta integritas yang dapat mengakses isi laporan.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="kerahasiaan-identitas"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      visibility_off
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 04
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      4. Kerahasiaan Identitas Pelapor (Sistem Anonim)
                    </h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Kami memahami bahwa beberapa isu kampus bersifat sensitif. Oleh karena itu, Portal
                    Pengaduan BEM &amp; HMJ menyediakan{" "}
                    <strong className="text-on-surface font-semibold">Opsi Pelaporan Anonim</strong> yang
                    melindungi identitas Anda sepenuhnya.
                  </p>
                  <div className="bg-primary-fixed/40 rounded-xl p-5">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary shrink-0">shield</span>
                      <div className="font-body-md text-body-md text-on-surface">
                        <p className="font-semibold mb-1">Jaminan Sistem Anonim:</p>
                        <p className="text-on-surface-variant">
                          Saat Anda mengaktifkan mode anonim, sistem secara otomatis menghapus metadata nama,
                          NIM, dan alamat IP sebelum laporan disimpan. Anda tetap akan menerima{" "}
                          <strong className="text-on-surface">Kode Tiket Unik</strong> untuk memantau progres
                          penyelesaian tanpa perlu mengungkapkan siapa Anda.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="penyimpanan-data"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      cloud_done
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 05
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">5. Penyimpanan Data</h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Data pengaduan disimpan secara aman di server terenkripsi selama masa penanganan kasus
                    berlangsung hingga laporan dinyatakan selesai.
                  </p>
                  <p>
                    Setelah laporan berstatus{" "}
                    <strong className="text-on-surface font-semibold">Selesai</strong>, data identitas pribadi
                    akan dianonimkan atau dihapus secara berkala dalam waktu maksimal 12 bulan, sementara
                    ringkasan statistik non-pribadi dapat disimpan untuk keperluan evaluasi tahunan dan arsip
                    advokasi BEM &amp; HMJ.
                  </p>
                </div>
              </article>
              <article
                className="policy-section scroll-mt-24 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.1)]"
                id="hak-pengguna"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      gavel
                    </span>
                  </div>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Bagian 06
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">6. Hak Pengguna</h2>
                  </div>
                </div>
                <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant">
                  <p>
                    Sebagai mahasiswa dan pengguna layanan, Anda memiliki kendali penuh atas data yang Anda
                    kirimkan melalui portal ini:
                  </p>
                  <ul className="space-y-2.5 pl-1">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        arrow_right_alt
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Hak Akses &amp; Koreksi:</strong>{" "}
                        Meminta salinan informasi pengaduan atau memperbarui keterangan tambahan pada tiket
                        yang sedang aktif.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        arrow_right_alt
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Hak Penghapusan:</strong> Mengajukan
                        penarikan laporan serta penghapusan permanen data pribadi Anda sebelum atau sesudah
                        proses mediasi.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0">
                        arrow_right_alt
                      </span>
                      <span>
                        <strong className="text-on-surface font-semibold">Hak Perlindungan:</strong>{" "}
                        Mendapatkan jaminan bebas dari segala bentuk intimidasi atau sanksi akademik atas
                        laporan yang disampaikan dengan itikad baik.
                      </span>
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <PortalFooter className="" />
    </div>
  );
}
