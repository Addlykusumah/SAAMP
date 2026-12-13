"use client";

import { useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

const NEWS = [
  {
    category: "Fasilitas Kampus",
    badge: "bg-primary-fixed text-on-primary-fixed-variant",
    badgeText: "Fasilitas Kampus",
    date: "14 Mei 2025",
    title: "Tindak Lanjut Pengaduan AC & Wi-Fi Gedung Kuliah Bersama Rampung 100%",
    text: "Menindaklanjuti 42 laporan mahasiswa melalui portal, tim sarana prasarana kampus bersama BEM telah menyelesaikan peremajaan 18 unit pendingin ruangan dan penambahan titik akses Wi-Fi di lantai 2 hingga 4.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwoiCYHyOasuDYkYAqlFvRwPY_tU5MLrVqe5gQytucX2pi2_yMpFsCRW3bipGd5_SyC67v8laBsVlJmLYPHPNkGl9p0Op10-ktCPnEo8ylDAWLJFR7ZO9U6cYgHaaktZX2Ec5DTH2fXeOXaCWDqV_2kq_-JyX4YQTtRyqGhJSfb5Yx86f7plnDwrdP7Mok15GMHwH-pBoUSgv2fc1-pPBIsf1Z54mfRRpgkGX2qr-P",
    alt: "Mahasiswa berdiskusi di ruang perpustakaan kampus",
  },
  {
    category: "Advokasi BEM",
    badge: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    badgeText: "Advokasi BEM",
    date: "11 Mei 2025",
    title: "Audiensi Keringanan UKT Semester Gasal: 185 Mahasiswa Disetujui",
    text: "Departemen Advokasi Kesejahteraan Mahasiswa BEM berhasil mengawal pengajuan peninjauan ulang UKT bagi mahasiswa terdampak kondisi ekonomi keluarga dengan tingkat persetujuan mencapai 92%.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbx2sLqWua9UANGq24S8bhOY5CL8ThK4uSVCFbsdtpjCvNItq99LuuUVgZeXKE1sFxUilRTQDT5NEPnXwcTi5akY4btnYxWohXIk2YpCXQ8DlMIIvHIpfGh4pj7Yju1_lE9xNnnfjqiCOI-AXTOJbsAYjSs67aHNsNK20L3X60aHVize9iODrLXpx2aUEy39PORe2zsGSzDn4d-ItszvFxtld2HHKgK2OMaWzHZjMz",
    alt: "Forum diskusi mahasiswa BEM di aula kampus",
  },
  {
    category: "Transparansi",
    badge: "bg-secondary-fixed text-on-secondary-fixed-variant",
    badgeText: "Transparansi",
    date: "08 Mei 2025",
    title: "Laporan Kinerja Triwulan I: 312 Tiket Pengaduan Terselesaikan",
    text: "Publikasi resmi rekapitulasi penanganan aspirasi mahasiswa periode Januari–Maret 2025. Rata-rata waktu respons awal kini meningkat menjadi kurang dari 24 jam kerja.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1bri-Ds1r9-aIjpnefMQuo7Rg2IBOHNurwRZnieZZk0lHipXlsr1_Nxj22CIVp6LnN_7oz0QQ2tl0RwI1U_VlVcprk6jx8Hiq20FmO5JjLsjD3d5Ur9A8uUUzoM6YZ7hMuPkjWYfLrmjH7Od1Z54T7V7qa-HAhnyW5jPUlQRLRCXWX4ER84VAoEy2VlLTgFw4GFKIJ4rzohBTPQmxw9BM_mMtS5KsuLbEPkKN6C0v",
    alt: "Presentasi mahasiswa di ruang seminar kampus",
  },
  {
    category: "Kegiatan HMJ",
    badge: "bg-primary-fixed text-on-primary-fixed-variant",
    badgeText: "Kegiatan HMJ",
    date: "04 Mei 2025",
    title: "Serap Aspirasi HMJ Teknik Informatika: Evaluasi Kurikulum & Lab",
    text: "Himpunan Mahasiswa Jurusan menggelar forum terbuka bersama Ketua Program Studi untuk membahas pembaruan perangkat lunak laboratorium serta penyesuaian jadwal praktikum.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCbx2sLqWua9UANGq24S8bhOY5CL8ThK4uSVCFbsdtpjCvNItq99LuuUVgZeXKE1sFxUilRTQDT5NEPnXwcTi5akY4btnYxWohXIk2YpCXQ8DlMIIvHIpfGh4pj7Yju1_lE9xNnnfjqiCOI-AXTOJbsAYjSs67aHNsNK20L3X60aHVize9iODrLXpx2aUEy39PORe2zsGSzDn4d-ItszvFxtld2HHKgK2OMaWzHZjMz",
    alt: "Kegiatan serap aspirasi mahasiswa di aula",
  },
  {
    category: "Fasilitas Kampus",
    badge: "bg-primary-fixed text-on-primary-fixed-variant",
    badgeText: "Fasilitas Kampus",
    date: "29 April 2025",
    title: "Penambahan Penerangan & CCTV Area Parkir Selatan Resmi Beroperasi",
    text: "Sebagai respons atas keluhan keamanan mahasiswa kelas malam, pihak rektorat telah memasang 12 lampu sorot LED dan 6 kamera pengawas baru di area parkir selatan.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1bri-Ds1r9-aIjpnefMQuo7Rg2IBOHNurwRZnieZZk0lHipXlsr1_Nxj22CIVp6LnN_7oz0QQ2tl0RwI1U_VlVcprk6jx8Hiq20FmO5JjLsjD3d5Ur9A8uUUzoM6YZ7hMuPkjWYfLrmjH7Od1Z54T7V7qa-HAhnyW5jPUlQRLRCXWX4ER84VAoEy2VlLTgFw4GFKIJ4rzohBTPQmxw9BM_mMtS5KsuLbEPkKN6C0v",
    alt: "Mahasiswa mengikuti seminar dan diskusi kampus",
  },
  {
    category: "Advokasi BEM",
    badge: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    badgeText: "Advokasi BEM",
    date: "25 April 2025",
    title: "Jam Operasional Perpustakaan Pusat Diperpanjang Hingga Pukul 21.00 WIB",
    text: "Usulan ratusan mahasiswa tingkat akhir melalui petisi portal pengaduan resmi disetujui. Perpustakaan kini buka lebih lama pada hari Senin hingga Jumat untuk mendukung penyusunan tugas akhir.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwoiCYHyOasuDYkYAqlFvRwPY_tU5MLrVqe5gQytucX2pi2_yMpFsCRW3bipGd5_SyC67v8laBsVlJmLYPHPNkGl9p0Op10-ktCPnEo8ylDAWLJFR7ZO9U6cYgHaaktZX2Ec5DTH2fXeOXaCWDqV_2kq_-JyX4YQTtRyqGhJSfb5Yx86f7plnDwrdP7Mok15GMHwH-pBoUSgv2fc1-pPBIsf1Z54mfRRpgkGX2qr-P",
    alt: "Mahasiswa belajar bersama di perpustakaan kampus",
  },
];

export default function KilasBeritaPage() {
  const [category, setCategory] = useState("Semua");
  const [query, setQuery] = useState("");
  const keyword = query.trim().toLowerCase();
  const visibleNews = NEWS.filter(
    (n) =>
      (category === "Semua" || n.category === category) &&
      [n.badgeText, n.date, n.title, n.text].join(" ").toLowerCase().includes(keyword),
  );

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col isolate">
      <title>{"Kilas Berita & Tindak Lanjut - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Kilas Berita" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-fixed/40 via-surface to-surface pt-12 pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm mb-4">
                <span
                  className="material-symbols-outlined text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  newspaper
                </span>
                <span>Informasi Terkini &amp; Transparansi Kampus</span>
              </div>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
                Kilas Berita &amp; Tindak Lanjut
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Pantau perkembangan terbaru advokasi BEM &amp; HMJ, realisasi perbaikan fasilitas kampus,
                serta laporan transparansi tindak lanjut aspirasi mahasiswa secara berkala.
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-8 -mt-2 mb-10">
          <div className="bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>{" "}
              <input
                className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                id="news-search"
                placeholder="Cari berita, isu advokasi, atau tindak lanjut..."
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div
              aria-label="Filter Kategori Berita"
              className="flex flex-wrap items-center gap-2"
              id="category-filters"
              role="tablist"
            >
              <button
                type="button"
                className={cx(
                  "filter-btn px-4 py-2 rounded-full font-label-lg text-label-lg transition-all duration-200 active:scale-95",
                  category === "Semua"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant",
                )}
                onClick={() => setCategory("Semua")}
              >
                Semua
              </button>
              <button
                type="button"
                className={cx(
                  "filter-btn px-4 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-all duration-200 active:scale-95",
                  category === "Advokasi BEM"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant",
                )}
                onClick={() => setCategory("Advokasi BEM")}
              >
                Advokasi BEM
              </button>
              <button
                type="button"
                className={cx(
                  "filter-btn px-4 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-all duration-200 active:scale-95",
                  category === "Kegiatan HMJ"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant",
                )}
                onClick={() => setCategory("Kegiatan HMJ")}
              >
                Kegiatan HMJ
              </button>
              <button
                type="button"
                className={cx(
                  "filter-btn px-4 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-all duration-200 active:scale-95",
                  category === "Fasilitas Kampus"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant",
                )}
                onClick={() => setCategory("Fasilitas Kampus")}
              >
                Fasilitas Kampus
              </button>
              <button
                type="button"
                className={cx(
                  "filter-btn px-4 py-2 rounded-full font-label-lg text-label-lg hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-all duration-200 active:scale-95",
                  category === "Transparansi"
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant",
                )}
                onClick={() => setCategory("Transparansi")}
              >
                Transparansi
              </button>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="news-grid">
            {visibleNews.map((news) => (
              <article
                className="news-card bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_18px_36px_-12px_rgba(0,87,194,0.2)] transition-all duration-300 flex flex-col"
                key={news.title}
              >
                <div className="relative h-52 w-full overflow-hidden bg-surface-container">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    src={news.image}
                    alt={news.alt}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={cx("px-3 py-1 rounded-full font-label-sm text-label-sm", news.badge)}>
                      {news.badgeText}
                    </span>
                    <span className="inline-flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-sm">calendar_today</span> {news.date}
                    </span>
                  </div>
                  <h2 className="font-title-lg text-title-lg text-on-surface mb-2.5 line-clamp-2">
                    {news.title}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-5 line-clamp-3 flex-1">
                    {news.text}
                  </p>
                  <GoLink
                    className="inline-flex items-center gap-1.5 text-primary font-label-lg text-label-lg hover:text-primary-container transition-colors group"
                    href="/kilas-berita/detail"
                  >
                    <span>Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-lg transition-transform duration-200 group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </GoLink>
                </div>
              </article>
            ))}
          </div>
          <div
            id="empty-state"
            className={cx(
              "text-center py-16 bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] mt-6",
              visibleNews.length > 0 && "hidden",
            )}
          >
            <span className="material-symbols-outlined text-5xl text-outline mb-3">search_off</span>
            <h3 className="font-title-lg text-title-lg text-on-surface mb-1">Berita tidak ditemukan</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Coba gunakan kata kunci lain atau pilih kategori &quot;Semua&quot;.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <nav aria-label="Navigasi Halaman Berita" className="flex items-center justify-center gap-2">
            <button
              aria-label="Halaman Sebelumnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-primary shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-xl">chevron_left</span>
            </button>
            <button
              aria-current="page"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm transition-all duration-200 active:scale-95"
              type="button"
            >
              1
            </button>
            <button
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-primary font-label-lg text-label-lg shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 active:scale-95"
              type="button"
            >
              2
            </button>
            <button
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-primary font-label-lg text-label-lg shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 active:scale-95"
              type="button"
            >
              3
            </button>
            <span className="px-2 text-outline font-label-lg text-label-lg">...</span>
            <button
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-primary font-label-lg text-label-lg shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 active:scale-95"
              type="button"
            >
              8
            </button>
            <button
              aria-label="Halaman Berikutnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:bg-primary-fixed hover:text-primary shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 active:scale-95"
              type="button"
            >
              <span className="material-symbols-outlined text-xl">chevron_right</span>
            </button>
          </nav>
        </section>
      </main>
      <PortalFooter active="Kilas Berita" className="" />
    </div>
  );
}
