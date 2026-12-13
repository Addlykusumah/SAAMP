"use client";

import { type MouseEvent, useState } from "react";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

export default function StatistikPage() {
  const [tooltip, setTooltip] = useState<{ text: string; left: number; top: number } | null>(null);

  const showTooltip = (e: MouseEvent<SVGCircleElement>, text: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parent = e.currentTarget.closest("div")!.getBoundingClientRect();
    setTooltip({ text, left: rect.left - parent.left - 35, top: rect.top - parent.top - 36 });
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col isolate">
      <title>{"Dashboard Statistik & Transparansi - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Beranda" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-container to-surface-tint text-on-primary pt-14 pb-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-on-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-fixed/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-on-primary/15 backdrop-blur-md border border-on-primary/20 text-on-primary font-label-sm text-label-sm">
                <span
                  className="material-symbols-outlined text-body-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified_user
                </span>
                <span>Dashboard Transparansi &amp; Statistik Publik</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg tracking-tight text-on-primary">
                Kamu Bilang, Kami Tindak.
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl leading-relaxed">
                Komitmen penuh BEM &amp; HMJ dalam menghadirkan tata kelola kampus yang terbuka dan akuntabel.
                Setiap aspirasi dicatat, diproses, dan dipublikasikan progresnya secara real-time dengan
                perlindungan identitas pelapor{" "}
                <strong className="font-semibold text-on-primary">100% anonim</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  className="px-6 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-primary-fixed transition-all duration-200 active:scale-95 inline-flex items-center gap-2 shadow-md"
                  href="#statistik"
                >
                  <span>Lihat Data Lengkap</span>
                  <span className="material-symbols-outlined text-body-lg">arrow_downward</span>
                </a>
                <div className="flex items-center gap-2 text-on-primary/90 font-body-md text-body-md px-3 py-2">
                  <span className="material-symbols-outlined text-body-lg">lock</span>
                  <span>Enkripsi End-to-End &amp; Tanpa Log IP</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 hidden lg:flex justify-end">
              <div className="relative w-full max-w-md rounded-xl overflow-hidden bg-surface-container-lowest/15 backdrop-blur-md border border-on-primary/25 p-5 shadow-xl">
                <img
                  className="w-full h-56 object-cover rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYigWBkaiF9aRcvn1cb4PwV4N6qEmzKzgIqorflnLAINWacnbAhVvZ6wms_t1n1atm5n93OVDY6CsKqDmvEEmklx8Xw3NBGoLcFxQUXdW3aJvJEpWkNOSdn56Cu0cev1YEED-ORgCK13lmwAZuQzCP9VkKXlNsmYI43VF_6L4K3CLa00G2q-Bn_R7epH757vixX9St7UZOlqdxk5NNTDTDjVAeDBy_PasJbAHlTjGx"
                />
                <div className="mt-4 flex items-center justify-between text-on-primary">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-primary/80">Pembaruan Terakhir</p>
                    <p className="font-title-md text-title-md">Real-time • Periode 2025</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-on-primary/20 font-label-sm text-label-sm">
                    <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse" />
                    Live Data
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-8 -mt-12 relative z-20" id="statistik">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)] transition-all duration-200 border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    inbox
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed/60 text-on-primary-fixed-variant font-label-sm text-label-sm">
                  +12%
                </span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-1">Total Pengaduan</p>
                <p className="font-headline-md text-headline-md text-on-surface">1.248</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)] transition-all duration-200 border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    task_alt
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed/70 text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                  Tuntas
                </span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-1">Pengaduan Selesai</p>
                <p className="font-headline-md text-headline-md text-on-surface">1.098</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)] transition-all duration-200 border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    sync
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm">
                  Aktif
                </span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-1">Sedang Diproses</p>
                <p className="font-headline-md text-headline-md text-on-surface">104</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)] transition-all duration-200 border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    hourglass_top
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                  Antrean
                </span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface-variant mb-1">Menunggu Verifikasi</p>
                <p className="font-headline-md text-headline-md text-on-surface">46</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)] transition-all duration-200 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-on-primary/20 text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    trending_up
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-on-primary/20 text-on-primary font-label-sm text-label-sm">
                  Optimal
                </span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-primary/85 mb-1">Tingkat Penyelesaian</p>
                <p className="font-headline-md text-headline-md text-on-primary">88%</p>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Tren Perkembangan Pengaduan Bulanan
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                    Volume laporan masuk periode Januari – Agustus 2025
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <span>Laporan Masuk</span>
                </div>
              </div>
              <div className="relative w-full h-72">
                <svg
                  aria-label="Grafik Tren Pengaduan Bulanan"
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 640 240"
                >
                  <defs>
                    <linearGradient id="blueAreaGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#0057c2" stopOpacity="0.28" />{" "}
                      <stop offset="100%" stopColor="#0057c2" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <g stroke="#e0e3e5" strokeDasharray="4 4" strokeWidth="1">
                    <line x1="40" x2="620" y1="20" y2="20" /> <line x1="40" x2="620" y1="70" y2="70" />{" "}
                    <line x1="40" x2="620" y1="120" y2="120" /> <line x1="40" x2="620" y1="170" y2="170" />{" "}
                    <line x1="40" x2="620" y1="210" y2="210" />
                  </g>
                  <g fill="#414755" fontFamily="Inter, sans-serif" fontSize="11">
                    <text x="8" y="24">
                      250
                    </text>{" "}
                    <text x="8" y="74">
                      200
                    </text>{" "}
                    <text x="8" y="124">
                      150
                    </text>{" "}
                    <text x="8" y="174">
                      100
                    </text>{" "}
                    <text x="15" y="214">
                      50
                    </text>
                  </g>
                  <path
                    d="M 60 155 L 140 130 L 220 142 L 300 95 L 380 108 L 460 65 L 540 48 L 610 34 L 610 210 L 60 210 Z"
                    fill="url(#blueAreaGrad)"
                  />
                  <path
                    d="M 60 155 L 140 130 L 220 142 L 300 95 L 380 108 L 460 65 L 540 48 L 610 34"
                    fill="none"
                    stroke="#0057c2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />
                  <g fill="#ffffff" stroke="#0057c2" strokeWidth="3">
                    <circle
                      className="cursor-pointer hover:r-7 transition-all"
                      cx="60"
                      cy="155"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Januari: 115 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="140"
                      cy="130"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Februari: 140 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="220"
                      cy="142"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Maret: 128 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="300"
                      cy="95"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "April: 175 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="380"
                      cy="108"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Mei: 162 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="460"
                      cy="65"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Juni: 205 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="540"
                      cy="48"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Juli: 222 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />{" "}
                    <circle
                      className="cursor-pointer"
                      cx="610"
                      cy="34"
                      r="5"
                      onMouseEnter={(e) => showTooltip(e, "Agustus: 236 Laporan")}
                      onMouseLeave={() => setTooltip(null)}
                    />
                  </g>
                  <g fill="#414755" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle">
                    <text x="60" y="232">
                      Jan
                    </text>{" "}
                    <text x="140" y="232">
                      Feb
                    </text>{" "}
                    <text x="220" y="232">
                      Mar
                    </text>{" "}
                    <text x="300" y="232">
                      Apr
                    </text>{" "}
                    <text x="380" y="232">
                      Mei
                    </text>{" "}
                    <text x="460" y="232">
                      Jun
                    </text>{" "}
                    <text x="540" y="232">
                      Jul
                    </text>{" "}
                    <text x="610" y="232">
                      Agu
                    </text>
                  </g>
                </svg>
                <div
                  id="chart-tooltip"
                  className={cx(
                    "absolute pointer-events-none bg-inverse-surface text-inverse-on-surface px-3 py-1.5 rounded-lg font-label-sm text-label-sm shadow-md",
                    !tooltip && "hidden",
                  )}
                  style={{ left: tooltip?.left, top: tooltip?.top }}
                >
                  {tooltip?.text}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-6 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="mb-6">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Kategori Permasalahan Terbanyak
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Distribusi laporan berdasarkan bidang
                </p>
              </div>
              <div className="space-y-5 flex-1 flex flex-col justify-center">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center font-label-lg text-label-lg">
                    <span className="text-on-surface">Fasilitas Kampus</span>
                    <span className="text-primary">412 (33%)</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: "82%" }} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center font-label-lg text-label-lg">
                    <span className="text-on-surface">Akademik</span>
                    <span className="text-primary">324 (26%)</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: "65%" }} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center font-label-lg text-label-lg">
                    <span className="text-on-surface">Administrasi</span>
                    <span className="text-primary">237 (19%)</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-surface-tint rounded-full" style={{ width: "48%" }} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center font-label-lg text-label-lg">
                    <span className="text-on-surface">Organisasi</span>
                    <span className="text-primary">162 (13%)</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary rounded-full" style={{ width: "34%" }} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center font-label-lg text-label-lg">
                    <span className="text-on-surface">Pelayanan</span>
                    <span className="text-primary">113 (9%)</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-secondary rounded-full" style={{ width: "24%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PortalFooter active="Beranda" className="" />
    </div>
  );
}
