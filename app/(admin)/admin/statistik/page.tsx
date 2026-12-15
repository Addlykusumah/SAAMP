"use client";

import { useState } from "react";
import { Toast } from "@/components/admin/ui";

const KPIS = [
  { label: "Total Aduan Masuk", value: "148", note: "Akumulasi BEM & seluruh HMJ", icon: "inbox", tone: "bg-blue-50 text-blue-700" },
  { label: "Tingkat Penyelesaian", value: "94%", note: "139 aduan tuntas ditindaklanjuti", icon: "task_alt", tone: "bg-emerald-50 text-emerald-700" },
  { label: "Rata-Rata Waktu Respon", value: "16,4 Jam", note: "Target SLA maksimal 24 jam", icon: "schedule", tone: "bg-slate-100 text-slate-700" },
  { label: "Disposisi Salah Tujuan", value: "19", note: "Dialihkan antar BEM ↔ HMJ", icon: "swap_horiz", tone: "bg-rose-50 text-rose-700" },
];

const CATEGORIES = [
  { label: "Fasilitas & Sarana Kampus", count: 56, percent: 38 },
  { label: "Akademik & Praktikum Jurusan", count: 44, percent: 30 },
  { label: "Keuangan, UKT & Beasiswa", count: 31, percent: 21 },
  { label: "Kemahasiswaan & Organisasi", count: 17, percent: 11 },
];

const UNITS = [
  { unit: "BEM Kampus", masuk: 64, tuntas: 61, ratio: "95%" },
  { unit: "HMJ Tek. Informasi", masuk: 48, tuntas: 45, ratio: "94%" },
  { unit: "HMJ Teknik Elektro", masuk: 36, tuntas: 33, ratio: "92%" },
];

export default function StatistikAdminPage() {
  const [period, setPeriod] = useState("Desember 2026");
  const [publicPanel, setPublicPanel] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <>
      <title>Statistik &amp; Transparansi Admin - Portal Pengaduan</title>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-slate-900">Periode &amp; Sinkronisasi Transparansi</h2>
          <p className="text-xs text-slate-500">
            Pilih rentang waktu laporan dan sinkronkan statistik ke halaman Transparansi portal mahasiswa.
          </p>
        </div>
        <div className="flex shrink-0 flex-nowrap items-center gap-3">
          <select
            aria-label="Pilih Periode"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
          >
            {["Desember 2026", "Semester Ganjil 2026", "Tahun 2026"].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => notify(`Statistik periode ${period} disinkronkan ke halaman Transparansi User.`)}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <span className="material-symbols-outlined text-base">public</span>
            Sinkronkan ke Portal User
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
          <div key={kpi.label} className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-slate-500">{kpi.label}</span>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${kpi.tone}`}>
                <span className="material-symbols-outlined text-xl">{kpi.icon}</span>
              </span>
            </div>
            <div>
              <p className="text-3xl font-bold tabular-nums text-slate-900">{kpi.value}</p>
              <p className="mt-1 text-xs text-slate-500">{kpi.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              Publikasi Aktif
            </span>
            <h2 className="font-bold text-slate-900">Integrasi Halaman Transparansi Mahasiswa</h2>
          </div>
          <p className="text-sm text-slate-500">
            Data kategori aduan, rasio penyelesaian, dan ringkasan disposisi tampil anonim di portal mahasiswa.
          </p>
        </div>
        <label className="flex shrink-0 cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
          <input
            type="checkbox"
            checked={publicPanel}
            onChange={(e) => {
              setPublicPanel(e.target.checked);
              notify(
                e.target.checked
                  ? "Panel Transparansi Publik diaktifkan di portal user."
                  : "Panel Transparansi Publik disembunyikan sementara.",
              );
            }}
            className="rounded text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm font-semibold text-slate-900">Tampilkan di Portal User</span>
        </label>
      </section>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900">Sebaran Aduan per Kategori</h2>
            <span className="text-xs text-slate-500">Total 148 Aduan</span>
          </div>
          <div className="space-y-4">
            {CATEGORIES.map((c) => (
              <div key={c.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-900">{c.label}</span>
                  <span className="font-semibold tabular-nums text-slate-900">
                    {c.count} ({c.percent}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${c.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900">Transparansi Disposisi BEM ↔ HMJ</h2>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">
              19 Dialihkan
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">HMJ → BEM Kampus</p>
              <p className="text-2xl font-bold tabular-nums text-slate-900">12 Tiket</p>
              <p className="text-xs text-slate-500">Dominan isu UKT &amp; parkir umum</p>
            </div>
            <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">BEM / HMJ → HMJ Terkait</p>
              <p className="text-2xl font-bold tabular-nums text-slate-900">7 Tiket</p>
              <p className="text-xs text-slate-500">Dominan fasilitas lab &amp; jadwal prodi</p>
            </div>
          </div>
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-900">Kinerja Unit Pengelola</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200">
                    {["Unit", "Masuk", "Tuntas", "Rasio"].map((h, i) => (
                      <th
                        key={h}
                        className={`py-2 text-xs font-semibold text-slate-500 ${i === 3 ? "text-right" : ""}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {UNITS.map((row) => (
                    <tr key={row.unit}>
                      <td className="py-2.5 text-sm font-medium text-slate-900">{row.unit}</td>
                      <td className="py-2.5 text-sm tabular-nums text-slate-500">{row.masuk}</td>
                      <td className="py-2.5 text-sm tabular-nums text-slate-500">{row.tuntas}</td>
                      <td className="py-2.5 text-right text-sm font-semibold tabular-nums text-slate-900">
                        {row.ratio}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <Toast message={toast} />
    </>
  );
}
