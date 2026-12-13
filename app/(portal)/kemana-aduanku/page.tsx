"use client";

import { useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

const OPTIONS = [
  {
    key: "kebijakan",
    icon: "account_balance",
    title: "Kebijakan Universitas / Fasilitas Umum",
    text: "Aturan kampus, UKT, parkir, gedung rektorat, perpustakaan pusat, atau fasilitas lintas fakultas.",
    recTitle: "Rekomendasi: BEM Universitas",
    recText:
      "Permasalahan terkait kebijakan universitas dan fasilitas umum berada di bawah lingkup advokasi BEM Universitas agar dapat ditindaklanjuti langsung bersama pihak rektorat.",
  },
  {
    key: "perkuliahan",
    icon: "science",
    title: "Perkuliahan / Laboratorium Prodi",
    text: "Jadwal kuliah jurusan, alat laboratorium prodi, dosen pengampu, atau kurikulum program studi.",
    recTitle: "Rekomendasi: HMJ (Himpunan Mahasiswa Jurusan)",
    recText:
      "Keluhan mengenai perkuliahan, dosen, maupun fasilitas laboratorium program studi lebih cepat dan tepat ditangani oleh HMJ karena berkoordinasi langsung dengan ketua jurusan/prodi.",
  },
  {
    key: "organisasi",
    icon: "groups",
    title: "Kegiatan Organisasi / UKM",
    text: "Izin kegiatan mahasiswa tingkat universitas, dana kemahasiswaan, atau koordinasi antar UKM.",
    recTitle: "Rekomendasi: BEM Universitas",
    recText:
      "Aspirasi seputar kegiatan organisasi kemahasiswaan, perizinan acara lintas fakultas, dan UKM dikoordinasikan oleh BEM Universitas bersama bagian kemahasiswaan.",
  },
  {
    key: "administrasi",
    icon: "assignment",
    title: "Administrasi & Layanan Kampus",
    text: "Pelayanan birokrasi akademik pusat, sistem informasi mahasiswa (SIAKAD), atau surat keterangan.",
    recTitle: "Rekomendasi: BEM Universitas",
    recText:
      "Kendala administrasi pusat, layanan birokrasi kampus, dan sistem informasi akademik akan diteruskan oleh BEM Universitas ke unit layanan terkait.",
  },
];

export default function KemanaAduankuPage() {
  const [selected, setSelected] = useState("kebijakan");
  const recommendation = OPTIONS.find((o) => o.key === selected) ?? OPTIONS[0];

  return (
    <div className="bg-background text-on-background font-body-md text-body-md min-h-screen flex flex-col antialiased isolate">
      <title>{"Ke Mana Aduanku? - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Panduan" />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-fixed/50 via-background to-background pt-12 pb-10 bg-[linear-gradient(135deg,rgba(0,87,194,0.04)_25%,transparent_25%),linear-gradient(225deg,rgba(0,110,242,0.05)_25%,transparent_25%),linear-gradient(45deg,rgba(217,226,255,0.25)_25%,transparent_25%)] bg-[length:80px_80px]">
          <div className="max-w-7xl mx-auto px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-[0_12px_32px_-10px_rgba(0,87,194,0.12)] mb-5">
                <span className="material-symbols-outlined text-[18px]">explore</span>
                Pemandu Interaktif
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">Ke Mana Aduanku?</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Pilih lingkup permasalahan yang Anda alami untuk mendapatkan rekomendasi tujuan pengaduan yang
                paling tepat—apakah ditangani oleh{" "}
                <span className="font-semibold text-primary">BEM Universitas</span> atau{" "}
                <span className="font-semibold text-primary">HMJ</span>.
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-8 pb-16">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_12px_32px_-10px_rgba(0,87,194,0.12)] border border-outline-variant/30">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[22px]">help</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      Langkah 1 dari 1
                    </p>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Lingkup permasalahan apa yang ingin Anda laporkan?
                    </h2>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px]">touch_app</span>
                  Pilih satu opsi
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="options-grid">
                {OPTIONS.map((o) => {
                  const active = o.key === selected;
                  return (
                    <button
                      type="button"
                      className={cx(
                        "option-card group text-left p-6 rounded-xl bg-surface-container-low/70 hover:bg-surface-container-lowest border-2 transition-all duration-200 flex items-start gap-4 active:scale-[0.99]",
                        active
                          ? "border-primary bg-primary-fixed/20"
                          : "border-transparent hover:border-outline-variant/60",
                      )}
                      key={o.key}
                      onClick={() => setSelected(o.key)}
                    >
                      <div
                        className={cx(
                          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                          active
                            ? "bg-primary text-on-primary shadow-sm"
                            : "bg-surface-container-lowest text-primary border border-outline-variant/40 group-hover:bg-primary-fixed/50",
                        )}
                      >
                        <span className="material-symbols-outlined text-[24px]">{o.icon}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-title-md text-title-md text-on-surface">{o.title}</h3>
                          <span
                            className={cx(
                              "check-icon material-symbols-outlined text-[22px]",
                              active
                                ? "text-primary"
                                : "text-outline-variant opacity-0 group-hover:opacity-60",
                            )}
                          >
                            {active ? "check_circle" : "radio_button_unchecked"}
                          </span>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant">{o.text}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <div
              className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary p-8 md:p-10 shadow-[0_20px_48px_-12px_rgba(0,87,194,0.18)] transition-all duration-300"
              id="recommendation-card"
            >
              <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-surface-container-lowest/10 pointer-events-none" />
              <div className="absolute right-16 -bottom-16 w-40 h-40 rounded-full bg-surface-container-lowest/10 pointer-events-none" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container-lowest/20 backdrop-blur-sm text-on-primary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    Hasil Rekomendasi Tujuan
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-primary" id="rec-title">
                    {recommendation.recTitle}
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-primary/90" id="rec-desc">
                    {recommendation.recText}
                  </p>
                </div>
                <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <GoLink
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg hover:bg-primary-fixed active:scale-95 transition-all duration-200 shadow-md"
                    href="/pengaduan/langkah-2"
                    id="rec-cta"
                  >
                    <span>Lanjut ke Formulir Pengaduan</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </GoLink>
                  <span
                    className="inline-flex items-center justify-center gap-1.5 text-on-primary/80 font-body-sm text-body-sm"
                    id="rec-badge"
                  >
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    Estimasi respon awal: 1–2 hari kerja
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PortalFooter active="Panduan" />
    </div>
  );
}
