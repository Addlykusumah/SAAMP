"use client";

import { useEffect, useState } from "react";
import PortalHeader from "@/components/portal/Header";
import { cx } from "@/lib/cx";

const CARD = "bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]";
const CELL = "min-h-[76px] md:min-h-[92px] rounded-lg p-2";
const NAV_BUTTON =
  "rounded-lg bg-surface-container-low hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors";

const DAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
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

// Tambah atau ubah agenda di sini. `date` berformat YYYY-MM-DD.
// `tag` tampil di kalender; `shortTitle` dan `shortPlace` tampil di "Agenda Terdekat".
const EVENTS = [
  {
    date: "2026-12-05",
    time: "10:00 - 12:00",
    tag: "Audiensi BEM",
    title: "Audiensi Terbuka: Fasilitas Lab & Wi-Fi Kampus",
    place: "Ruang Sidang Utama, Gedung Rektorat Lt. 2",
    shortTitle: "Audiensi Terbuka: Fasilitas Lab",
    shortPlace: "Gedung Rektorat",
    desc: "Pembahasan tindak lanjut 42 tiket pengaduan mahasiswa terkait kestabilan jaringan Wi-Fi fakultas dan pembaruan perangkat praktikum laboratorium.",
  },
  {
    date: "2026-12-08",
    time: "15:30 - 17:30",
    tag: "Rapat HMJ",
    title: "Rapat Koordinasi HMJ: Sinkronisasi Aspirasi",
    place: "Aula Mahasiswa, Gedung PKM Lt. 1",
    shortTitle: "Rapat Koordinasi HMJ Teknik",
    shortPlace: "Aula Mahasiswa",
    desc: "Pertemuan rutin seluruh ketua Himpunan Mahasiswa Jurusan untuk memetakan keluhan akademik dan jadwal ujian susulan.",
  },
  {
    date: "2026-12-12",
    time: "09:00 - 11:30",
    tag: "Evaluasi Fasilitas",
    title: "Inspeksi & Evaluasi Fasilitas Umum Kampus",
    place: "Area Parkir Terpadu & Kantin Pusat",
    shortTitle: "Inspeksi & Evaluasi Fasilitas",
    shortPlace: "Area Parkir & Kantin",
    desc: "Peninjauan langsung kondisi penerangan area parkir, kebersihan sanitasi, serta aksesibilitas jalur disabilitas bersama tim sarpras.",
  },
  {
    date: "2026-12-15",
    time: "23:59",
    tag: "Tenggat Laporan",
    title: "Tenggat Laporan Tindak Lanjut Pengaduan",
    place: "Portal Pengaduan BEM & HMJ (Online)",
    shortTitle: "Tenggat Laporan Tindak Lanjut",
    shortPlace: "Portal Pengaduan",
    desc: "Batas akhir unggah berita acara penyelesaian tiket pengaduan periode November–Desember oleh masing-masing biro advokasi.",
  },
  {
    date: "2026-12-20",
    time: "13:00 - 15:00",
    tag: "Audiensi BEM",
    title: "Audiensi Lanjutan: Transparansi UKT & Beasiswa",
    place: "Ruang Rapat Senat, Gedung Rektorat",
    shortTitle: "Audiensi Lanjutan: UKT & Beasiswa",
    shortPlace: "Gedung Rektorat",
    desc: "Penyampaian hasil survei mahasiswa mengenai mekanisme keringanan UKT dan pencairan dana beasiswa prestasi.",
  },
  {
    date: "2026-12-27",
    time: "16:00 - 18:00",
    tag: "Rapat HMJ",
    title: "Rapat Evaluasi Bulanan HMJ & Advokasi",
    place: "Sekretariat Bersama BEM & HMJ",
    shortTitle: "Rapat Evaluasi Bulanan HMJ",
    shortPlace: "Sekretariat Bersama",
    desc: "Evaluasi kinerja penanganan tiket pengaduan bulan Desember serta persiapan agenda advokasi untuk bulan Januari 2027.",
  },
];

const HOME_MONTH = { year: 2026, month: 11 }; // Desember 2026
const pad = (n: number) => String(n).padStart(2, "0");

function longDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function KalenderPage() {
  const [view, setView] = useState(HOME_MONTH);
  const [selectedDate, setSelectedDate] = useState(EVENTS[0].date);
  const [reminded, setReminded] = useState([EVENTS[0].date, EVENTS[3].date]);
  const [toast, setToast] = useState<{ text: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const selected = EVENTS.find((e) => e.date === selectedDate)!;
  const isReminded = reminded.includes(selectedDate);

  // Isi grid: sisa bulan lalu, tanggal bulan ini, lalu awal bulan depan.
  const { year, month } = view;
  const offset = new Date(year, month, 1).getDay();
  const length = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + length) / 7) * 7 }, (_, i) => {
    const date = new Date(year, month, i - offset + 1);
    return { day: date.getDate(), inMonth: date.getMonth() === month };
  });
  const monthKey = `${year}-${pad(month + 1)}`;
  const monthLabel = `${MONTHS[month]} ${year}`;
  const eventCount = EVENTS.filter((e) => e.date.startsWith(monthKey)).length;

  const move = (step: number) => {
    const next = new Date(year, month + step, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  };

  const toggleReminder = () => {
    setReminded(isReminded ? reminded.filter((d) => d !== selectedDate) : [...reminded, selectedDate]);
    setToast({ text: isReminded ? "Pengingat agenda dibatalkan." : "Pengingat berhasil diaktifkan!" });
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col">
      <title>{"Kalender & Pengingat Agenda - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Kalender" />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
        <section className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm mb-3">
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span>Agenda &amp; Transparansi Kampus</span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-md md:text-headline-md mb-2">
              Kalender &amp; Pengingat Agenda
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Pantau jadwal audiensi bersama rektorat, rapat koordinasi BEM &amp; HMJ, serta tenggat tindak
              lanjut pengaduan mahasiswa secara transparan.
            </p>
          </div>
          <div className={cx(CARD, "self-start md:self-auto px-4 py-2.5 flex items-center gap-3")}>
            <span className="material-symbols-outlined text-primary text-[22px]">notifications_active</span>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Pengingat Aktif</p>
              <p className="font-title-md text-title-md">{reminded.length} Agenda</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={cx(CARD, "lg:col-span-8 p-5 md:p-6")}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <h2 className="font-headline-sm text-headline-sm">{monthLabel}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  {eventCount} Agenda Terjadwal
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Bulan Sebelumnya"
                  onClick={() => move(-1)}
                  className={cx(NAV_BUTTON, "p-2 flex text-on-surface-variant")}
                >
                  <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView(HOME_MONTH)}
                  className={cx(NAV_BUTTON, "px-3.5 py-1.5 font-label-lg text-label-lg")}
                >
                  Hari Ini
                </button>
                <button
                  type="button"
                  aria-label="Bulan Berikutnya"
                  onClick={() => move(1)}
                  className={cx(NAV_BUTTON, "p-2 flex text-on-surface-variant")}
                >
                  <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-2 text-center">
              {DAYS.map((day) => (
                <div key={day} className="font-label-sm text-label-sm text-on-surface-variant py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {cells.map(({ day, inMonth }, i) => {
                if (!inMonth)
                  return (
                    <div
                      key={i}
                      className={cx(
                        CELL,
                        "bg-surface-container-low/50 text-on-surface-variant font-body-sm text-body-sm",
                      )}
                    >
                      {day}
                    </div>
                  );
                const event = EVENTS.find((e) => e.date === `${monthKey}-${pad(day)}`);
                const active = event?.date === selectedDate;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => event && setSelectedDate(event.date)}
                    className={cx(
                      CELL,
                      "text-left flex flex-col justify-between transition-all",
                      active
                        ? "bg-primary-fixed/50 ring-2 ring-primary"
                        : "bg-surface-container-low/40 hover:bg-primary-fixed/40",
                    )}
                  >
                    <span className="flex items-center justify-between w-full">
                      <span className={cx("font-label-lg text-label-lg", active && "text-primary")}>
                        {day}
                      </span>
                      {event && <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />}
                    </span>
                    {event && (
                      <span className="hidden md:inline-block truncate w-full px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        {event.tag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className={cx(CARD, "p-6")}>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  {selected.tag}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">Detail Terpilih</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-4">{selected.title}</h3>
              <div className="space-y-3 mb-5">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">schedule</span>
                  <p className="font-label-lg text-label-lg">
                    {longDate(selected.date)} • {selected.time} WIB
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                    location_on
                  </span>
                  <p>{selected.place}</p>
                </div>
              </div>
              <p className="text-on-surface-variant mb-6 leading-relaxed">{selected.desc}</p>
              <button
                type="button"
                onClick={toggleReminder}
                className={cx(
                  "w-full py-3 px-4 rounded-lg font-label-lg text-label-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-2",
                  isReminded
                    ? "bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim"
                    : "bg-primary-container text-on-primary-container shadow-[0_6px_20px_-6px_rgba(0,110,242,0.35)] hover:bg-primary",
                )}
              >
                <span className="material-symbols-outlined text-[20px]">notifications_active</span>
                <span>{isReminded ? "Pengingat Aktif (Batalkan)" : "Atur Pengingat"}</span>
              </button>
            </div>

            <div className={cx(CARD, "p-6")}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-title-lg text-title-lg">Agenda Terdekat</h3>
                <span className="font-label-sm text-label-sm text-primary">Desember 2026</span>
              </div>
              <div className="space-y-3">
                {EVENTS.slice(0, 4).map((e) => (
                  <button
                    key={e.date}
                    type="button"
                    onClick={() => {
                      setSelectedDate(e.date);
                      setView(HOME_MONTH);
                    }}
                    className={cx(
                      "w-full text-left p-3.5 rounded-xl transition-colors flex items-start gap-3",
                      e.date === selectedDate
                        ? "bg-primary-fixed/30 hover:bg-primary-fixed/60"
                        : "bg-surface-container-low hover:bg-primary-fixed/40",
                    )}
                  >
                    <span className="w-11 h-11 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex flex-col items-center justify-center shrink-0">
                      <span className="font-label-lg text-label-lg leading-none">{e.date.slice(-2)}</span>
                      <span className="font-body-sm text-body-sm leading-none mt-0.5">Des</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-title-md text-title-md truncate">{e.shortTitle}</span>
                      <span className="block font-body-sm text-body-sm text-on-surface-variant">
                        {e.time.slice(0, 5)} WIB • {e.shortPlace}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-lg flex items-center gap-3"
        >
          <span className="material-symbols-outlined text-inverse-primary text-[20px]">check_circle</span>
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
