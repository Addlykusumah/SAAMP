"use client";

import { useState } from "react";
import { AuthButton, GoButton, GoLink } from "@/components/nav";
import { useDemoUser } from "@/lib/demo-auth";
import { cx } from "@/lib/cx";

type Props = {
  active?: string;
  auth?: "guest" | "logout" | "none";
  /** "beranda": layout asli Beranda. "portal": mengikuti navbar Buat Pengaduan. */
  layout?: "beranda" | "portal";
};

export default function BerandaHeader({ active, auth = "none", layout = "beranda" }: Props) {
  const [open, setOpen] = useState(false);
  const user = useDemoUser();
  const isPortalLayout = layout === "portal";

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant/60">
      <div
        className={cx(
          "mx-auto h-16 flex items-center justify-between",
          isPortalLayout
            ? "max-w-7xl px-4 sm:px-8"
            : "max-w-[1200px] px-3 gap-gutter-md",
        )}
      >
        <GoLink
          href="/beranda"
          className={cx(
            "flex items-center shrink-0",
            isPortalLayout ? "gap-2" : "gap-gutter-sm",
          )}
        >
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-12 h-12 rounded-full object-cover shrink-0"
          />
          <span
            className={cx(
              "hidden font-title text-[15px] font-semibold leading-6 text-light-primary sm:inline",
              !isPortalLayout && "lg:hidden xl:inline",
            )}
          >
            Sistem Informasi Aspirasi &amp; Respon
          </span>
        </GoLink>
        <nav
          aria-label="Navigasi Utama"
          className={cx(
            "lg:flex items-center gap-1.5",
            isPortalLayout ? "xl:gap-6 xl:translate-x-8" : "lg:gap-4 lg:ml-auto",
            open
              ? "flex flex-col absolute top-full inset-x-0 bg-white p-4 shadow"
              : "hidden",
          )}
        >
          <GoLink
            href="/beranda"
            aria-current={active === "Beranda" ? "page" : undefined}
            className={cx(
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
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
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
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
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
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
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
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
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
              active === "Kilas Berita"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Kilas Berita
          </GoLink>
          <GoLink
            href="/Kalender"
            aria-current={active === "Kalender" ? "page" : undefined}
            className={cx(
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
              active === "Kalender"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Kalender
          </GoLink>
          <GoLink
            href="/statistik"
            aria-current={active === "Statistik" ? "page" : undefined}
            className={cx(
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
              active === "Statistik"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Statistik
          </GoLink>
          <GoLink
            href="/tentang-kami"
            aria-current={active === "Tentang Kami" ? "page" : undefined}
            className={cx(
              "font-label whitespace-nowrap text-[13px] xl:text-label-lg",
              active === "Tentang Kami"
                ? "text-light-primary border-b-2 border-light-primary py-1"
                : "text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change",
            )}
          >
            Tentang Kami
          </GoLink>
        </nav>
        <div
          className={cx(
            "flex items-center shrink-0",
            isPortalLayout ? "gap-3" : "gap-gutter-sm",
          )}
        >
          {auth === "guest" && (
            <GoButton
              href="/pilih-peran"
              className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change font-label text-label-lg"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                login
              </span>
              <span className="font-label text-label-lg">Login</span>
            </GoButton>
          )}
          {auth === "logout" && user && (
            <AuthButton className="max-w-none inline-flex items-center justify-center px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change font-label text-sm">
              Logout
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
