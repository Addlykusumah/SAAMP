"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Modal, Overlay, Toast } from "@/components/admin/ui";

type Status = "process" | "wrong" | "done" | "redirected";

type Ticket = {
  id: string;
  date: string;
  title: string;
  category: string;
  current: string;
  prodi: string;
  reporter: string;
  nim: string;
  anon: boolean;
  desc: string;
  attachments: string[];
  suggested: string;
  status: Status;
};

type Chat = { from: "reporter" | "admin"; label: string; text: string; time: string };

const TICKETS: Ticket[] = [
  {
    id: "ADU-2026-0842",
    date: "12 Des 2026",
    title: "Pengajuan Banding UKT & Beasiswa Semester Genap",
    category: "Keuangan & UKT",
    current: "HMJ Teknologi Informasi",
    prodi: "Teknologi Informasi / D-IV Teknik Informatika",
    reporter: "Radif Hidayatullah",
    nim: "2341720041",
    anon: false,
    desc: "Saya mengajukan peninjauan ulang golongan UKT untuk semester genap karena orang tua mengalami penurunan penghasilan sejak bulan lalu. Berkas pendukung sudah dilampirkan.",
    attachments: ["surat-penghasilan.pdf (540 KB)", "slip-ukt-lama.jpg (1.2 MB)"],
    suggested: "BEM Kampus",
    status: "wrong",
  },
  {
    id: "ADU-2026-0839",
    date: "11 Des 2026",
    title: "Lampu Parkiran Utama Gedung Sipil Padam",
    category: "Fasilitas Kampus",
    current: "HMJ Teknologi Informasi",
    prodi: "Umum Kampus / Area Parkir Utama",
    reporter: "Anonim",
    nim: "Identitas Terlindungi",
    anon: true,
    desc: "Tiga titik lampu penerangan di area parkiran utama dekat Gedung Sipil padam sejak empat hari terakhir. Mahasiswa yang pulang sore atau malam kesulitan dan rawan keamanan.",
    attachments: ["foto-parkiran-malam.jpg (2.1 MB)"],
    suggested: "BEM Kampus",
    status: "wrong",
  },
  {
    id: "ADU-2026-0835",
    date: "10 Des 2026",
    title: "Osiloskop Lab Jaringan Listrik Rusak",
    category: "Akademik Jurusan",
    current: "HMJ Teknologi Informasi",
    prodi: "Teknik Elektro / D-IV Teknik Elektronika",
    reporter: "Bagus Santoso",
    nim: "2431120018",
    anon: false,
    desc: "Dua unit osiloskop di meja praktikum 3 dan 4 tidak menampilkan gelombang dengan stabil dan tombol kalibrasinya macet.",
    attachments: ["foto-osiloskop.jpg (1.5 MB)", "berita-acara-lab.pdf (310 KB)"],
    suggested: "HMJ Teknik Elektro",
    status: "process",
  },
  {
    id: "ADU-2026-0831",
    date: "09 Des 2026",
    title: "Jadwal Pengganti Praktikum Basis Data Bentrok",
    category: "Akademik Jurusan",
    current: "HMJ Teknologi Informasi",
    prodi: "Teknologi Informasi / D-IV Teknik Informatika",
    reporter: "Almira Sawojajar",
    nim: "2341720119",
    anon: false,
    desc: "Jadwal pengganti praktikum Basis Data kelas TI-2C hari Kamis pukul 13.00 bentrok dengan mata kuliah Jaringan Komputer.",
    attachments: ["jadwal-krs-ti2c.pdf (280 KB)"],
    suggested: "HMJ Teknologi Informasi",
    status: "process",
  },
  {
    id: "ADU-2026-0828",
    date: "08 Des 2026",
    title: "AC Ruang Lab Jaringan Lantai 7 Tidak Dingin",
    category: "Fasilitas Kampus",
    current: "HMJ Teknologi Informasi",
    prodi: "Teknologi Informasi / Gedung Sipil Lt. 7",
    reporter: "Anonim",
    nim: "Identitas Terlindungi",
    anon: true,
    desc: "Dua unit AC di ruang Lab Jaringan lantai 7 tidak mengeluarkan udara dingin sehingga suhu ruangan mengganggu praktikum.",
    attachments: ["foto-ac-lab7.jpg (1.8 MB)"],
    suggested: "HMJ Teknologi Informasi",
    status: "process",
  },
  {
    id: "ADU-2026-0820",
    date: "07 Des 2026",
    title: "Keterlambatan Pencairan Beasiswa KIP-Kuliah",
    category: "Keuangan & UKT",
    current: "BEM Kampus",
    prodi: "Teknologi Informasi / D-IV Sistem Informasi Bisnis",
    reporter: "Dimas Saputra",
    nim: "2241720095",
    anon: false,
    desc: "Dana biaya hidup KIP-Kuliah untuk mahasiswa angkatan 2022 belum cair hingga pertengahan Desember. Mohon advokasi ke bagian Kemahasiswaan.",
    attachments: ["bukti-status-kipk.png (890 KB)"],
    suggested: "BEM Kampus",
    status: "redirected",
  },
];

