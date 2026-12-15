"use client";

import { useState, type MouseEvent } from "react";
import PortalHeader from "@/components/portal/Header";
import { cx } from "@/lib/cx";

const FILL = { fontVariationSettings: "'FILL' 1" };
const SHADOW = "shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]";
const CARD = `bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30 ${SHADOW}`;

// Ganti angka di sini kalau datanya sudah ada.
const SUMMARY = [
  {
    label: "Total Pengaduan",
    value: "1.248",
    badge: "+12%",
    icon: "inbox",
    iconTone: "bg-primary-fixed text-primary",
    badgeTone: "bg-primary-fixed/60 text-on-primary-fixed-variant",
  },
  {
    label: "Pengaduan Selesai",
    value: "1.098",
    badge: "Tuntas",
    icon: "task_alt",
    iconTone: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
    badgeTone: "bg-tertiary-fixed/70 text-on-tertiary-fixed-variant",
  },
  {
    label: "Sedang Diproses",
    value: "104",
    badge: "Aktif",
    icon: "sync",
    iconTone: "bg-primary-fixed text-primary",
    badgeTone: "bg-primary-fixed text-primary",
  },
  {
    label: "Menunggu Verifikasi",
    value: "46",
    badge: "Antrean",
    icon: "hourglass_top",
    iconTone: "bg-secondary-container text-on-secondary-container",
    badgeTone: "bg-secondary-container text-on-secondary-container",
  },
];

/** Posisi titik grafik (x, y pada viewBox 640 x 240). */
const MONTHS = [
  { short: "Jan", name: "Januari", total: 115, x: 60, y: 155 },
  { short: "Feb", name: "Februari", total: 140, x: 110, y: 130 },
  { short: "Mar", name: "Maret", total: 128, x: 160, y: 142 },
  { short: "Apr", name: "April", total: 175, x: 210, y: 95 },
  { short: "Mei", name: "Mei", total: 162, x: 260, y: 108 },
  { short: "Jun", name: "Juni", total: 205, x: 310, y: 65 },
  { short: "Jul", name: "Juli", total: 222, x: 360, y: 48 },
  { short: "Agu", name: "Agustus", total: 236, x: 410, y: 34 },
  { short: "Sep", name: "September", total: 228, x: 460, y: 42 },
  { short: "Okt", name: "Oktober", total: 242, x: 510, y: 28 },
  { short: "Nov", name: "November", total: 235, x: 560, y: 35 },
  { short: "Des", name: "Desember", total: 248, x: 610, y: 22 },
];
const LINE = `M ${MONTHS.map((m) => `${m.x} ${m.y}`).join(" L ")}`;
const Y_LABELS = [
  { text: 250, x: 8, y: 24 },
  { text: 200, x: 8, y: 74 },
  { text: 150, x: 8, y: 124 },
  { text: 100, x: 8, y: 174 },
  { text: 50, x: 15, y: 214 },
];

const CATEGORIES = [
  { name: "Fasilitas Kampus", value: "412 (33%)", width: "82%", color: "bg-primary" },
  { name: "Akademik", value: "324 (26%)", width: "65%", color: "bg-primary-container" },
  { name: "Administrasi", value: "237 (19%)", width: "48%", color: "bg-surface-tint" },
  { name: "Organisasi", value: "162 (13%)", width: "34%", color: "bg-tertiary" },
  { name: "Pelayanan", value: "113 (9%)", width: "24%", color: "bg-secondary" },
];

