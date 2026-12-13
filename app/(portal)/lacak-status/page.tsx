"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

const PROGRESS: Record<string, string> = { "BEM-2025-0842": "75%", "ADU-2025-0842": "80%" };

export default function LacakStatusPage() {
  const [ticketInput, setTicketInput] = useState("BEM-2025-0842");
  const [ticket, setTicket] = useState("BEM-2025-0842");
  const [progress, setProgress] = useState("75%");
  const [flash, setFlash] = useState(false);
  const [reply, setReply] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length) chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight });
  }, [messages]);

  const handleTrack = (e: FormEvent) => {
    e.preventDefault();
    const code = ticketInput.trim().toUpperCase();
    if (!code) return;
    setTicket(code);
    setProgress(PROGRESS[code] ?? "75%");
    setFlash(true);
    setTimeout(() => setFlash(false), 800);
  };

  const handleReply = (e: FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setMessages((list) => [...list, reply.trim()]);
    setReply("");
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col isolate">
      <title>{"Lacak Pengaduan - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Lacak Pengaduan" />
      <section className="relative bg-[linear-gradient(135deg,#0057c2_0%,#006ef2_55%,#d9e2ff_100%)] pt-12 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute -top-12 -right-12 w-96 h-96 bg-surface-container-lowest rotate-45 rounded-xl" />
          <div className="absolute bottom-0 left-10 w-64 h-64 bg-primary-fixed rotate-12 rounded-xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-container-lowest/20 text-on-primary font-label-sm text-label-sm mb-4 backdrop-blur-sm">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            <span>Transparansi &amp; Akuntabilitas Mahasiswa</span>
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-primary mb-3">
            Lacak Status Pengaduan
          </h1>
          <p className="font-body-lg text-body-lg text-primary-fixed max-w-2xl mx-auto">
            Pantau perkembangan laporan dan aspirasi Anda secara real-time bersama BEM &amp; HMJ.
          </p>
        </div>
      </section>
      <div className="max-w-4xl mx-auto px-4 md:px-8 -mt-12 relative z-20 w-full">
        <form
          className="backdrop-blur-md bg-white/[0.82] rounded-xl p-3 md:p-4 shadow-[0_20px_40px_-15px_rgba(0,87,194,0.16)] border border-surface-container-lowest flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          id="track-form"
          onSubmit={handleTrack}
        >
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-primary">
              confirmation_number
            </span>{" "}
            <input
              className="w-full pl-11 pr-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              id="ticket-input"
              placeholder="Masukkan Kode Tiket (contoh: BEM-2025-0842)"
              required
              type="text"
              value={ticketInput}
              onChange={(e) => setTicketInput(e.target.value)}
            />
          </div>
          <button
            className="px-6 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
            type="submit"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
            <span>Lacak Pengaduan</span>
          </button>
        </form>
      </div>
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8 flex-1 w-full">
        <section
          id="ticket-summary-card"
          className={cx(
            "bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] transition-all duration-300",
            flash && "ring-2 ring-primary",
          )}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-surface-container">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-label-sm text-label-sm px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant">
                  Tiket Aktif
                </span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface" id="display-ticket-code">
                  {ticket}
                </h2>
              </div>
              <p
                className="font-body-md text-body-md text-on-surface-variant mt-1"
                id="display-ticket-subject"
              >
                Perihal: Perbaikan Proyektor &amp; Pendingin Ruangan Gedung Kuliah Bersama Lt. 3
              </p>
            </div>
            <div className="flex items-center gap-2 self-start md:self-center">
              <span
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-lg text-label-lg"
                id="display-status-badge"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  sync
                </span>
                <span id="display-status-text">Dalam Tindak Lanjut</span>
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">qr_code_2</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Kode Tiket</p>
                <p className="font-title-md text-title-md text-on-surface" id="meta-ticket-code">
                  {ticket}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">calendar_today</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Tanggal Pengaduan</p>
                <p className="font-title-md text-title-md text-on-surface">12 Mei 2025, 09:45 WIB</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">account_balance</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Tujuan BEM/HMJ</p>
                <p className="font-title-md text-title-md text-on-surface" id="meta-target-org">
                  BEM Universitas &amp; HMJ TI
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">category</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Kategori Permasalahan</p>
                <p className="font-title-md text-title-md text-on-surface">Fasilitas Kampus &amp; Akademik</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">flag</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Status Saat Ini</p>
                <p className="font-title-md text-title-md text-primary" id="meta-current-status">
                  Dalam Tindak Lanjut
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">update</span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">Pembaruan Terakhir</p>
                <p className="font-title-md text-title-md text-on-surface">15 Mei 2025, 14:20 WIB</p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-5 mt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="font-title-md text-title-md text-on-surface">Progres Penanganan</span>
              <span className="font-headline-sm text-headline-sm text-primary" id="progress-percent">
                {progress}
              </span>
            </div>
            <div className="w-full h-3.5 bg-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                id="progress-bar-fill"
                style={{ width: progress }}
              />
            </div>
            <p
              className="font-body-sm text-body-sm text-on-surface-variant mt-2.5 flex items-center gap-1.5"
              id="progress-note"
            >
              <span className="material-symbols-outlined text-[16px] text-primary">info</span>
              <span>
                Laporan telah diteruskan ke Bagian Sarana &amp; Prasarana Kampus untuk proses perbaikan
                teknis.
              </span>
            </p>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]">
          <h3 className="font-title-lg text-title-lg text-on-surface mb-6">Tahapan Status Pengaduan</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-3 p-4 rounded-xl bg-primary-fixed/40 border border-primary-fixed">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  mark_email_read
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-primary block">Tahap 1 • Selesai</span>
                <p className="font-title-md text-title-md text-on-surface">Pengaduan Diterima</p>
              </div>
            </div>
            <div className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-3 p-4 rounded-xl bg-secondary-fixed/50 border border-secondary-fixed">
              <div className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  fact_check
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-secondary block">Tahap 2 • Selesai</span>
                <p className="font-title-md text-title-md text-on-surface">Menunggu Verifikasi</p>
              </div>
            </div>
            <div className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-3 p-4 rounded-xl bg-tertiary-fixed/50 border border-tertiary-fixed">
              <div className="w-12 h-12 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  settings
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-tertiary block">Tahap 3 • Selesai</span>
                <p className="font-title-md text-title-md text-on-surface">Sedang Diproses</p>
              </div>
            </div>
            <div className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-3 p-4 rounded-xl bg-primary-fixed border-2 border-primary">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 shadow-sm ring-4 ring-primary-fixed">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  engineering
                </span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-primary block">Tahap 4 • Saat Ini</span>
                <p className="font-title-md text-title-md text-on-primary-fixed">Dalam Tindak Lanjut</p>
              </div>
            </div>
            <div className="relative flex md:flex-col items-center md:text-center gap-4 md:gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/50 opacity-75">
              <div className="w-12 h-12 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">task_alt</span>
              </div>
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  Tahap 5 • Menunggu
                </span>
                <p className="font-title-md text-title-md text-on-surface-variant">Selesai</p>
              </div>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-title-lg text-title-lg text-on-surface">
                Timeline Aktivitas &amp; Riwayat Pembaruan
              </h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full">
                4 Aktivitas
              </span>
            </div>
            <div className="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant">
              <div className="relative">
                <span className="absolute -left-6 top-1 w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[14px]">engineering</span>
                </span>
                <div className="bg-surface-container-low rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-title-md text-title-md text-on-surface">
                      Koordinasi dengan Bagian Sarpras Kampus
                    </span>
                    <span className="font-label-sm text-label-sm text-primary">15 Mei 2025, 14:20 WIB</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Tim Advokasi BEM telah menyerahkan surat tindak lanjut dan teknisi dijadwalkan memeriksa
                    ruang GKB 302 &amp; 304 pada 16 Mei 2025.
                  </p>
                </div>
              </div>
              <div className="relative">
                <span className="absolute -left-6 top-1 w-6 h-6 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[14px]">settings</span>
                </span>
                <div className="bg-surface-container-low rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-title-md text-title-md text-on-surface">
                      Pengaduan Sedang Diproses
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      13 Mei 2025, 16:05 WIB
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Laporan didisposisikan ke Departemen Advokasi &amp; Kesejahteraan Mahasiswa (Advokesma)
                    BEM Universitas.
                  </p>
                </div>
              </div>
              <div className="relative">
                <span className="absolute -left-6 top-1 w-6 h-6 rounded-full bg-secondary text-on-secondary flex items-center justify-center ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[14px]">fact_check</span>
                </span>
                <div className="bg-surface-container-low rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-title-md text-title-md text-on-surface">
                      Verifikasi Kelengkapan Bukti
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      12 Mei 2025, 13:15 WIB
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Admin HMJ Teknik Informatika telah memverifikasi foto lampiran dan lokasi ruangan yang
                    dilaporkan.
                  </p>
                </div>
              </div>
              <div className="relative">
                <span className="absolute -left-6 top-1 w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center ring-4 ring-surface-container-lowest">
                  <span className="material-symbols-outlined text-[14px]">mark_email_read</span>
                </span>
                <div className="bg-surface-container-low rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-title-md text-title-md text-on-surface">
                      Pengaduan Diterima Sistem
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      12 Mei 2025, 09:45 WIB
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Tiket{" "}
                    <span className="font-semibold text-on-surface" id="timeline-ticket-code">
                      {ticket}
                    </span>{" "}
                    berhasil dibuat secara anonim dan masuk ke antrean verifikasi.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">forum</span>
                <h3 className="font-title-lg text-title-lg text-on-surface">Balasan Anonim</h3>
              </div>
              <span className="inline-flex items-center gap-1 font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>Identitas Terlindungi</span>
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
              Gunakan ruang ini untuk berkomunikasi langsung dengan pengelola BEM/HMJ tanpa mengungkap
              identitas Anda.
            </p>
            <div
              className="flex-1 space-y-4 overflow-y-auto max-h-96 pr-1 mb-4"
              id="chat-messages"
              ref={chatRef}
            >
              <div className="flex flex-col items-start">
                <span className="font-label-sm text-label-sm text-primary mb-1">
                  Pengelola (Advokesma BEM) • 13 Mei, 16:10
                </span>
                <div className="bg-surface-container-low text-on-surface rounded-xl rounded-tl-none p-3.5 max-w-[85%] font-body-md text-body-md">
                  Halo, terima kasih atas laporannya. Apakah kendala AC terjadi di seluruh lantai 3 atau hanya
                  di ruang 302 dan 304?
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                  Pelapor (Anonim) • 13 Mei, 17:02
                </span>
                <div className="bg-primary text-on-primary rounded-xl rounded-tr-none p-3.5 max-w-[85%] font-body-md text-body-md">
                  Hanya di ruang 302 dan 304 kak, proyektor di 302 juga layarnya berkedip saat dipakai kuliah
                  siang.
                </div>
              </div>
              <div className="flex flex-col items-start">
                <span className="font-label-sm text-label-sm text-primary mb-1">
                  Pengelola (Advokesma BEM) • 15 Mei, 14:22
                </span>
                <div className="bg-surface-container-low text-on-surface rounded-xl rounded-tl-none p-3.5 max-w-[85%] font-body-md text-body-md">
                  Baik, catatan sudah kami teruskan ke teknisi Sarpras. Besok akan dilakukan pengecekan
                  langsung.
                </div>
              </div>
              {messages.map((message, index) => (
                <div key={index} className="flex flex-col items-end">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                    Pelapor (Anonim) • Baru saja
                  </span>
                  <div className="bg-primary text-on-primary rounded-xl rounded-tr-none p-3.5 max-w-[85%] font-body-md text-body-md">
                    {message}
                  </div>
                </div>
              ))}
            </div>
            <form
              className="mt-auto pt-3 border-t border-surface-container flex gap-2"
              id="reply-form"
              onSubmit={handleReply}
            >
              <input
                className="flex-1 px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                id="reply-input"
                placeholder="Tulis balasan anonim..."
                required
                type="text"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />
              <button
                className="px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container active:scale-95 transition-all flex items-center gap-1.5"
                type="submit"
              >
                <span>Kirim</span>
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </section>
        </div>
      </main>
      <PortalFooter active="Lacak Pengaduan" />
    </div>
  );
}
