"use client";

import { useState, type FormEvent } from "react";
import { Modal, Toast } from "@/components/admin/ui";

type Agenda = {
  id: number;
  year: number;
  month: number;
  day: number;
  title: string;
  time: string;
  reminder: boolean;
};

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const INITIAL: Agenda[] = [
  {
    id: 1,
    year: 2026,
    month: 11,
    day: 15,
    title: "Forum Advokasi BEM x Pimpinan Kampus",
    time: "09.00 WIB · Ruang Rapat Senat",
    reminder: true,
  },
  {
    id: 2,
    year: 2026,
    month: 11,
    day: 18,
    title: "Evaluasi Jadwal Praktikum Lab TI",
    time: "13.30 WIB · Gedung Sipil Lt. 6",
    reminder: true,
  },
  {
    id: 3,
    year: 2026,
    month: 11,
    day: 22,
    title: "Batas Akhir Berkas Banding UKT",
    time: "16.00 WIB · Portal Pengaduan BEM",
    reminder: true,
  },
];

export default function KalenderAdminPage() {
  const [cursor, setCursor] = useState({ year: 2026, month: 11 });
  const [agendas, setAgendas] = useState(INITIAL);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("2026-12-15");
  const [time, setTime] = useState("10:00");
  const [location, setLocation] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  const monthAgendas = agendas.filter(
    (a) => a.year === cursor.year && a.month === cursor.month,
  );
  const sorted = [...monthAgendas].sort((a, b) => a.day - b.day);

  const shiftMonth = (delta: number) => {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
  };

  const openModal = () => {
    setTitle("");
    setTime("10:00");
    setLocation("");
    setDate(`${cursor.year}-${String(cursor.month + 1).padStart(2, "0")}-15`);
    setOpen(true);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const [y, m, d] = date.split("-").map(Number);
    if (!y || !m || !d) return;
    const formattedTime = `${(time || "10:00").replace(":", ".")} WIB`;
    setAgendas((prev) => [
      ...prev,
      {
        id: Date.now(),
        year: y,
        month: m - 1,
        day: d,
        title: title.trim(),
        time: `${formattedTime} · ${location.trim()}`,
        reminder: true,
      },
    ]);
    setCursor({ year: y, month: m - 1 });
    setOpen(false);
    notify("Jadwal baru ditambahkan ke Kalender & Pengingat.");
  };

  const toggleReminder = (id: number) => {
    const target = agendas.find((a) => a.id === id);
    setAgendas((prev) => prev.map((a) => (a.id === id ? { ...a, reminder: !a.reminder } : a)));
    if (target) notify(target.reminder ? "Pengingat agenda dinonaktifkan." : "Pengingat agenda diaktifkan.");
  };

  const yearOptions = Array.from(new Set([2026, 2027, 2028, cursor.year])).sort();

  const firstDay = new Date(cursor.year, cursor.month, 1).getDay();
  const totalDays = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = cursor.year === 2026 && cursor.month === 11;

  return (
    <>
      <title>Kalender Audiensi &amp; Pengingat - Portal Pengaduan</title>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-slate-900">Kelola Jadwal &amp; Pengingat Agenda</h2>
          <p className="text-xs text-slate-500">
            Tambahkan jadwal audiensi atau pengingat baru untuk menandai tanggal pada kalender.
          </p>
        </div>
        <button
          type="button"
          onClick={openModal}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:self-auto"
        >
          <span className="material-symbols-outlined text-base">add_alert</span>
          Tambah Jadwal &amp; Pengingat
        </button>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {MONTHS[cursor.month]} {cursor.year}
              </h2>
              <p className="text-xs text-slate-500">Agenda audiensi dan batas waktu tindak lanjut aduan</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Bulan sebelumnya"
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 transition hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-base">chevron_left</span>
              </button>
              <select
                aria-label="Pilih bulan"
                value={cursor.month}
                onChange={(e) => setCursor({ ...cursor, month: Number(e.target.value) })}
                className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-3 pr-8 text-xs font-semibold"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                aria-label="Pilih tahun"
                value={cursor.year}
                onChange={(e) => setCursor({ ...cursor, year: Number(e.target.value) })}
                className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-3 pr-8 text-xs font-semibold tabular-nums"
              >
                {yearOptions.map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Bulan selanjutnya"
                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 transition hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-base">chevron_right</span>
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">
                {agendas.length} Agenda Aktif
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center">
            {DAYS.map((d) => (
              <div key={d} className="py-2 text-xs font-semibold text-slate-500">
                {d}
              </div>
            ))}
            {cells.map((day, i) => {
              if (day === null) return <div key={`blank-${i}`} className="h-14 rounded-lg bg-slate-50" />;
              const events = sorted.filter((a) => a.day === day);
              const today = isToday && day === 12;
              return (
                <div
                  key={day}
                  className={`h-14 rounded-lg border p-1.5 text-left ${
                    today
                      ? "border-2 border-blue-500 bg-blue-50/40"
                      : events.length > 0
                        ? "border-blue-200 bg-blue-50"
                        : "border-slate-200"
                  }`}
                >
                  <span
                    className={`text-xs tabular-nums ${
                      today || events.length > 0 ? "font-bold text-slate-900" : "text-slate-500"
                    }`}
                  >
                    {day}
                  </span>
                  {events.length > 0 && (
                    <span className="block truncate text-xs font-semibold text-slate-900">
                      {events[0].title}
                    </span>
                  )}
                  {today && <span className="block text-xs text-slate-700">Hari Ini</span>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-slate-900">Daftar Agenda &amp; Pengingat</h2>
            <span className="text-xs text-slate-500">Sinkron ke Portal User</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {agendas.map((agenda) => (
              <li key={agenda.id} className="flex items-start justify-between gap-3 py-3.5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50">
                    <span className="text-xs font-bold leading-none tabular-nums text-slate-900">
                      {agenda.day}
                    </span>
                    <span className="mt-0.5 text-[10px] leading-none text-slate-700">
                      {MONTHS[agenda.month].slice(0, 3).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{agenda.title}</p>
                    <p className="text-xs text-slate-500">{agenda.time}</p>
                  </div>
                </div>
                <label className="flex shrink-0 cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={agenda.reminder}
                    onChange={() => toggleReminder(agenda.id)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-500">Pengingat</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {open && (
        <Modal title="Tambah Jadwal & Pengingat" onClose={() => setOpen(false)}>
          <form onSubmit={submit} className="space-y-4 p-6">
            <div className="space-y-1.5">
              <label htmlFor="event-title" className="block text-sm font-semibold text-slate-900">
                Nama Agenda
              </label>
              <input
                id="event-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Rapat Koordinasi BEM & HMJ"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="event-date" className="block text-sm font-semibold text-slate-900">
                  Tanggal
                </label>
                <input
                  id="event-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="event-time" className="block text-sm font-semibold text-slate-900">
                  Waktu (WIB)
                </label>
                <input
                  id="event-time"
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="event-loc" className="block text-sm font-semibold text-slate-900">
                Lokasi / Kanal
              </label>
              <input
                id="event-loc"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ruang Rapat / Daring"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Simpan Jadwal
              </button>
            </div>
          </form>
        </Modal>
      )}

      <Toast message={toast} />
    </>
  );
}