export default function StatistikPage() {
  const [tooltip, setTooltip] = useState<{ text: string; left: number; top: number } | null>(null);

  const showTooltip = (e: MouseEvent<SVGCircleElement>, text: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parent = e.currentTarget.closest("div")!.getBoundingClientRect();
    setTooltip({ text, left: rect.left - parent.left - 35, top: rect.top - parent.top - 36 });
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col">
      <title>{"Dashboard Statistik & Transparansi - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Statistik" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-container to-surface-tint text-on-primary pt-14 pb-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-on-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-fixed/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-xl pointer-events-none" />
          <div className="max-w-7xl mx-auto px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/50 backdrop-blur-md border border-on-primary/20 font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-body-md" style={FILL}>
                  verified_user
                </span>
                <span>Dashboard Transparansi &amp; Statistik Publik</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg tracking-tight">Kamu Bilang, Kami Tindak.</h1>
              <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl leading-relaxed">
                Komitmen penuh BEM &amp; HMJ dalam menghadirkan tata kelola kampus yang terbuka dan akuntabel.
                Setiap aspirasi dicatat, diproses, dan dipublikasikan progresnya secara real-time dengan
                perlindungan identitas pelapor <strong className="font-semibold">100% anonim</strong>.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#statistik"
                  className="px-6 py-3 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-primary-fixed transition-all duration-200 active:scale-95 inline-flex items-center gap-2 shadow-md"
                >
                  <span>Lihat Data Lengkap</span>
                  <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </a>
                <div className="flex items-center gap-2 px-3 py-2">
                  <span className="material-symbols-outlined text-lg">lock</span>
                  <span>Enkripsi End-to-End &amp; Tanpa Log IP</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="statistik" className="max-w-7xl mx-auto px-8 -mt-12 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {SUMMARY.map((item) => (
              <div
                key={item.label}
                className={cx(
                  CARD,
                  "flex flex-col justify-between transition-all duration-200 hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)]",
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={cx("w-11 h-11 rounded-lg flex items-center justify-center", item.iconTone)}
                  >
                    <span className="material-symbols-outlined" style={FILL}>
                      {item.icon}
                    </span>
                  </span>
                  <span
                    className={cx("px-2.5 py-1 rounded-full font-label-sm text-label-sm", item.badgeTone)}
                  >
                    {item.badge}
                  </span>
                </div>
                <div>
                  <p className="text-on-surface-variant mb-1">{item.label}</p>
                  <p className="font-headline-md text-headline-md">{item.value}</p>
                </div>
              </div>
            ))}
            <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl p-6 flex flex-col justify-between shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-200 hover:shadow-[0_16px_36px_-10px_rgba(0,87,194,0.18)]">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-lg bg-on-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined" style={FILL}>
                    trending_up
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-on-primary/20 font-label-sm text-label-sm">
                  Optimal
                </span>
              </div>
              <div>
                <p className="text-on-primary/85 mb-1">Tingkat Penyelesaian</p>
                <p className="font-headline-md text-headline-md">88%</p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className={cx(CARD, "lg:col-span-7 flex flex-col justify-between")}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-headline-sm text-headline-sm">Tren Perkembangan Pengaduan Bulanan</h2>
                  <p className="text-on-surface-variant mt-1">
                    Volume laporan masuk periode Januari - Desember 2026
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
                      <stop offset="0%" stopColor="#0057c2" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#0057c2" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <g stroke="#e0e3e5" strokeDasharray="4 4">
                    {[20, 70, 120, 170, 210].map((y) => (
                      <line key={y} x1="40" x2="620" y1={y} y2={y} />
                    ))}
                  </g>
                  <g fill="#414755" fontFamily="Inter, sans-serif" fontSize="11">
                    {Y_LABELS.map((label) => (
                      <text key={label.text} x={label.x} y={label.y}>
                        {label.text}
                      </text>
                    ))}
                    {MONTHS.map((m) => (
                      <text key={m.short} x={m.x} y="232" textAnchor="middle">
                        {m.short}
                      </text>
                    ))}
                  </g>
                  <path d={`${LINE} L 610 210 L 60 210 Z`} fill="url(#blueAreaGrad)" />
                  <path
                    d={LINE}
                    fill="none"
                    stroke="#0057c2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />
                  <g fill="#ffffff" stroke="#0057c2" strokeWidth="3">
                    {MONTHS.map((m) => (
                      <circle
                        key={m.short}
                        className="cursor-pointer"
                        cx={m.x}
                        cy={m.y}
                        r="5"
                        onMouseEnter={(e) => showTooltip(e, `${m.name}: ${m.total} Laporan`)}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    ))}
                  </g>
                </svg>
                {tooltip && (
                  <div
                    className="absolute pointer-events-none bg-inverse-surface text-inverse-on-surface px-3 py-1.5 rounded-lg font-label-sm text-label-sm shadow-md"
                    style={{ left: tooltip.left, top: tooltip.top }}
                  >
                    {tooltip.text}
                  </div>
                )}
              </div>
            </div>

            <div className={cx(CARD, "lg:col-span-5 flex flex-col justify-between")}>
              <div className="mb-6">
                <h2 className="font-headline-sm text-headline-sm">Kategori Permasalahan Terbanyak</h2>
                <p className="text-on-surface-variant mt-1">Distribusi laporan berdasarkan bidang</p>
              </div>
              <div className="space-y-5 flex-1 flex flex-col justify-center">
                {CATEGORIES.map((c) => (
                  <div key={c.name} className="space-y-1.5">
                    <div className="flex justify-between items-center font-label-lg text-label-lg">
                      <span>{c.name}</span>
                      <span className="text-primary">{c.value}</span>
                    </div>
                    <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                      <div className={cx("h-full rounded-full", c.color)} style={{ width: c.width }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
