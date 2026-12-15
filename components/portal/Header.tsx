"use client";

import { useState } from "react";
import { GoLink } from "@/components/nav";
import { cx } from "@/lib/cx";

export default function PortalHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-16">
        <GoLink className="flex shrink-0 items-center gap-2" href="/beranda">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
          <span className="font-title-md text-[15px] font-semibold leading-6 text-[#003C9F]">
            Sistem Informasi Aspirasi &amp; Respon
          </span>
        </GoLink>
        <nav className="hidden md:flex items-center gap-6 xl:translate-x-8">
          <GoLink
            href="/beranda"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Beranda"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Beranda
          </GoLink>
          <GoLink
            href="/pengaduan/langkah-1"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Buat Pengaduan"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Buat Pengaduan
          </GoLink>
          <GoLink
            href="/lacak-status"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Lacak Pengaduan"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Lacak Pengaduan
          </GoLink>
          <GoLink
            href="/panduan"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Panduan"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Panduan
          </GoLink>
          <GoLink
            href="/kilas-berita"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Kilas Berita"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Kilas Berita
          </GoLink>
          <GoLink
            href="/Kalender"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Kalender"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Kalender
          </GoLink>
          <GoLink
            href="/statistik"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Statistik"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Statistik
          </GoLink>
          <GoLink
            href="/tentang-kami"
            className={cx(
              "font-label-lg text-label-lg hover:text-primary transition-colors duration-200",
              active === "Tentang Kami"
                ? "text-primary border-b-2 border-primary pb-1"
                : "text-on-surface-variant",
            )}
          >
            Tentang Kami
          </GoLink>
        </nav>
        <div className="flex items-center gap-3">
          <button
            aria-label="Menu"
            className="md:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
            id="mobile-menu-btn"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        className={cx(
          "md:hidden bg-surface-container-lowest/95 backdrop-blur-md px-8 py-4 space-y-3 shadow-md",
          !open && "hidden",
        )}
      >
        <GoLink
          href="/beranda"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Beranda" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Beranda
        </GoLink>
        <GoLink
          href="/pengaduan/langkah-1"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Buat Pengaduan" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Buat Pengaduan
        </GoLink>
        <GoLink
          href="/lacak-status"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Lacak Pengaduan" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Lacak Pengaduan
        </GoLink>
        <GoLink
          href="/panduan"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Panduan" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Panduan
        </GoLink>
        <GoLink
          href="/kilas-berita"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Kilas Berita" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Kilas Berita
        </GoLink>
        <GoLink
          href="/Kalender"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Kalender" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Kalender
        </GoLink>
        <GoLink
          href="/statistik"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Statistik" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Statistik
        </GoLink>
        <GoLink
          href="/tentang-kami"
          className={cx(
            "block font-label-lg text-label-lg py-1.5",
            active === "Tentang Kami" ? "text-primary" : "text-on-surface-variant",
          )}
        >
          Tentang Kami
        </GoLink>
      </div>
    </header>
  );
}
