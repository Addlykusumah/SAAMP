"use client";

import { useRef, useState } from "react";
import { GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import PortalFooter from "@/components/portal/Footer";
import { cx } from "@/lib/cx";
import { useRouter } from "next/navigation";
import { resolveRoute } from "@/lib/demo-auth";

export default function TinjauKirimPage() {
  const router = useRouter();
  const [agreed, setAgreed] = useState(false);
  const [warn, setWarn] = useState(false);
  const checkboxRef = useRef<HTMLInputElement>(null);

  const submit = () => {
    if (agreed) return router.push(resolveRoute("/pengaduan/sukses"));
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
                  <a
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="#"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                      Tujuan
                    </span>
                    <span className="block font-title-md text-title-md text-on-surface">
                      HMJ — Himpunan Mahasiswa Jurusan
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                      Jurusan / Program Studi
                    </span>
                    <span className="block font-title-md text-title-md text-on-surface">
                      Teknologi Informasi / D-IV Teknik Informatika
                    </span>
                  </div>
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
                  <a
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="#"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </a>
                </div>
                <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                  <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                    Kategori Terpilih
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-title-md text-title-md text-on-surface">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Fasilitas Kampus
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
                  <a
                    className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline"
                    href="#"
                  >
                    <span className="material-symbols-outlined text-[15px]">edit</span>
                    Ubah
                  </a>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                        Judul Pengaduan
                      </span>
                      <span className="block font-title-md text-title-md text-on-surface">
                        AC &amp; Proyektor Ruang GKB 302 Bermasalah
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                        Identitas Pelapor
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[14px]">visibility_off</span>
                        Anonim — Identitas Terlindungi
                      </span>
                    </div>
                  </div>
                  <div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/30">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                      Uraian Permasalahan
                    </span>
                    <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                      Sejak minggu lalu, dua unit AC di ruang kuliah GKB 302 tidak mengeluarkan udara dingin
                      sehingga suhu ruangan menjadi sangat panas dan mengganggu konsentrasi perkuliahan.
                      Selain itu, proyektor utama sering mengalami mati mendadak dan menampilkan warna buram
                      setelah 15 menit digunakan. Mohon segera dilakukan pengecekan dan perbaikan oleh pihak
                      terkait agar kegiatan belajar mengajar dapat berjalan kondusif kembali.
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
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                    Total: 2 Lampiran
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[20px]">image</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-label-lg text-label-lg text-on-surface truncate">
                          foto-ac-gkb302.jpg
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">1.8 MB</p>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline shrink-0"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[16px]">visibility</span>
                      Lihat
                    </a>
                  </div>
                  <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/30">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-primary-fixed/60 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-label-lg text-label-lg text-on-surface truncate">
                          surat-keterangan.pdf
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">420 KB</p>
                      </div>
                    </div>
                    <a
                      className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary hover:underline shrink-0"
                      href="#"
                    >
                      <span className="material-symbols-outlined text-[16px]">visibility</span>
                      Lihat
                    </a>
                  </div>
                </div>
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
      <PortalFooter active="Buat Pengaduan" className="" />
    </div>
  );
}