const CHATS: Record<string, Chat[]> = {
  "ADU-2026-0842": [
    {
      from: "reporter",
      label: "Pelapor (Radif Hidayatullah)",
      time: "12 Des, 10:15",
      text: "Permisi kak, apakah berkas slip UKT lama yang saya lampirkan sudah terbaca dengan jelas?",
    },
    {
      from: "admin",
      label: "Pengelola (Admin)",
      time: "12 Des, 11:02",
      text: "Sudah kami terima dengan jelas. Karena ini ranah kebijakan UKT tingkat kampus, kami akan alihkan ke BEM Kampus.",
    },
  ],
  "ADU-2026-0839": [
    {
      from: "reporter",
      label: "Pelapor (Anonim)",
      time: "11 Des, 19:20",
      text: "Lampu di dekat gerbang keluar parkiran Gedung Sipil mati total, mohon segera dibantu tindak lanjut ke pihak kampus.",
    },
    {
      from: "admin",
      label: "Pengelola (Admin)",
      time: "11 Des, 20:05",
      text: "Terima kasih laporannya. Tiket ini sedang kami teruskan ke BEM Kampus untuk koordinasi dengan Bagian Sarpras.",
    },
    {
      from: "reporter",
      label: "Pelapor (Anonim)",
      time: "12 Des, 08:10",
      text: "Baik kak, terima kasih. Kabari lewat ruang balasan ini ya kalau sudah ada jadwal perbaikan.",
    },
  ],
  "ADU-2026-0835": [
    {
      from: "reporter",
      label: "Pelapor (Bagus Santoso)",
      time: "10 Des, 14:30",
      text: "Meja praktikum 3 dan 4 sangat mendesak diperbaiki sebelum UAS praktik minggu depan.",
    },
  ],
  "ADU-2026-0831": [
    {
      from: "reporter",
      label: "Pelapor (Almira Sawojajar)",
      time: "09 Des, 16:00",
      text: "Dosen pengampu menyarankan jadwal pengganti dipindah ke Jumat pagi pukul 08.00 WIB.",
    },
  ],
  "ADU-2026-0828": [
    {
      from: "reporter",
      label: "Pelapor (Anonim)",
      time: "08 Des, 13:15",
      text: "AC di sisi timur lab sama sekali tidak dingin, hanya keluar angin saja.",
    },
    {
      from: "admin",
      label: "Pengelola (Admin)",
      time: "08 Des, 15:40",
      text: "Siap, laporan sudah kami teruskan ke teknisi jurusan untuk pengecekan unit AC.",
    },
  ],
  "ADU-2026-0820": [
    {
      from: "reporter",
      label: "Pelapor (Dimas Saputra)",
      time: "07 Des, 11:20",
      text: "Apakah sudah ada informasi terbaru dari pihak Kemahasiswaan terkait pencairan KIP-K?",
    },
  ],
};

const STATUS_LABEL: Record<Status, string> = {
  process: "Diproses",
  wrong: "Salah Tujuan",
  done: "Selesai",
  redirected: "Dialihkan",
};

const UNIT_OPTIONS = [
  "HMJ Teknik Elektro",
  "HMJ Teknik Mesin",
  "HMJ Akuntansi",
  "HMJ Administrasi Niaga",
  "HMJ Teknologi Informasi",
];

const DEFAULT_REASON =
  "Aduan ini berkaitan dengan kebijakan tingkat kampus yang merupakan wewenang BEM Kampus.";

