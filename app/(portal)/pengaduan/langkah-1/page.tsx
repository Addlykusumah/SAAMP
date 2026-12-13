"use client";

import { useState } from "react";
import { GoButton } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import StepIndicator from "@/components/portal/tepIndicator";
import { cx } from "@/lib/cx";

export default function PilihTujuanPage() {
  const [tujuan, setTujuan] = useState("BEM");

  return (
    <div className="bg-background text-on-background font-body-md text-body-md min-h-screen flex flex-col isolate">
      <title>{"Buat Pengaduan - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Buat Pengaduan" />
      <main className="flex-1 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-primary-fixed/60 via-tertiary-fixed/30 to-transparent pointer-events-none -z-10" />
        <div className="absolute top-12 right-10 w-64 h-64 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-24 left-10 w-48 h-48 rounded-full bg-tertiary-fixed/40 blur-3xl pointer-events-none -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 md:py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-sm text-primary font-label-sm text-label-sm mb-3 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Aspirasi &amp; Pengaduan Resmi Mahasiswa</span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-background mb-2">
              Formulir Pengaduan Mahasiswa
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Sampaikan keluhan, aspirasi, atau laporan Anda secara terstruktur kepada BEM atau HMJ. Setiap
              laporan akan ditindaklanjuti secara transparan.
            </p>
          </div>
          <StepIndicator current={1} />
          <form
            className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-[0_20px_40px_-12px_rgba(0,87,194,0.16)] border border-outline-variant/40"
            id="complaint-wizard-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="wizard-step space-y-6" id="step-1">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-background mb-1">
                  1. Pilih Tujuan Pengaduan
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Tentukan lembaga kemahasiswaan yang paling relevan untuk menangani laporan Anda.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="relative cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="tujuan"
                    type="radio"
                    value="BEM"
                    checked={tujuan === "BEM"}
                    onChange={() => setTujuan("BEM")}
                  />
                  <div className="p-5 rounded-xl border-2 border-outline-variant/60 bg-surface-container-low/50 peer-checked:border-primary peer-checked:bg-primary-fixed/25 transition-all duration-200 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-11 h-11 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                          <span className="material-symbols-outlined">account_balance</span>
                        </div>
                        <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                          check_circle
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-background mb-1">
                        BEM (Badan Eksekutif Mahasiswa)
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Ditujukan untuk isu tingkat universitas/fakultas, kebijakan kampus, fasilitas umum,
                        atau layanan kemahasiswaan lintas jurusan.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center gap-2 text-primary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>
                      <span>Estimasi respon: 1x24 jam kerja</span>
                    </div>
                  </div>
                </label>
                <label className="relative cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="tujuan"
                    type="radio"
                    value="HMJ"
                    checked={tujuan === "HMJ"}
                    onChange={() => setTujuan("HMJ")}
                  />
                  <div className="p-5 rounded-xl border-2 border-outline-variant/60 bg-surface-container-low/50 peer-checked:border-primary peer-checked:bg-primary-fixed/25 transition-all duration-200 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-11 h-11 rounded-lg bg-tertiary-fixed text-tertiary flex items-center justify-center">
                          <span className="material-symbols-outlined">diversity_3</span>
                        </div>
                        <span className="material-symbols-outlined text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                          check_circle
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-background mb-1">
                        HMJ (Himpunan Mahasiswa Jurusan)
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Ditujukan untuk isu spesifik program studi/jurusan, perkuliahan, laboratorium jurusan,
                        atau kegiatan internal himpunan.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-outline-variant/40 flex items-center gap-2 text-tertiary font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">school</span>
                      <span>Ditangani langsung oleh pengurus Prodi</span>
                    </div>
                  </div>
                </label>
              </div>
              <div
                id="hmj-prodi-container"
                className={cx(
                  "p-5 rounded-xl bg-surface-container-low border border-outline-variant/60 space-y-2 transition-all duration-200",
                  tujuan !== "HMJ" && "hidden",
                )}
              >
                <label
                  className="block font-label-lg text-label-lg text-on-background"
                  htmlFor="prodi-select"
                >
                  Pilih Jurusan / Program Studi <span className="text-error">*</span>
                </label>
                <select
                  className="w-full rounded-lg border-outline-variant bg-surface-container-lowest text-on-background font-body-md text-body-md focus:border-primary focus:ring-primary"
                  id="prodi-select"
                  name="prodi"
                >
                  <option value="">-- Pilih Jurusan / Program Studi --</option>
                  <option value="Teknik Informatika">HMJ Teknik Informatika</option>
                  <option value="Teknik Elektro">HMJ Teknik Elektro</option>
                  <option value="Teknik Mesin">HMJ Teknik Mesin</option>
                  <option value="Akuntansi">HMJ Akuntansi</option>
                  <option value="Administrasi Niaga">HMJ Administrasi Niaga</option>
                  <option value="Teknik Sipil">HMJ Teknik Sipil</option>
                  <option value="Teknik Kimia">HMJ Teknik Kimia</option>
                </select>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Laporan akan langsung diteruskan ke advokasi himpunan jurusan terkait.
                </p>
              </div>
            </div>
            <div
              className="mt-8 pt-6 border-t border-outline-variant/40 flex items-center justify-between gap-4"
              id="wizard-actions"
            >
              <div className="ml-auto flex items-center gap-3">
                <GoButton
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all active:scale-95 shadow-sm"
                  id="btn-next"
                  href="/pengaduan/langkah-2"
                >
                  <span>Selanjutnya</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </GoButton>
              </div>
            </div>
          </form>
        </div>
      </main>
      <PortalFooter active="Buat Pengaduan" className="" />
    </div>
  );
}