import { GoLink } from "@/components/nav";
import { cx } from "@/lib/cx";

export default function PortalFooter({
  active,
  className = "mt-auto",
}: {
  active?: string;
  className?: string;
}) {
  return (
    <footer className={cx("w-full bg-surface-container-low", className)}>
      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-title-lg font-title-lg text-primary">Portal Pengaduan BEM &amp; HMJ</span>
          <p className="text-body-md font-body-md text-on-surface-variant">
            © 2025 Portal Pengaduan Mahasiswa BEM &amp; HMJ. Hak Cipta Dilindungi.
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-6">
          <GoLink
            href="/beranda"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Beranda"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Beranda
          </GoLink>
          <GoLink
            href="/pengaduan/langkah-1"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Buat Pengaduan"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Buat Pengaduan
          </GoLink>
          <GoLink
            href="/lacak-status"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Lacak Pengaduan"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Lacak Pengaduan
          </GoLink>
          <GoLink
            href="/panduan"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Panduan"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Panduan
          </GoLink>
          <GoLink
            href="/kilas-berita"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Kilas Berita"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Kilas Berita
          </GoLink>
          <GoLink
            href="/tentang-kami"
            className={cx(
              "hover:text-primary transition-colors duration-200",
              active === "Tentang Kami"
                ? "text-primary font-label-lg text-label-lg"
                : "text-on-surface-variant font-body-md text-body-md",
            )}
          >
            Tentang Kami
          </GoLink>
        </nav>
      </div>
    </footer>
  );
}
