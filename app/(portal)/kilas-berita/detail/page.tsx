"use client";

import { useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";

export default function DetailBeritaPage() {
  const [copied, setCopied] = useState(false);

  const share = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-background text-on-background font-body-lg text-body-lg antialiased min-h-screen flex flex-col isolate">
      <title>{"Detail Berita - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Kilas Berita" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-body-md font-body-md text-on-surface-variant">
            <li className="flex items-center gap-2">
              <GoLink
                className="hover:text-primary transition-colors duration-200 flex items-center gap-1"
                href="/beranda"
              >
                <span className="material-symbols-outlined text-[18px]">home</span>
                <span>Beranda</span>
              </GoLink>
            </li>
            <li className="flex items-center text-outline">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </li>
            <li>
              <GoLink className="hover:text-primary transition-colors duration-200" href="/kilas-berita">
                Kilas Berita
              </GoLink>
            </li>
            <li className="flex items-center text-outline">
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </li>
            <li aria-current="page" className="text-primary font-label-lg text-label-lg">
              Detail Berita
            </li>
          </ol>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] overflow-hidden">
            <div className="p-6 sm:p-8 md:p-10">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                  <span>Advokasi BEM</span>
                </span>
                <button
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-primary-fixed/50 font-label-sm text-label-sm transition-colors duration-200 active:scale-95"
                  id="share-btn"
                  type="button"
                  onClick={share}
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                  <span>{copied ? "Tautan Disalin!" : "Bagikan"}</span>
                </button>
              </div>
              <h1 className="font-headline-lg-mobile md:font-headline-md text-headline-lg-mobile md:text-headline-md text-on-surface mb-5">
                Audiensi BEM dengan Rektorat Terkait Perbaikan Fasilitas Wi-Fi &amp; Ruang Kuliah
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-6 mb-6 border-b border-outline-variant/40 text-body-md font-body-md text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">calendar_today</span>
                  <span>12 Mei 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">edit_note</span>
                  <span>Tim Advokesma BEM Universitas</span>
                </div>
              </div>
              <figure className="mb-8">
                <div className="rounded-xl overflow-hidden bg-surface-container-low">
                  <img
                    className="w-full h-64 sm:h-80 md:h-96 object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbx2sLqWua9UANGq24S8bhOY5CL8ThK4uSVCFbsdtpjCvNItq99LuuUVgZeXKE1sFxUilRTQDT5NEPnXwcTi5akY4btnYxWohXIk2YpCXQ8DlMIIvHIpfGh4pj7Yju1_lE9xNnnfjqiCOI-AXTOJbsAYjSs67aHNsNK20L3X60aHVize9iODrLXpx2aUEy39PORe2zsGSzDn4d-ItszvFxtld2HHKgK2OMaWzHZjMz"
                  />
                </div>
                <figcaption className="mt-3 text-body-sm font-body-sm text-on-surface-variant text-center">
                  Suasana audiensi antara perwakilan BEM Universitas, HMJ, dan jajaran Wakil Rektor Bidang
                  Sarana &amp; Prasarana di Gedung Rektorat Lantai 3.
                </figcaption>
              </figure>
              <div className="space-y-6 text-body-lg font-body-lg text-on-surface leading-relaxed">
                <p>
                  Menindaklanjuti lebih dari 140 laporan mahasiswa yang masuk melalui{" "}
                  <strong>Portal Pengaduan BEM &amp; HMJ</strong> sepanjang bulan April 2025, Tim Advokasi dan
                  Kesejahteraan Mahasiswa (Advokesma) BEM Universitas bersama perwakilan Ketua HMJ dari enam
                  fakultas telah melaksanakan audiensi resmi dengan jajaran Rektorat pada Senin (12/5).
                </p>
                <p>
                  Pertemuan yang berlangsung selama dua jam tersebut berfokus pada dua isu prioritas yang
                  paling banyak dikeluhkan oleh sivitas akademika: ketidakstabilan koneksi jaringan Wi-Fi
                  kampus di jam sibuk perkuliahan serta kondisi beberapa ruang kuliah yang mengalami kendala
                  pendingin ruangan (AC) dan proyektor.
                </p>
                <blockquote className="my-8 p-6 rounded-xl bg-primary-fixed/40 border-l-4 border-primary">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-[28px] shrink-0 mt-0.5">
                      format_quote
                    </span>
                    <div>
                      <p className="font-title-md text-title-md text-on-primary-fixed mb-2">
                        “Aspirasi mahasiswa yang masuk melalui portal pengaduan bukan sekadar data, melainkan
                        cerminan kebutuhan mendesak di lapangan. Kami memastikan setiap poin keluhan dikawal
                        hingga ada jadwal eksekusi yang jelas dari pihak kampus.”
                      </p>
                      <footer className="font-label-sm text-label-sm text-on-primary-fixed-variant">
                        — Koordinator Tim Advokesma BEM Universitas
                      </footer>
                    </div>
                  </div>
                </blockquote>
                <p>
                  Dalam forum tersebut, pihak Direktorat Teknologi Informasi dan Biro Umum Sarana Prasarana
                  memaparkan hasil audit teknis sementara. Mereka mengakui adanya lonjakan beban bandwidth
                  pada gedung kuliah bersama serta perlunya peremajaan perangkat keras di beberapa titik
                  fakultas.
                </p>
                <div className="my-8 p-6 sm:p-7 rounded-xl bg-surface-container-low border border-outline-variant/50">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">fact_check</span>
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Poin Tindak Lanjut Hasil Pengaduan
                    </h2>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <div>
                        <span className="font-title-md text-title-md text-on-surface block">
                          Penambahan 24 Access Point Wi-Fi Baru
                        </span>
                        <span className="font-body-md text-body-md text-on-surface-variant">
                          Pemasangan difokuskan pada Gedung Kuliah Bersama A, B, dan area perpustakaan pusat
                          yang ditargetkan rampung pada akhir Mei 2025.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <div>
                        <span className="font-title-md text-title-md text-on-surface block">
                          Perbaikan &amp; Servis Berkala AC Ruang Kuliah
                        </span>
                        <span className="font-body-md text-body-md text-on-surface-variant">
                          Tim teknisi sarana prasarana mulai melakukan penggantian unit kompresor yang rusak
                          di 12 ruang kelas prioritas mulai minggu ketiga bulan ini.
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <div>
                        <span className="font-title-md text-title-md text-on-surface block">
                          Penggantian Proyektor &amp; Kabel HDMI
                        </span>
                        <span className="font-body-md text-body-md text-on-surface-variant">
                          Sebanyak 15 unit proyektor baru telah disetujui pengadaannya untuk menggantikan
                          perangkat yang mengalami penurunan kualitas tampilan.
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
                <p>
                  BEM dan HMJ akan terus membuka kanal pemantauan melalui fitur{" "}
                  <strong>Lacak Pengaduan</strong> agar mahasiswa dapat melihat progres pengerjaan secara
                  transparan. Apabila masih ditemukan kendala serupa di ruang kelas lain, mahasiswa diimbau
                  untuk segera mengirimkan laporan disertai foto pendukung melalui portal ini.
                </p>
              </div>
              <div className="mt-10 p-6 rounded-xl bg-primary-fixed/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-title-md text-title-md text-on-primary-fixed">
                    Punya keluhan fasilitas serupa?
                  </h3>
                  <p className="font-body-md text-body-md text-on-primary-fixed-variant">
                    Sampaikan aspirasi Anda agar segera kami tindak lanjuti bersama HMJ terkait.
                  </p>
                </div>
                <GoLink
                  className="shrink-0 bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2.5 rounded-lg hover:bg-primary-container transition-all duration-200 active:scale-95"
                  href="/pengaduan/langkah-1"
                >
                  Buat Pengaduan
                </GoLink>
              </div>
            </div>
          </article>
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">analytics</span>
                </span>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">Ringkasan Advokasi</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Data Pengaduan Terkait</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-lg bg-surface-container-low">
                  <span className="font-headline-sm text-headline-sm text-primary block">142</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Laporan Masuk</span>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-low">
                  <span className="font-headline-sm text-headline-sm text-primary block">3 Poin</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Disepakati</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-title-lg text-title-lg text-on-surface">Berita Terkait</h2>
                <a className="font-label-sm text-label-sm text-primary hover:underline" href="#">
                  Lihat Semua
                </a>
              </div>
              <div className="space-y-5">
                <a
                  className="group block rounded-xl bg-surface-container-low/70 hover:bg-primary-fixed/30 p-3 transition-all duration-200"
                  href="#"
                >
                  <div className="flex gap-3.5 items-start">
                    <img
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwoiCYHyOasuDYkYAqlFvRwPY_tU5MLrVqe5gQytucX2pi2_yMpFsCRW3bipGd5_SyC67v8laBsVlJmLYPHPNkGl9p0Op10-ktCPnEo8ylDAWLJFR7ZO9U6cYgHaaktZX2Ec5DTH2fXeOXaCWDqV_2kq_-JyX4YQTtRyqGhJSfb5Yx86f7plnDwrdP7Mok15GMHwH-pBoUSgv2fc1-pPBIsf1Z54mfRRpgkGX2qr-P"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm mb-1.5">
                        Fasilitas Kampus
                      </span>
                      <h3 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        Perpanjangan Jam Operasional Perpustakaan Pusat Hingga Pukul 21.00 WIB
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">8 Mei 2025</p>
                    </div>
                  </div>
                </a>
                <a
                  className="group block rounded-xl bg-surface-container-low/70 hover:bg-primary-fixed/30 p-3 transition-all duration-200"
                  href="#"
                >
                  <div className="flex gap-3.5 items-start">
                    <img
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1bri-Ds1r9-aIjpnefMQuo7Rg2IBOHNurwRZnieZZk0lHipXlsr1_Nxj22CIVp6LnN_7oz0QQ2tl0RwI1U_VlVcprk6jx8Hiq20FmO5JjLsjD3d5Ur9A8uUUzoM6YZ7hMuPkjWYfLrmjH7Od1Z54T7V7qa-HAhnyW5jPUlQRLRCXWX4ER84VAoEy2VlLTgFw4GFKIJ4rzohBTPQmxw9BM_mMtS5KsuLbEPkKN6C0v"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm mb-1.5">
                        Layanan Akademik
                      </span>
                      <h3 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        Sosialisasi Alur Pengajuan Keringanan UKT Semester Gasal 2025/2026
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">3 Mei 2025</p>
                    </div>
                  </div>
                </a>
                <a
                  className="group block rounded-xl bg-surface-container-low/70 hover:bg-primary-fixed/30 p-3 transition-all duration-200"
                  href="#"
                >
                  <div className="flex gap-3.5 items-start">
                    <img
                      className="w-20 h-20 rounded-lg object-cover shrink-0"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbx2sLqWua9UANGq24S8bhOY5CL8ThK4uSVCFbsdtpjCvNItq99LuuUVgZeXKE1sFxUilRTQDT5NEPnXwcTi5akY4btnYxWohXIk2YpCXQ8DlMIIvHIpfGh4pj7Yju1_lE9xNnnfjqiCOI-AXTOJbsAYjSs67aHNsNK20L3X60aHVize9iODrLXpx2aUEy39PORe2zsGSzDn4d-ItszvFxtld2HHKgK2OMaWzHZjMz"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm mb-1.5">
                        Ormawa
                      </span>
                      <h3 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        Rekapitulasi Aspirasi Mahasiswa Fakultas Teknik &amp; Ekonomi Triwulan I
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">28 April 2025</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <PortalFooter active="Kilas Berita" className="mt-12" />
    </div>
  );
}