const statusClass = (status: Status) => {
  if (status === "wrong") return "border-rose-200 bg-rose-50 text-rose-700";
  if (status === "done") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "redirected") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  return "border-blue-200 bg-blue-50 text-blue-700";
};

const pill = "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold";

function ChatThread({ messages }: { messages: Chat[] }) {
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = threadRef.current?.parentElement;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages]);

  if (messages.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-slate-500">
        Belum ada pesan pada tiket ini. Kirim balasan pertama untuk pelapor.
      </p>
    );
  }
  return (
    <div ref={threadRef} className="space-y-3">
      {messages.map((msg, i) => (
        <div key={i} className={`flex flex-col ${msg.from === "admin" ? "items-end" : "items-start"}`}>
          <span
            className={`mb-1 text-xs ${
              msg.from === "admin" ? "font-semibold text-blue-700" : "text-slate-500"
            }`}
          >
            {msg.label} • {msg.time}
          </span>
          <div
            className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm ${
              msg.from === "admin"
                ? "rounded-tr-none bg-blue-600 text-white"
                : "rounded-tl-none border border-slate-200 bg-slate-100 text-slate-900"
            }`}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardAdminPage() {
  const [tickets, setTickets] = useState(TICKETS);
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [redirectId, setRedirectId] = useState<string | null>(null);
  const [target, setTarget] = useState<"BEM Kampus" | "HMJ">("BEM Kampus");
  const [targetHmj, setTargetHmj] = useState(UNIT_OPTIONS[0]);
  const [reason, setReason] = useState(DEFAULT_REASON);
  const [notifyReporter, setNotifyReporter] = useState(true);
  const [chats, setChats] = useState(CHATS);
  const [chatReply, setChatReply] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  const counts = useMemo(() => {
    const base = { all: tickets.length, wrong: 0, process: 0, redirected: 0, done: 0 };
    tickets.forEach((t) => (base[t.status] += 1));
    return base;
  }, [tickets]);

  const visible = tickets.filter((t) => {
    const matchStatus = filter === "all" || t.status === filter;
    const matchCategory = category === "all" || t.category === category;
    const q = search.toLowerCase().trim();
    const matchSearch = !q || t.id.toLowerCase().includes(q) || t.title.toLowerCase().includes(q);
    return matchStatus && matchCategory && matchSearch;
  });

  const detail = tickets.find((t) => t.id === detailId) ?? null;
  const chat = tickets.find((t) => t.id === chatId) ?? null;
  const redirecting = tickets.find((t) => t.id === redirectId) ?? null;

  const updateStatus = (id: string, status: Status) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    if (status === "wrong") notify(`Tiket #${id} dikonfirmasi Salah Tujuan. Klik Alihkan untuk meneruskan.`);
    if (status === "done") notify(`Tiket #${id} ditandai Selesai.`);
  };

  const openRedirect = (ticket: Ticket) => {
    setRedirectId(ticket.id);
    setTarget(ticket.suggested === "BEM Kampus" ? "BEM Kampus" : "HMJ");
    setTargetHmj(ticket.suggested === "BEM Kampus" ? UNIT_OPTIONS[0] : ticket.suggested);
    setReason(DEFAULT_REASON);
    setNotifyReporter(true);
  };

  const submitRedirect = (e: FormEvent) => {
    e.preventDefault();
    if (!redirecting) return;
    const dest = target === "BEM Kampus" ? "BEM Kampus" : targetHmj;
    setTickets((prev) =>
      prev.map((t) => (t.id === redirecting.id ? { ...t, status: "redirected", current: dest } : t)),
    );
    setRedirectId(null);
    notify(`Tiket #${redirecting.id} berhasil dialihkan ke ${dest}.`);
  };

  const appendReply = (ticketId: string, text: string) => {
    setChats((prev) => ({
      ...prev,
      [ticketId]: [
        ...(prev[ticketId] ?? []),
        { from: "admin", label: "Pengelola (Admin)", text, time: "Baru saja" },
      ],
    }));
    notify(`Balasan terkirim ke ruang chat pelapor #${ticketId}.`);
  };

  const filters: { key: "all" | Status; label: string; count: number }[] = [
    { key: "all", label: "Semua", count: counts.all },
    { key: "wrong", label: "Salah Tujuan", count: counts.wrong },
    { key: "process", label: "Diproses", count: counts.process },
    { key: "redirected", label: "Dialihkan", count: counts.redirected },
  ];

  const kpis = [
    { label: "Total Aduan Masuk", value: counts.all, note: "Sesuai daftar aduan aktif", icon: "inbox", tone: "bg-blue-50" },
    {
      label: "Salah Tujuan (Perlu Alih)",
      value: counts.wrong,
      note: "Terkonfirmasi salah tujuan, siap dialihkan",
      icon: "wrong_location",
      tone: "bg-rose-50",
    },
    {
      label: "Sedang Diproses",
      value: counts.process,
      note: "Menunggu tindak lanjut unit",
      icon: "pending_actions",
      tone: "bg-slate-100",
    },
    {
      label: "Berhasil Dialihkan",
      value: counts.redirected,
      note: "Disposisi BEM ↔ HMJ",
      icon: "swap_horiz",
      tone: "bg-emerald-50",
    },
  ];

  return (
    <>
      <title>Dashboard Admin BEM &amp; HMJ - Portal Pengaduan</title>

      <section aria-label="Ringkasan Statistik" className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="flex min-h-[7.5rem] flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <span className="pr-1 text-xs leading-snug text-slate-500 sm:text-sm">{kpi.label}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-900 sm:h-9 sm:w-9 ${kpi.tone}`}
              >
                <span className="material-symbols-outlined text-lg sm:text-xl">{kpi.icon}</span>
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">{kpi.value}</p>
              <p className="mt-1 text-xs text-balance text-slate-500">{kpi.note}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/60 p-5 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
            <span className="material-symbols-outlined text-xl">alt_route</span>
          </span>
          <div>
            <h2 className="font-bold text-slate-900">Konfirmasi &amp; Pengalihan Aduan Salah Tujuan</h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              Ubah status menjadi <strong>Salah Tujuan</strong>, lalu klik <strong>Alihkan</strong> untuk
              meneruskan tiket ke BEM atau HMJ yang berwenang.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setFilter("wrong")}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <span className="material-symbols-outlined text-base">filter_list</span>
          Tampilkan Salah Tujuan
        </button>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 xl:flex-row xl:items-center">
          <div
            className="flex min-w-0 items-center gap-1.5 overflow-x-auto xl:flex-1"
            role="tablist"
            aria-label="Filter Status Pengaduan"
          >
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-sm transition ${
                  filter === item.key
                    ? "bg-blue-600 font-semibold text-white"
                    : "bg-slate-100 font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
            <select
              aria-label="Filter Kategori"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-9 shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-sm"
            >
              <option value="all">Semua Kategori</option>
              <option value="Keuangan & UKT">Keuangan &amp; UKT</option>
              <option value="Fasilitas Kampus">Fasilitas Kampus</option>
              <option value="Akademik Jurusan">Akademik Jurusan</option>
            </select>
            <div className="relative w-40 shrink-0 sm:w-56 xl:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-base text-slate-400">
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari kode tiket atau judul..."
                className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["Kode & Tanggal", "Judul Aduan & Kategori", "Pelapor", "Tujuan Saat Ini", "Status", "Aksi"].map(
                  (head) => (
                    <th key={head} className="whitespace-nowrap px-3.5 py-3 text-xs font-semibold text-slate-500">
                      {head}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((ticket) => (
                <tr key={ticket.id} className="transition hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-3.5 py-4 align-top">
                    <p className="text-sm font-semibold tabular-nums text-slate-900">#{ticket.id}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{ticket.date}</p>
                  </td>
                  <td className="max-w-xs px-3.5 py-4 align-top">
                    <p className="text-sm font-semibold text-slate-900">{ticket.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {ticket.category}
                      {ticket.status === "wrong" && ` · Seharusnya ke ${ticket.suggested}`}
                    </p>
                  </td>
                  <td className="px-3.5 py-4 align-top">
                    <p className="text-sm text-slate-900">{ticket.reporter}</p>
                    <p className="text-xs tabular-nums text-slate-500">{ticket.nim}</p>
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-4 align-top">
                    <span className={`${pill} ${statusClass(ticket.status)}`}>
                      {ticket.current.replace("HMJ Teknologi Informasi", "HMJ Tek. Informasi")}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3.5 py-4 align-top">
                    {ticket.status === "redirected" ? (
                      <span className={`${pill} bg-emerald-50 text-emerald-700 border-emerald-200`}>
                        Dialihkan ke {ticket.current === "BEM Kampus" ? "BEM" : ticket.current}
                      </span>
                    ) : (
                      <select
                        aria-label={`Ubah status ${ticket.id}`}
                        value={ticket.status}
                        onChange={(e) => updateStatus(ticket.id, e.target.value as Status)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 ${statusClass(
                          ticket.status,
                        )}`}
                      >
                        <option value="process">Diproses</option>
                        <option value="wrong">Salah Tujuan</option>
                        <option value="done">Selesai</option>
                      </select>
                    )}
                  </td>
                  <td className="px-3.5 py-4 text-right align-top">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {ticket.status === "wrong" && (
                        <button
                          type="button"
                          onClick={() => openRedirect(ticket)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                        >
                          <span className="material-symbols-outlined text-base">swap_horiz</span>
                          Alihkan
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setChatId(ticket.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-900 transition hover:bg-blue-100"
                      >
                        <span className="material-symbols-outlined text-base">forum</span>
                        Chat
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailId(ticket.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-900 transition hover:bg-slate-200"
                      >
                        <span className="material-symbols-outlined text-base">visibility</span>
                        Detail
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-500">
                    Tidak ada aduan yang cocok dengan filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {detail && (
        <Overlay label="Detail Laporan Pengaduan" onClose={() => setDetailId(null)}>
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                <span className="material-symbols-outlined text-xl">assignment</span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">Detail Laporan Pengaduan</h3>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-900">
                    #{detail.id}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Dikirim pada {detail.date}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDetailId(null)}
              aria-label="Tutup detail laporan"
              className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                  <span className="material-symbols-outlined text-lg">account_balance</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500">BAGIAN 1</span>
                  <h4 className="text-base font-bold text-slate-900">Tujuan Pengaduan</h4>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <span className="mb-1 block text-xs text-slate-500">Tujuan</span>
                  <span className="block text-sm font-semibold text-slate-900">{detail.current}</span>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <span className="mb-1 block text-xs text-slate-500">Jurusan / Program Studi</span>
                  <span className="block text-sm font-semibold text-slate-900">{detail.prodi}</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                  <span className="material-symbols-outlined text-lg">category</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500">BAGIAN 2</span>
                  <h4 className="text-base font-bold text-slate-900">Kategori Pengaduan</h4>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <span className="mb-1 block text-xs text-slate-500">Kategori Terpilih</span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  {detail.category}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                  <span className="material-symbols-outlined text-lg">description</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500">BAGIAN 3</span>
                  <h4 className="text-base font-bold text-slate-900">Detail Pengaduan</h4>
                </div>
              </div>
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <span className="mb-1 block text-xs text-slate-500">Judul Pengaduan</span>
                    <span className="block text-sm font-semibold text-slate-900">{detail.title}</span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <span className="mb-1 block text-xs text-slate-500">Identitas Pelapor</span>
                    <div className="text-sm font-semibold text-slate-900">
                      {detail.anon ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold">
                          <span className="material-symbols-outlined text-sm">visibility_off</span>
                          Anonim - Identitas Terlindungi
                        </span>
                      ) : (
                        `${detail.reporter} (${detail.nim})`
                      )}
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <span className="mb-1.5 block text-xs text-slate-500">Uraian Permasalahan</span>
                  <p className="text-sm leading-relaxed text-slate-900">{detail.desc}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                    <span className="material-symbols-outlined text-lg">attach_file</span>
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500">BAGIAN 4</span>
                    <h4 className="text-base font-bold text-slate-900">Lampiran Bukti</h4>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-slate-900">
                  Total: {detail.attachments.length} Lampiran
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detail.attachments.map((file) => {
                  const match = file.match(/^(.*)\s+\(([^)]+)\)$/);
                  const fileName = match ? match[1] : file;
                  const fileSize = match ? match[2] : "";
                  return (
                    <div
                      key={file}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                          <span className="material-symbols-outlined text-xl">
                            {fileName.toLowerCase().endsWith(".pdf") ? "picture_as_pdf" : "image"}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">{fileName}</p>
                          <p className="text-xs text-slate-500">{fileSize}</p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-slate-900">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Terlampir
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
            <span className={`${pill} ${statusClass(detail.status)}`}>
              Status:{" "}
              {detail.status === "redirected"
                ? `Dialihkan ke ${detail.current === "BEM Kampus" ? "BEM" : detail.current}`
                : STATUS_LABEL[detail.status]}
            </span>
            <div className="flex items-center gap-2.5">
              {detail.status === "wrong" && (
                <button
                  type="button"
                  onClick={() => {
                    const current = detail;
                    setDetailId(null);
                    openRedirect(current);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <span className="material-symbols-outlined text-base">swap_horiz</span>
                  <span>Alihkan Tujuan</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setDetailId(null)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
              >
                Tutup
              </button>
            </div>
          </div>
        </Overlay>
      )}

      {redirecting && (
        <Modal title="Alihkan Tujuan Aduan" onClose={() => setRedirectId(null)}>
          <form onSubmit={submitRedirect} className="space-y-5 p-6">
            <div className="space-y-1 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold tabular-nums text-slate-900">#{redirecting.id}</span>
                <span className="text-slate-500">
                  Tujuan awal: <strong className="text-slate-900">{redirecting.current}</strong>
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-900">{redirecting.title}</p>
            </div>
            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-slate-900">Arahkan Aduan Ke:</span>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:border-blue-400">
                <input
                  type="radio"
                  name="target"
                  checked={target === "BEM Kampus"}
                  onChange={() => setTarget("BEM Kampus")}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">BEM Kampus</span>
                  <span className="block text-xs text-slate-500">Isu kampus, UKT, fasilitas umum</span>
                </span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:border-blue-400">
                <input
                  type="radio"
                  name="target"
                  checked={target === "HMJ"}
                  onChange={() => setTarget("HMJ")}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900">HMJ (Pilih Jurusan)</span>
                  {target === "HMJ" && (
                    <select
                      value={targetHmj}
                      onChange={(e) => setTargetHmj(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm"
                    >
                      {UNIT_OPTIONS.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  )}
                </span>
              </label>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="reason" className="block text-sm font-semibold text-slate-900">
                Catatan / Alasan Pengalihan
              </label>
              <div className="flex flex-wrap gap-1.5">
                {["Wewenang BEM Kampus", "Ranah Akademik Jurusan"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setReason(
                        `${chip}: Aduan diteruskan ke unit organisasi yang berwenang menangani laporan ini.`,
                      )
                    }
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 transition hover:bg-blue-50 hover:text-blue-900"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <textarea
                id="reason"
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Jelaskan alasan pengalihan agar pelapor dan admin tujuan mengetahui konteksnya..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={notifyReporter}
                onChange={(e) => setNotifyReporter(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              Kirim notifikasi otomatis ke pelapor &amp; admin tujuan baru
            </label>
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setRedirectId(null)}
                className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <span className="material-symbols-outlined text-base">send</span>
                Konfirmasi &amp; Alihkan
              </button>
            </div>
          </form>
        </Modal>
      )}

      {chat && (
        <Overlay label="Balasan & Chat Pelapor" onClose={() => setChatId(null)} size="max-w-xl">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-slate-900">
                <span className="material-symbols-outlined text-xl">forum</span>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900">Balasan &amp; Chat Pelapor</h3>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-900">
                    #{chat.id}
                  </span>
                </div>
                <p className="truncate text-xs text-slate-500">
                  Pelapor:{" "}
                  {chat.anon ? "Anonim · Identitas Terlindungi" : `${chat.reporter} (${chat.nim})`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatId(null)}
              aria-label="Tutup chat"
              className="shrink-0 rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/50 p-5">
            <p className="truncate text-sm font-semibold text-slate-900">{chat.title}</p>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-slate-900">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span>Balasan Anonim</span>
            </span>
          </div>

          <div className="max-h-80 space-y-3.5 overflow-y-auto bg-white p-6">
            <ChatThread messages={chats[chat.id] ?? []} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!chatReply.trim()) return;
              appendReply(chat.id, chatReply.trim());
              setChatReply("");
            }}
            className="flex items-center gap-2.5 border-t border-slate-200 bg-slate-50 p-4"
          >
            <input
              required
              value={chatReply}
              onChange={(e) => setChatReply(e.target.value)}
              placeholder="Tulis balasan untuk pelapor (tampil di Lacak Status)..."
              className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <span>Kirim Balasan</span>
              <span className="material-symbols-outlined text-base">send</span>
            </button>
          </form>
        </Overlay>
      )}

      <Toast message={toast} />
    </>
  );
}
