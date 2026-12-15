"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Modal, Toast } from "@/components/admin/ui";
import { useDemoAdminUnit } from "@/lib/demo-auth";

type Article = {
  id: number;
  title: string;
  summary: string;
  unit: string;
  date: string;
  published: boolean;
  image?: string;
};

const INITIAL: Article[] = [
  {
    id: 1,
    title: "Hasil Audiensi Keringanan UKT Semester Genap 2026",
    summary: "Rekapitulasi kesepakatan banding UKT antara BEM Kampus dan Wakil Rektor II.",
    unit: "BEM Kampus",
    date: "10 Des 2026",
    published: true,
  },
  {
    id: 2,
    title: "Perbaikan Jaringan Wi-Fi Gedung Sipil & TI Tahap II",
    summary: "Tindak lanjut laporan mahasiswa terkait koneksi lambat di lantai 5–7.",
    unit: "HMJ Tek. Informasi",
    date: "07 Des 2026",
    published: true,
  },
  {
    id: 3,
    title: "Pembaruan SOP Pengajuan Surat Keterangan Aktif Kuliah",
    summary: "Alur layanan akademik daring terbaru hasil koordinasi dengan BAAK.",
    unit: "BEM Kampus",
    date: "04 Des 2026",
    published: true,
  },
  {
    id: 4,
    title: "Jadwal Kalibrasi Peralatan Lab Teknik Elektro",
    summary: "Menunggu konfirmasi akhir dari Kepala Lab Jaringan Listrik.",
    unit: "HMJ Tek. Elektro",
    date: "12 Des 2026",
    published: false,
  },
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function KilasBeritaAdminPage() {
  const [articles, setArticles] = useState(INITIAL);
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const unit = useDemoAdminUnit() ?? "BEM Kampus";
  const [summary, setSummary] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  const published = articles.filter((a) => a.published).length;
  const drafts = articles.length - published;

  const visible = articles.filter((a) => {
    const matchStatus =
      filter === "all" || (filter === "published" ? a.published : !a.published);
    const matchSearch = !search.trim() || a.title.toLowerCase().includes(search.toLowerCase().trim());
    return matchStatus && matchSearch;
  });

  const togglePublish = (id: number) => {
    const target = articles.find((a) => a.id === id);
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, published: !a.published } : a)));
    if (target) {
      notify(target.published ? "Artikel dipindahkan ke Draf." : "Artikel ditayangkan ke Kilas Berita User.");
    }
  };

  const resetImage = () => {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(null);
    setImageError("");
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const closeModal = () => {
    resetImage();
    setOpen(false);
  };

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setImageError("");

    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError("Format gambar harus JPG, PNG, atau WEBP.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Ukuran gambar maksimal 5 MB.");
      e.target.value = "";
      return;
    }

    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(URL.createObjectURL(file));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const submittedImage = imageUrl ?? undefined;
    setArticles((prev) => [
      {
        id: Date.now(),
        title,
        summary,
        unit,
        date: "12 Des 2026",
        published: true,
        image: submittedImage,
      },
      ...prev,
    ]);
    setOpen(false);
    setTitle("");
    setSummary("");
    setImageUrl(null);
    setImageError("");
    if (imageInputRef.current) imageInputRef.current.value = "";
    setFilter("all");
    notify("Berita baru berhasil ditayangkan ke portal user.");
  };

  const kpis = [
    { label: "Total Artikel", value: articles.length, icon: "article", tone: "bg-blue-50 text-blue-700" },
    { label: "Sedang Tayang", value: published, icon: "public", tone: "bg-emerald-50 text-emerald-700" },
    { label: "Draf Tersimpan", value: drafts, icon: "edit_note", tone: "bg-slate-100 text-slate-700" },
  ];

  return (
    <>
      <title>Kelola Kilas Berita - Portal Pengaduan</title>

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-slate-900">Publikasi &amp; Kelola Kilas Berita</h2>
          <p className="text-xs text-slate-500">
            Buat dan publikasikan berita terbaru agar tampil di halaman Kilas Berita portal mahasiswa.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:self-auto"
        >
          <span className="material-symbols-outlined text-base">add</span>
          Tulis Berita Baru
        </button>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-3">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <p className="text-sm text-slate-500">{kpi.label}</p>
              <p className="mt-1 text-3xl font-bold tabular-nums text-slate-900">{kpi.value}</p>
            </div>
            <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${kpi.tone}`}>
              <span className="material-symbols-outlined text-xl">{kpi.icon}</span>
            </span>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter Status Berita">
            {[
              { key: "all" as const, label: `Semua (${articles.length})` },
              { key: "published" as const, label: `Tayang (${published})` },
              { key: "draft" as const, label: `Draf (${drafts})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3.5 py-1.5 text-sm transition ${
                  filter === tab.key
                    ? "bg-blue-600 font-semibold text-white"
                    : "bg-slate-100 font-medium text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-base text-slate-400">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul berita..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {["Judul Berita & Ringkasan", "Unit Penerbit", "Tanggal", "Status", "Aksi"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-slate-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((article) => (
                <tr key={article.id} className="transition hover:bg-slate-50/60">
                  <td className="max-w-md px-5 py-4 align-top">
                    <div className="flex items-start gap-3">
                      {article.image ? (
                        <img
                          src={article.image}
                          alt={`Gambar berita ${article.title}`}
                          className="h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover"
                        />
                      ) : (
                        <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                          <span className="material-symbols-outlined text-xl">image</span>
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{article.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{article.summary}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900">
                      {article.unit}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top text-sm tabular-nums text-slate-500">
                    {article.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
                        article.published
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {article.published ? "Tayang" : "Draf"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                    <button
                      type="button"
                      onClick={() => togglePublish(article.id)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        article.published
                          ? "border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200"
                          : "border-transparent bg-blue-600 font-semibold text-white hover:bg-blue-700"
                      }`}
                    >
                      {article.published ? "Jadikan Draf" : "Tayangkan"}
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                    Tidak ada berita yang cocok dengan filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {open && (
        <Modal title="Tulis Kilas Berita Baru" onClose={closeModal}>
          <form onSubmit={submit} className="space-y-4 p-6">
            <div className="space-y-1.5">
              <label htmlFor="news-title" className="block text-sm font-semibold text-slate-900">
                Judul Berita
              </label>
              <input
                id="news-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Hasil Tindak Lanjut Aduan Parkiran Utama"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="news-image" className="block text-sm font-semibold text-slate-900">
                Gambar Berita
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <label
                  htmlFor="news-image"
                  className="flex h-24 w-36 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400 transition hover:border-blue-400 hover:bg-blue-50/50"
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Pratinjau gambar berita"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="flex flex-col items-center gap-1 text-xs font-medium">
                      <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                      Pilih gambar
                    </span>
                  )}
                  <input
                    ref={imageInputRef}
                    id="news-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImage}
                    className="sr-only"
                  />
                </label>
                <div className="space-y-1.5 text-xs text-slate-500">
                  <p>JPG, PNG, atau WEBP. Maksimal 5 MB.</p>
                  {imageUrl && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => imageInputRef.current?.click()}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-200"
                      >
                        Ganti
                      </button>
                      <button
                        type="button"
                        onClick={resetImage}
                        className="rounded-md px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                  {imageError && <p className="font-medium text-rose-600">{imageError}</p>}
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="block text-sm font-semibold text-slate-900">Unit Penerbit</span>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900">
                <span className="material-symbols-outlined text-base text-blue-600">verified</span>
                {unit}
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="news-summary" className="block text-sm font-semibold text-slate-900">
                Ringkasan Berita
              </label>
              <textarea
                id="news-summary"
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Tuliskan ringkasan informasi untuk mahasiswa..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Publikasikan Berita
              </button>
            </div>
          </form>
        </Modal>
      )}

      <Toast message={toast} />
    </>
  );
}
