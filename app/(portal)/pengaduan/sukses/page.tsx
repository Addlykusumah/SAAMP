"use client";

import { useRef, useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";

export default function SuksesPage() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState({ message: "", icon: "check_circle", visible: false });
  const codeRef = useRef<HTMLElement & HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = (message: string, icon: string) => {
    clearTimeout(timer.current);
    setToast({ message, icon, visible: true });
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3000);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeRef.current?.innerText.trim() ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard bisa ditolak browser.
    }
    showToast("Kode tiket berhasil disalin!", "content_copy");
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md min-h-screen flex flex-col antialiased selection:bg-primary-fixed selection:text-on-primary-fixed isolate">
      <title>{"Pengaduan Berhasil Dikirim - Portal Pengaduan BEM & HMJ"}</title>
      <PortalHeader active="Buat Pengaduan" />
      <main className="flex-1 relative overflow-hidden py-12 md:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-tertiary-fixed/50 blur-3xl" />
        </div>
        <section className="relative z-10 w-full max-w-2xl bg-surface-container-lowest rounded-xl p-6 sm:p-10 shadow-[0_10px_30px_-10px_rgba(22,119,255,0.12)] border border-outline-variant/40">
          <div className="text-center max-w-lg mx-auto mb-8">
            <h1 className="font-headline-md text-headline-md text-on-surface mb-3">
              Pengaduan Berhasil Dikirim!
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Terima kasih telah menyampaikan aspirasi Anda. Laporan Anda telah masuk ke sistem kami dan akan
              segera ditindaklanjuti oleh tim terkait.
            </p>
          </div>
          <div className="bg-primary-fixed/40 border border-primary/20 rounded-xl p-5 sm:p-6 mb-6 text-center">
            <span className="block font-label-sm text-label-sm text-primary mb-2">
              Kode Tiket Pengaduan Anda
            </span>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <span
                className="font-headline-md text-headline-md text-on-primary-fixed tracking-wider select-all"
                id="ticket-code"
                ref={codeRef}
              >
                ADU-2025-0842
              </span>
              <button
                className="inline-flex items-center gap-1.5 bg-surface-container-lowest text-primary border border-primary/25 font-label-lg text-label-lg px-4 py-2 rounded-lg hover:bg-primary-fixed/60 active:scale-95 transition-all duration-200 shadow-sm"
                id="copy-ticket-btn"
                type="button"
                onClick={copyCode}
              >
                <span className="material-symbols-outlined text-[18px]">content_copy</span>
                <span id="copy-btn-text">{copied ? "Tersalin!" : "Salin Kode Tiket"}</span>
              </button>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-3">
              Simpan kode tiket ini untuk memantau perkembangan status pengaduan Anda secara berkala.
            </p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-5 sm:p-6 mb-8 border border-outline-variant/30">
            <h2 className="font-title-md text-title-md text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">receipt_long</span>
              <span>Ringkasan Pengaduan</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-3.5 rounded-lg border border-outline-variant/30">
                <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Tujuan</span>
                <span className="font-title-md text-title-md text-on-surface">
                  BEM Universitas (Advokasi)
                </span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg border border-outline-variant/30">
                <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                  Kategori
                </span>
                <span className="font-title-md text-title-md text-on-surface">Fasilitas Kampus</span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg border border-outline-variant/30">
                <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                  Tanggal Kirim
                </span>
                <span className="font-title-md text-title-md text-on-surface">14 Mei 2025, 10:30 WIB</span>
              </div>
              <div className="bg-surface-container-lowest p-3.5 rounded-lg border border-outline-variant/30">
                <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                  Status Awal
                </span>
                <span className="inline-flex items-center gap-1.5 bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Menunggu Verifikasi
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              className="inline-flex items-center justify-center gap-2 bg-primary-fixed text-on-primary-fixed-variant font-label-lg text-label-lg px-6 py-3 rounded-lg hover:bg-primary-fixed-dim/50 active:scale-95 transition-all duration-200"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                showToast("Bukti pengaduan (PDF) sedang diunduh...", "download");
              }}
            >
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>Unduh Bukti Pengaduan</span>
            </a>
            <GoLink
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-lg hover:bg-primary-container active:scale-95 transition-all duration-200 shadow-[0_6px_20px_-4px_rgba(0,87,194,0.35)]"
              href="/lacak-status"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
              <span>Lacak Status Pengaduan</span>
            </GoLink>
          </div>
        </section>
      </main>
      <PortalFooter active="Buat Pengaduan" className="" />
      <div
        id="toast-notification"
        className={cx(
          "fixed bottom-6 right-6 z-50 pointer-events-none transition-all duration-300 flex items-center gap-2.5 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-lg border border-outline-variant/20",
          toast.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
        )}
      >
        <span className="material-symbols-outlined text-inverse-primary text-[20px]" id="toast-icon">
          {toast.icon}
        </span>
        <span className="font-label-lg text-label-lg" id="toast-message">
          {toast.message}
        </span>
      </div>
    </div>
  );
}
