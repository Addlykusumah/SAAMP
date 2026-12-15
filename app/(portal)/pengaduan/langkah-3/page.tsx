"use client";

import { useRef, useState } from "react";
import { GoButton, GoLink } from "@/components/nav";
import PortalHeader from "@/components/portal/Header";
import { cx } from "@/lib/cx";
import {
  formatFileSize,
  useComplaintDraft,
  type ComplaintFile,
} from "@/lib/complaint-draft";

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];

function createFileId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function UraianLampiranPage() {
  const { draft, update } = useComplaintDraft();
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList) => {
    setError("");
    const accepted: ComplaintFile[] = [];
    const nextPreviews: Record<string, string> = {};
    for (const file of Array.from(list)) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`Format file "${file.name}" tidak didukung. Gunakan JPG, JPEG, PNG, atau PDF.`);
      } else if (file.size > MAX_SIZE) {
        setError(`Ukuran file "${file.name}" melebihi batas maksimal 5 MB.`);
      } else {
        const id = createFileId();
        accepted.push({ id, name: file.name, size: file.size, type: file.type });
        if (file.type.startsWith("image/")) {
          nextPreviews[id] = URL.createObjectURL(file);
        }
      }
    }
    if (accepted.length > 0) {
      update({ files: [...draft.files, ...accepted] });
      setPreviews((current) => ({ ...current, ...nextPreviews }));
    }
  };

  const removeFile = (id: string) => {
    const url = previews[id];
    if (url) URL.revokeObjectURL(url);
    setPreviews((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    update({ files: draft.files.filter((file) => file.id !== id) });
  };

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col isolate">
      <title>{"Formulir Pengaduan Mahasiswa - Langkah 3 | Portal Pengaduan BEM & HMJ POLINEMA"}</title>
      <PortalHeader active="Buat Pengaduan" />
      <main className="flex-1 relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-primary-fixed/40 to-transparent rounded-full blur-3xl -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 md:py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm px-4 py-1.5 rounded-full mb-4">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Aspirasi &amp; Pengaduan Resmi Mahasiswa</span>
            </div>
            <h1 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-on-surface mb-3">
              Formulir Pengaduan Mahasiswa
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Sampaikan keluhan, aspirasi, atau laporan Anda secara terstruktur kepada BEM atau HMJ. Setiap
              laporan akan ditindaklanjuti secara transparan.
            </p>
          </div>
          <div className="mb-10">
            <div className="relative max-w-3xl mx-auto">
              <div className="hidden sm:block absolute top-5 left-[12.5%] right-[12.5%] h-0.5 bg-outline-variant/50 -z-10">
                <div className="h-full w-2/3 bg-primary" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-4 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm mb-2.5">
                    <span className="material-symbols-outlined text-[20px]">check</span>
                  </div>
                  <p className="font-label-sm text-label-sm text-primary">Langkah 1</p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5">Tujuan Pengaduan</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm mb-2.5">
                    <span className="material-symbols-outlined text-[20px]">check</span>
                  </div>
                  <p className="font-label-sm text-label-sm text-primary">Langkah 2</p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5">Kategori Pengaduan</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center ring-4 ring-primary-fixed shadow-sm mb-2.5">
                    3
                  </div>
                  <p className="font-label-sm text-label-sm text-primary">Langkah 3</p>
                  <p className="font-title-md text-title-md text-primary mt-0.5">Uraian dan Lampiran</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface-variant font-label-lg text-label-lg flex items-center justify-center mb-2.5">
                    4
                  </div>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Langkah 4</p>
                  <p className="font-title-md text-title-md text-on-surface-variant mt-0.5">
                    Tinjau dan Kirim
                  </p>
                </div>
              </div>
            </div>
          </div>
          <section className="bg-surface-container-lowest rounded-xl shadow-[0_10px_30px_-10px_rgba(0,87,194,0.10)] border border-outline-variant/40 p-6 sm:p-8 md:p-10">
            <div className="border-b border-outline-variant/40 pb-6 mb-7">
              <h2 className="font-headline-sm text-headline-sm text-on-surface mb-1.5">
                3. Uraikan Permasalahan
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ceritakan permasalahan yang kamu alami secara jelas agar dapat ditindaklanjuti oleh pihak
                terkait.
              </p>
            </div>
            <form className="space-y-6" id="complaint-step3-form" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  className="block font-label-lg text-label-lg text-on-surface mb-2"
                  htmlFor="judul-pengaduan"
                >
                  Judul Pengaduan <span className="text-error">*</span>
                </label>
                <input
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  id="judul-pengaduan"
                  name="judul_pengaduan"
                  placeholder="Masukkan judul pengaduan kamu"
                  required
                  type="text"
                  value={draft.judul}
                  onChange={(e) => update({ judul: e.target.value })}
                />
              </div>
              <div>
                <label
                  className="block font-label-lg text-label-lg text-on-surface mb-2"
                  htmlFor="lokasi-unit"
                >
                  Lokasi / Unit Terkait <span className="text-error">*</span>
                </label>
                <input
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  id="lokasi-unit"
                  name="lokasi_unit"
                  placeholder="Contoh: Gedung Kuliah Bersama Lt. 3"
                  required
                  type="text"
                  value={draft.lokasi}
                  onChange={(e) => update({ lokasi: e.target.value })}
                />
              </div>
              <div>
                <label
                  className="block font-label-lg text-label-lg text-on-surface mb-2"
                  htmlFor="uraian-masalah"
                >
                  Uraian Permasalahan <span className="text-error">*</span>
                </label>
                <textarea
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-y"
                  id="uraian-masalah"
                  name="uraian_masalah"
                  maxLength={2000}
                  placeholder="Ceritakan permasalahan yang kamu alami secara detail..."
                  required
                  rows={5}
                  value={draft.uraian}
                  onChange={(e) => update({ uraian: e.target.value })}
                />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-2">
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Tuliskan kronologi kejadian, lokasi kejadian, serta informasi pendukung lainnya secara
                    jelas.
                  </p>
                  <span
                    id="char-counter"
                    className="font-label-sm text-label-sm text-on-surface-variant shrink-0"
                  >
                    {`${draft.uraian.length} / 2000 karakter`}
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-low border border-outline-variant/60 rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant/40">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]">verified_user</span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">Identitas Pelapor</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Email institusi terverifikasi:{" "}
                        <span className="font-label-lg text-on-surface">mahasiswa@polinema.ac.id</span>
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm px-3 py-1 rounded-full shrink-0">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Terverifikasi
                  </span>
                </div>
                <div className="flex items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest text-on-surface-variant flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      <span className="material-symbols-outlined text-[22px]">visibility_off</span>
                    </div>
                    <div>
                      <label
                        className="font-title-md text-title-md text-on-surface cursor-pointer block"
                        htmlFor="toggle-anonim"
                      >
                        Kirim sebagai Anonim
                      </label>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Jika diaktifkan (sesuai kebijakan sistem), identitas kamu hanya dapat diakses oleh
                        pihak berwenang sesuai kebijakan privasi.
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input
                      className="sr-only peer"
                      id="toggle-anonim"
                      name="anonim"
                      type="checkbox"
                      checked={draft.anonim}
                      onChange={(e) => update({ anonim: e.target.checked })}
                    />
                    <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                  </label>
                </div>
              </div>
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-2">
                  Upload Bukti Pengaduan{" "}
                  <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">
                    (Opsional)
                  </span>
                </label>
                <div
                  id="dropzone"
                  className={cx(
                    "border-2 border-dashed border-outline-variant hover:border-primary bg-surface-container-low/70 rounded-xl p-8 text-center transition-all duration-200 cursor-pointer",
                    dragging && "border-primary bg-primary-fixed/30",
                  )}
                  onClick={() => inputRef.current?.click()}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    addFiles(e.dataTransfer.files);
                  }}
                >
                  <input
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    id="file-input"
                    multiple
                    type="file"
                    ref={inputRef}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      if (e.target.files) addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[28px]">cloud_upload</span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface mb-1">
                    Seret &amp; lepas file di sini, atau klik tombol di bawah
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                    JPG, JPEG, PNG, PDF (Maks. 5 MB per file)
                  </p>
                  <button
                    className="inline-flex items-center gap-2 bg-primary-fixed hover:bg-primary-fixed-dim text-on-primary-fixed-variant font-label-lg text-label-lg px-5 py-2.5 rounded-lg active:scale-95 transition-all duration-200"
                    id="btn-pilih-file"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      inputRef.current?.click();
                    }}
                  >
                    <span className="material-symbols-outlined text-[18px]">attach_file</span>
                    <span>Pilih File</span>
                  </button>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2.5">
                  Unggah foto atau dokumen sebagai bukti pendukung pengaduan kamu. Pastikan bukti yang
                  diunggah relevan dengan permasalahan.
                </p>
                <div
                  id="upload-error"
                  className={cx(
                    "mt-3 bg-error-container text-on-error-container px-4 py-2.5 rounded-lg font-body-sm text-body-sm flex items-center gap-2",
                    !error && "hidden",
                  )}
                >
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  <span id="upload-error-text">{error}</span>
                </div>
                <div className="mt-4 space-y-3" id="file-preview-list">
                  {draft.files.map(({ id, name, size, type }) => {
                    const previewUrl = previews[id];
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between gap-4 bg-surface-container-low border border-outline-variant/60 rounded-xl p-3.5 transition-all"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {previewUrl ? (
                            <img
                              src={previewUrl}
                              alt={name}
                              className="w-12 h-12 rounded-lg object-cover border border-outline-variant/50 shrink-0"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[24px]">
                                {type.startsWith("image/") ? "image" : "picture_as_pdf"}
                              </span>
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="font-title-md text-title-md text-on-surface truncate">{name}</p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">
                              {formatFileSize(size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={`Hapus file ${name}`}
                          onClick={() => removeFile(id)}
                          className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors shrink-0"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="pt-6 border-t border-outline-variant/40 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
                <GoLink
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-fixed hover:bg-primary-fixed-dim text-on-primary-fixed-variant font-label-lg text-label-lg px-6 py-3 rounded-lg active:scale-95 transition-all duration-200"
                  href="/pengaduan/langkah-2"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>Kembali</span>
                </GoLink>
                <GoButton
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg px-7 py-3 rounded-lg active:scale-95 transition-all duration-200 shadow-sm"
                  href="/pengaduan/langkah-4"
                >
                  <span>Selanjutnya</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </GoButton>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
