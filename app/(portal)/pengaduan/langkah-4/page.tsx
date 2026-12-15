"use client";

import { useRef, useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import { cx } from "@/lib/cx";
import { useRouter } from "next/navigation";
import { resolveRoute } from "@/lib/demo-auth";
import {
  clearComplaintDraft,
  formatFileSize,
  useComplaintDraft,
} from "@/lib/complaint-draft";

export default function TinjauKirimPage() {
  const router = useRouter();
  const { draft } = useComplaintDraft();
  const [agreed, setAgreed] = useState(false);
  const [warn, setWarn] = useState(false);
  const checkboxRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    if (agreed) {
      clearComplaintDraft();
      return router.push(resolveRoute("/pengaduan/sukses"));
    }
    checkboxRef.current?.focus();
    setWarn(true);
    setTimeout(() => setWarn(false), 1200);
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased min-h-screen flex flex-col isolate">
      <title>
        {"Formulir Pengaduan Mahasiswa - Langkah 4: Tinjau & Kirim | Portal Pengaduan BEM & HMJ POLINEMA"}
      </title>
      <PortalHeader active="Buat Pengaduan" />
      <main className="flex-grow relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-primary-fixed/40 blur-3xl -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm mb-4">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Aspirasi &amp; Pengaduan Resmi Mahasiswa</span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-3">
              Formulir Pengaduan Mahasiswa
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Sampaikan keluhan, aspirasi, atau laporan Anda secara terstruktur kepada BEM atau HMJ. Setiap
              laporan akan ditindaklanjuti secara transparan.
            </p>
          </div>
          <nav aria-label="Tahapan Formulir Pengaduan" className="mb-10">
            <ol className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-2 items-start">
              <li className="flex sm:flex-col items-center gap-3 sm:gap-2 relative">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 ring-4 ring-surface">
                  <span className="material-symbols-outlined text-[20px]">check</span>
                </div>
                <div className="sm:text-center">
                  <span className="block font-label-sm text-label-sm text-primary">Langkah 1</span>
                  <span className="block font-label-lg text-label-lg text-on-surface">Tujuan Pengaduan</span>
                </div>
                <div className="hidden sm:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-0.5 bg-primary" />
              </li>
              <li className="flex sm:flex-col items-center gap-3 sm:gap-2 relative">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 ring-4 ring-surface">
                  <span className="material-symbols-outlined text-[20px]">check</span>
                </div>
                <div className="sm:text-center">
                  <span className="block font-label-sm text-label-sm text-primary">Langkah 2</span>
                  <span className="block font-label-lg text-label-lg text-on-surface">
                    Kategori Pengaduan
                  </span>
                </div>
                <div className="hidden sm:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-0.5 bg-primary" />
              </li>
              <li className="flex sm:flex-col items-center gap-3 sm:gap-2 relative">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 ring-4 ring-surface">
                  <span className="material-symbols-outlined text-[20px]">check</span>
                </div>
                <div className="sm:text-center">
                  <span className="block font-label-sm text-label-sm text-primary">Langkah 3</span>
                  <span className="block font-label-lg text-label-lg text-on-surface">
                    Uraian dan Lampiran
                  </span>
                </div>
                <div className="hidden sm:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-0.5 bg-primary" />
              </li>
              <li aria-current="step" className="flex sm:flex-col items-center gap-3 sm:gap-2 relative">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-title-md text-title-md ring-4 ring-primary-fixed">
                  4
                </div>
                <div className="sm:text-center">
                  <span className="block font-label-sm text-label-sm text-primary">Langkah 4</span>
                  <span className="block font-label-lg text-label-lg text-primary">Tinjau dan Kirim</span>
                </div>
              </li>
            </ol>
          </nav>
          <section className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-[0_10px_30px_-10px_rgba(0,87,194,0.12)] border border-outline-variant/40">
            <div className="border-b border-outline-variant/40 pb-6 mb-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface mb-1.5">
                4. Tinjau Pengaduan Kamu
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Periksa kembali seluruh informasi sebelum mengirimkan pengaduan.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">account_balance</span>
                    </div>
                    <div>
                      <span className="block font-label-sm text-label-sm text-primary">BAGIAN 1</span>
                      <h3 className="font-title-md text-title-md text-on-surface">Tujuan Pengaduan</h3>
                    </div>
                  </div>
                  <GoLink
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="/pengaduan/langkah-1"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </GoLink>
                </div>
                <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                    Tujuan
                  </span>
                  <span className="block font-title-md text-title-md text-on-surface">
                    {draft.tujuan === "HMJ"
                      ? "HMJ — Himpunan Mahasiswa Jurusan"
                      : "BEM — Badan Eksekutif Mahasiswa"}
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">category</span>
                    </div>
                    <div>
                      <span className="block font-label-sm text-label-sm text-primary">BAGIAN 2</span>
                      <h3 className="font-title-md text-title-md text-on-surface">Kategori Pengaduan</h3>
                    </div>
                  </div>
                  <GoLink
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="/pengaduan/langkah-2"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </GoLink>
                </div>
                <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                    Kategori Terpilih
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-title-md text-title-md text-on-surface">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {draft.kategori}
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">description</span>
                    </div>
                    <div>
                      <span className="block font-label-sm text-label-sm text-primary">BAGIAN 3</span>
                      <h3 className="font-title-md text-title-md text-on-surface">Detail Pengaduan</h3>
                    </div>
                  </div>
                  <GoLink
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="/pengaduan/langkah-3"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </GoLink>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                        Judul Pengaduan
                      </span>
                      <span
                        className={cx(
                          "block font-title-md text-title-md",
                          draft.judul ? "text-on-surface" : "italic text-on-surface-variant",
                        )}
                      >
                        {draft.judul || "Belum diisi"}
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                        Lokasi / Unit Terkait
                      </span>
                      <span
                        className={cx(
                          "block font-title-md text-title-md",
                          draft.lokasi ? "text-on-surface" : "italic text-on-surface-variant",
                        )}
                      >
                        {draft.lokasi || "Belum diisi"}
                      </span>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                      Identitas Pelapor
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        {draft.anonim ? "visibility_off" : "verified_user"}
                      </span>
                      {draft.anonim
                        ? "Anonim — Identitas Terlindungi"
                        : "Terverifikasi — mahasiswa@polinema.ac.id"}
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/30">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                      Uraian Permasalahan
                    </span>
                    <p
                      className={cx(
                        "font-body-md text-body-md leading-relaxed whitespace-pre-line",
                        draft.uraian ? "text-on-surface" : "italic text-on-surface-variant",
                      )}
                    >
                      {draft.uraian || "Belum diisi"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">attach_file</span>
                    </div>
                    <div>
                      <span className="block font-label-sm text-label-sm text-primary">BAGIAN 4</span>
                      <h3 className="font-title-md text-title-md text-on-surface">Lampiran Bukti</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                      Total: {draft.files.length} Lampiran
                    </span>
                    <GoLink
                      className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                      href="/pengaduan/langkah-3"
                    >
                      <span className="material-symbols-outlined text-[15px]">edit</span>
                      Ubah
                    </GoLink>
                  </div>
                </div>
                {draft.files.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {draft.files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[20px]">
                              {file.type.startsWith("image/") ? "image" : "picture_as_pdf"}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <p className="font-label-lg text-label-lg text-on-surface truncate">
                              {file.name}
                            </p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-3 bg-surface-container-lowest rounded-lg p-3.5 border border-dashed border-outline-variant/50 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">upload_file</span>
                    <span className="font-body-sm text-body-sm">
                      Belum ada lampiran bukti. Klik Ubah untuk menambahkan.
                    </span>
                  </div>
                )}
              </div>
              <div className="pt-2 space-y-3">
                <span className="block font-label-sm text-label-sm text-primary">BAGIAN 5 — PERSETUJUAN</span>
                <label
                  htmlFor="confirm-declaration"
                  className={cx(
                    "flex items-start gap-3 p-4 rounded-xl bg-primary-fixed/30 border border-primary/20 cursor-pointer hover:bg-primary-fixed/40 transition-colors",
                    warn && "ring-2 ring-error",
                  )}
                >
                  <input
                    className="mt-0.5 h-5 w-5 rounded border-outline text-primary focus:ring-primary"
                    id="confirm-declaration"
                    type="checkbox"
                    ref={checkboxRef}
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  <span className="font-body-md text-body-md text-on-surface">
                    Saya menyatakan bahwa informasi yang saya sampaikan adalah benar dan dapat
                    dipertanggungjawabkan.
                  </span>
                </label>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">
                    lock
                  </span>
                  <span>
                    Data pelapor dilindungi sesuai kebijakan privasi portal. Identitas hanya digunakan untuk
                    keperluan verifikasi internal dan tidak akan dipublikasikan apabila Anda memilih mode
                    anonim.
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-outline-variant/40 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
              <GoLink
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-secondary-container text-on-secondary-fixed-variant font-label-lg text-label-lg hover:bg-secondary-fixed-dim active:scale-95 transition-all duration-200"
                href="/pengaduan/langkah-3"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                Kembali
              </GoLink>
              <button
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container active:scale-95 transition-all duration-200 shadow-[0_4px_16px_-4px_rgba(0,87,194,0.08)] disabled:opacity-50 disabled:cursor-not-allowed"
                id="submit-btn"
                type="button"
                onClick={submit}
              >
                <span>Kirim Pengaduan</span>
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
