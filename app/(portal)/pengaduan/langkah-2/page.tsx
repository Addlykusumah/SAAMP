"use client";

import { useState } from "react";
import { GoButton } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import StepIndicator from "@/components/portal/tepIndicator";
import { cx } from "@/lib/cx";

const CATEGORIES = [
  {
    name: "Akademik",
    icon: "school",
    text: "Permasalahan terkait perkuliahan, dosen, jadwal, dan kegiatan akademik.",
  },
  {
    name: "Fasilitas Kampus",
    icon: "apartment",
    text: "Permasalahan terkait ruang kelas, laboratorium, toilet, dan fasilitas umum.",
  },
  {
    name: "Organisasi Mahasiswa",
    icon: "groups",
    text: "Permasalahan terkait kegiatan, pelayanan, dan aktivitas organisasi mahasiswa.",
  },
  {
    name: "Administrasi",
    icon: "description",
    text: "Permasalahan terkait surat-menyurat, pelayanan administrasi, dan birokrasi kampus.",
  },
  {
    name: "Pelayanan Kampus",
    icon: "support_agent",
    text: "Permasalahan terkait kualitas pelayanan di lingkungan kampus.",
  },
  {
    name: "Lingkungan Kampus",
    icon: "eco",
    text: "Permasalahan terkait kebersihan, keamanan, kenyamanan, dan lingkungan kampus.",
  },
  { name: "Lainnya", icon: "more_horiz", text: "Untuk permasalahan yang tidak termasuk kategori di atas." },
];

export default function PilihKategoriPage() {
  const [selected, setSelected] = useState("Fasilitas Kampus");

  return (
    <div className="bg-background text-on-background font-body-md text-body-md min-h-screen flex flex-col antialiased selection:bg-primary-fixed selection:text-on-primary-fixed isolate">
      <title>
        {"Formulir Pengaduan Mahasiswa - Langkah 2: Pilih Kategori | Portal Pengaduan BEM & HMJ POLINEMA"}
      </title>
      <PortalHeader active="Buat Pengaduan" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed/60 text-primary font-label-sm text-label-sm mb-4">
            <span
              className="material-symbols-outlined text-base"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            <span>Aspirasi &amp; Pengaduan Resmi Mahasiswa</span>
          </div>
          <h1 className="font-headline-md text-headline-md sm:font-headline-lg sm:text-headline-lg text-on-surface mb-3">
            Formulir Pengaduan Mahasiswa
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Sampaikan keluhan, aspirasi, atau laporan Anda secara terstruktur kepada BEM atau HMJ. Setiap
            laporan akan ditindaklanjuti secara transparan.
          </p>
        </div>
        <StepIndicator current={2} />
        <section className="max-w-5xl mx-auto bg-surface-container-lowest rounded-xl p-6 sm:p-10 shadow-[0_18px_40px_-14px_rgba(0,87,194,0.14)] border border-outline-variant/30">
          <div className="mb-8">
            <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
              2. Pilih Kategori Pengaduan
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Pilih kategori yang paling sesuai dengan permasalahan yang ingin kamu sampaikan.
            </p>
          </div>
          <div
            aria-label="Kategori Pengaduan"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10"
            id="category-grid"
            role="radiogroup"
          >
            {CATEGORIES.map((c) => {
              const active = c.name === selected;
              return (
                <button
                  role="radio"
                  type="button"
                  className={cx(
                    "category-card group text-left p-5 rounded-xl border-2 transition-all duration-200 flex flex-col justify-between relative focus:outline-none focus:ring-2 focus:ring-primary/40",
                    active
                      ? "border-primary bg-primary-fixed/30"
                      : "border-outline-variant/50 bg-surface-container-lowest hover:border-primary/60 hover:bg-surface-container-low/50",
                  )}
                  key={c.name}
                  aria-checked={active}
                  onClick={() => setSelected(c.name)}
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={cx(
                          "card-icon-wrap w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200",
                          active ? "bg-primary text-on-primary" : "bg-secondary-fixed/60 text-primary",
                        )}
                      >
                        <span className="material-symbols-outlined text-2xl">{c.icon}</span>
                      </div>
                      <div
                        className={cx(
                          "card-check w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                          active ? "border-primary bg-primary" : "border-outline-variant",
                        )}
                      >
                        <span
                          className={cx(
                            "material-symbols-outlined text-sm text-on-primary transition-opacity duration-200",
                            active ? "opacity-100" : "opacity-0",
                          )}
                        >
                          check
                        </span>
                      </div>
                    </div>
                    <h3
                      className={cx(
                        "font-title-md text-title-md mb-1.5",
                        active ? "text-primary" : "text-on-surface",
                      )}
                    >
                      {c.name}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6 border-t border-outline-variant/40">
            <GoButton
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-secondary-fixed text-primary font-label-lg text-label-lg hover:bg-primary-fixed transition-all duration-200 active:scale-95"
              href="/pengaduan/langkah-1"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              <span>Kembali</span>
            </GoButton>
            <GoButton
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 active:scale-95 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]"
              id="next-btn"
              href="/pengaduan/langkah-3"
            >
              <span>Selanjutnya</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </GoButton>
          </div>
        </section>
      </main>
      <PortalFooter active="Buat Pengaduan" />
    </div>
  );
}