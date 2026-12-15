"use client";

import Link from "next/link";
import { useState } from "react";

const HMJ = [
  "HMJ Teknologi Informasi",
  "HMJ Teknik Elektro",
  "HMJ Teknik Mesin",
  "HMJ Akuntansi",
  "HMJ Administrasi Niaga",
  "HMJ Teknik Sipil",
  "HMJ Teknik Kimia",
];

export default function PilihPeranPage() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [hmj, setHmj] = useState(HMJ[0]);

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <title>Pilih Peran Login - Portal Pengaduan BEM &amp; HMJ</title>
      <div className="w-full max-w-4xl space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
            <span className="material-symbols-outlined text-base">login</span>
            Akses Portal Pengaduan
          </span>
          <h1 className="text-3xl font-bold leading-tight text-slate-900">
            Pilih Jenis Akun untuk Masuk
          </h1>
          <p className="text-sm text-slate-600">
            Tentukan peran Anda terlebih dahulu. Halaman login dan tujuan setelah masuk
            akan menyesuaikan peran yang dipilih.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <article
            className={`flex flex-col justify-between rounded-xl border bg-white p-8 shadow-sm transition ${
              adminOpen ? "" : "border-slate-200"
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Pelapor / Mahasiswa
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Login User</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Untuk mahasiswa aktif yang ingin menyampaikan aspirasi, mengunggah bukti
                  aduan, dan memantau progres penyelesaian tiket.
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-slate-100 pt-3">
                {[
                  "Kirim pengaduan ke BEM atau HMJ",
                  "Lacak status & riwayat tiket real-time",
                  "Dukungan pelaporan anonim terenkripsi",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="material-symbols-outlined text-base text-blue-600">
                      check_circle
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/login?role=user"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Masuk sebagai User
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </article>

          <article
            className={`flex flex-col justify-between rounded-xl border bg-white p-8 shadow-sm transition ${
              adminOpen ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200"
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Pengurus Organisasi
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Login Admin</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Untuk pengurus resmi BEM dan HMJ dalam menindaklanjuti laporan masuk,
                  memperbarui status, dan mengalihkan aduan salah tujuan.
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-slate-100 pt-3">
                {[
                  "Kelola & tindak lanjuti tiket pengaduan",
                  "Alihkan aduan salah tujuan (BEM ↔ HMJ)",
                  "Publikasi berita & jadwal audiensi",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="material-symbols-outlined text-base text-blue-600">
                      check_circle
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setAdminOpen((open) => !open)}
              aria-expanded={adminOpen}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50"
            >
              Masuk sebagai Admin
              <span className="material-symbols-outlined text-base">
                {adminOpen ? "expand_less" : "expand_more"}
              </span>
            </button>
          </article>
        </div>

        {adminOpen && (
          <section
            aria-label="Pilih Organisasi Admin"
            className="space-y-6 rounded-xl border-2 border-blue-500 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <span className="material-symbols-outlined text-xl">account_tree</span>
                </span>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Pilih Portal Login Admin</h3>
                  <p className="text-sm text-slate-500">
                    Tentukan apakah Anda masuk sebagai pengurus tingkat kampus (BEM) atau
                    tingkat jurusan (HMJ).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAdminOpen(false)}
                className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-200 sm:self-center"
              >
                <span className="material-symbols-outlined text-base">close</span>
                Tutup
              </button>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-400">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">
                    <span className="material-symbols-outlined text-base">apartment</span>
                    Tingkat Kampus
                  </span>
                  <h4 className="text-xl font-bold text-slate-900">Login Admin BEM</h4>
                  <p className="text-sm text-slate-500">
                    Badan Eksekutif Mahasiswa — mengelola aduan fasilitas umum kampus,
                    kebijakan rektorat, UKT, beasiswa, dan koordinasi lintas jurusan.
                  </p>
                </div>
                <Link
                  href="/login?role=admin-bem"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Lanjut Login Admin BEM
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-400">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    <span className="material-symbols-outlined text-base">groups</span>
                    Tingkat Jurusan
                  </span>
                  <h4 className="text-xl font-bold text-slate-900">Login Admin HMJ</h4>
                  <p className="text-sm text-slate-500">
                    Himpunan Mahasiswa Jurusan — mengelola aduan akademik prodi, praktikum
                    laboratorium, dosen pengampu, dan fasilitas jurusan.
                  </p>
                  <div className="pt-1">
                    <label htmlFor="hmj-select" className="mb-1.5 block text-xs font-medium text-slate-900">
                      Pilih Himpunan Jurusan
                    </label>
                    <select
                      id="hmj-select"
                      value={hmj}
                      onChange={(e) => setHmj(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {HMJ.map((h) => (
                        <option key={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <Link
                  href={`/login?role=admin-hmj&org=${encodeURIComponent(hmj)}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Lanjut Login Admin HMJ
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
          </section>
        )}

        <p className="text-center text-sm text-slate-500">
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Kembali ke beranda
          </Link>
        </p>
      </div>
    </main>
  );
}
