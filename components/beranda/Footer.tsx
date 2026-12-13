import {} from "@/components/nav";

export default function BerandaFooter() {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/60 pt-gutter-xl pb-gutter-lg">
      <div className="max-w-[1200px] mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">campaign</span>
              </div>
              <span className="font-title text-title-md text-light-primary">
                Portal Pengaduan BEM &amp; HMJ
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty max-w-sm">
              Wadah resmi penyampaian aspirasi dan pengaduan mahasiswa yang dikelola secara transparan oleh
              Badan Eksekutif Mahasiswa dan Himpunan Mahasiswa Jurusan.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface">Kontak &amp; Sekretariat</h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li className="flex items-center gap-gutter-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[16px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span className="font-body text-body-sm">aspirasi@bem-hmj.ac.id</span>
              </li>
              <li className="flex items-center gap-gutter-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[16px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span className="font-body text-body-sm">Gedung Student Center Lt. 2, Kampus Terpadu</span>
              </li>
              <li className="flex items-center gap-gutter-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-[16px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  shield
                </span>
                <span className="font-body text-body-sm">Kebijakan Privasi &amp; Perlindungan Pelapor</span>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface">Media Sosial</h3>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
              </button>
              <button
                type="button"
                aria-label="Website"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]">language</span>
              </button>
              <button
                type="button"
                aria-label="Email"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:bg-light-primary-tint hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]">alternate_email</span>
              </button>
            </div>
          </div>
        </div>
        <div className="pt-gutter-md border-t border-light-outline-variant/50">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2025 Portal Pengaduan Mahasiswa BEM &amp; HMJ. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
