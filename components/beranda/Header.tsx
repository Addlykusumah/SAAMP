"use client";

import { useState } from "react";
import { AuthButton, GoButton, GoLink } from "@/components/nav";
import { cx } from "@/lib/cx";

type Props = {
  active?: string;
  brand?: "portal" | "saamp";
  /** "guest": tombol Login, "session": Login/Logout, "none": tanpa tombol. */
  auth?: "guest" | "session" | "none";
};

export default function BerandaHeader({ active, brand = "portal", auth = "session" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant/60">
      <div className="max-w-[1200px] mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        {brand === "saamp" ? (
          <GoLink href="/beranda" className="flex items-center gap-gutter-sm shrink-0">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">campaign</span>
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-primary leading-tight">
                SAAMP POLINEMA
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant hidden sm:inline">
                Saluran Aspirasi Mahasiswa
              </span>
            </div>
          </GoLink>
        ) : (
          <GoLink href="/beranda" className="flex items-center gap-gutter-sm shrink-0">
            <div className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">account_balance</span>
            </div>
            <span className="font-title text-title-md text-light-primary">
              Portal Pengaduan BEM &amp; HMJ
            </span>
          </GoLink>
        )}
        <nav
          aria-label="Navigasi Utama"
          className={cx(
            "lg:flex items-center gap-gutter-lg",
            open ? "flex flex-col absolute top-full inset-x-0 bg-white p-4 shadow" : "hidden",
          )}
        >
          <GoLink
            href="/beranda"
            aria-current={active === "Beranda" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Beranda"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Beranda
          </GoLink>
          <GoLink
            href="/pengaduan/langkah-1"
            aria-current={active === "Buat Pengaduan" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Buat Pengaduan"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Buat Pengaduan
          </GoLink>
          <GoLink
            href="/lacak-status"
            aria-current={active === "Lacak Pengaduan" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Lacak Pengaduan"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Lacak Pengaduan
          </GoLink>
          <GoLink
            href="/panduan"
            aria-current={active === "Panduan" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Panduan"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Panduan
          </GoLink>
          <GoLink
            href="/kilas-berita"
            aria-current={active === "Kilas Berita" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Kilas Berita"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Kilas Berita
          </GoLink>
          <GoLink
            href="/tentang-kami"
            aria-current={active === "Tentang Kami" ? "page" : undefined}
            className={cx(
              "font-label text-label-lg",
              active === "Tentang Kami"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Tentang Kami
          </GoLink>
        </nav>
        <div className="flex items-center gap-gutter-sm shrink-0">
          {auth === "guest" && (
            <GoButton
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change font-label text-label-lg"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                login
              </span>
              <span className="font-label text-label-lg">Login</span>
            </GoButton>
          )}
          {auth === "session" && (
            <AuthButton className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change font-label text-label-lg">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                login
              </span>
              <span className="font-label text-label-lg">Login</span>
            </AuthButton>
          )}
          <button
            type="button"
            aria-label="Buka menu navigasi"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}
