"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode } from "react";
import { setDemoUser, useDemoAdminUnit } from "@/lib/demo-auth";

const NAV = [
  { href: "/admin", label: "Pengaduan Masuk", icon: "inbox", badge: "6" },
  { href: "/admin/statistik", label: "Statistik & Transparansi", icon: "bar_chart" },
  { href: "/admin/kilas-berita", label: "Kilas Berita", icon: "newspaper" },
  { href: "/admin/kalender", label: "Kalender & Pengingat", icon: "calendar_month" },
];

const TITLES: Record<string, string> = {
  "/admin": "Kelola Pengaduan & Disposisi",
  "/admin/statistik": "Statistik & Transparansi Publik",
  "/admin/kilas-berita": "Kelola Kilas Berita",
  "/admin/kalender": "Kalender Audiensi & Pengingat",
};

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const unit = useDemoAdminUnit() ?? "BEM Kampus";

  const logout = () => {
    setDemoUser(null);
    router.push("/pilih-peran");
  };

  const navItem = (item: (typeof NAV)[number], compact = false) => {
    const active = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
          active
            ? "bg-blue-50 font-semibold text-blue-900"
            : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        } ${compact ? "shrink-0" : "justify-between"}`}
      >
        <span className="flex items-center gap-3">
          <span className="material-symbols-outlined text-xl">{item.icon}</span>
          {item.label}
        </span>
        {item.badge && !compact && (
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-700">
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-5 lg:flex">
        <div className="space-y-6">
          <Link href="/admin" className="flex items-center gap-3 px-1">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
              <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
            </span>
            <span className="min-w-0">
              <span className="block font-bold leading-tight text-slate-900">Portal Pengaduan</span>
              <span className="block text-xs text-slate-500">Dashboard Admin</span>
            </span>
          </Link>

          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <span className="block text-xs font-semibold text-slate-500">
              Unit Pengelola Aktif
            </span>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5">
              <span className="material-symbols-outlined text-base text-blue-600">verified</span>
              <span className="min-w-0 truncate text-sm font-medium text-slate-900">{unit}</span>
            </div>
          </div>

          <nav aria-label="Menu Admin" className="space-y-1">
            {NAV.map((item) => navItem(item))}
          </nav>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-slate-900">
              NM
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">Nayla Medan</p>
              <p className="truncate text-xs text-slate-500">Admin {unit}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="Keluar"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/admin" className="shrink-0 lg:hidden" aria-label="Dashboard admin">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
              </span>
            </Link>
            <h1 className="truncate text-lg font-bold text-slate-900">
              {TITLES[pathname] ?? "Dashboard Admin"}
            </h1>
            <span className="hidden items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 sm:inline-flex">
              <span className="material-symbols-outlined text-sm">verified</span>
              {unit}
            </span>
          </div>
        </header>

        <nav
          aria-label="Menu Admin (mobile)"
          className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden"
        >
          {NAV.map((item) => navItem(item, true))}
        </nav>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-6 pb-24 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
