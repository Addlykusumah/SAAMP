"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClearDemoUser, GoLink } from "@/components/nav";
import { setDemoUser } from "@/lib/demo-auth";

export default function LoginForm({
  role,
  organization,
  unit,
}: {
  role: "admin" | "user";
  organization?: string;
  unit?: string;
}) {
  const router = useRouter();
  const isAdmin = role === "admin";
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  // Login pura-pura: belum ada backend.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDemoUser(role, isAdmin ? unit : null);
    router.push(isAdmin ? "/admin" : "/beranda");
  };

  return (
    <main className="min-h-screen bg-white">
      <title>{`Login ${isAdmin ? "Admin" : "User"} - Portal Pengaduan BEM & HMJ`}</title>
      <ClearDemoUser />
      <header className="sticky top-0 z-30 box-border flex h-16 items-center border-b border-light-outline-variant/60 bg-light-surface-container-lowest">
        <div className="flex h-full w-full items-center px-4 sm:px-10">
          <GoLink href="/beranda" className="flex min-w-0 items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Logo POLINEMA"
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />
            <span className="truncate text-[17px] font-bold leading-6 text-[#0759bd]">
              Sistem Informasi Aspirasi &amp; Respon
            </span>
          </GoLink>
        </div>
      </header>
      <div className="lg:grid lg:grid-cols-[1.2fr_0.8fr]">
        <section className="relative hidden min-h-[calc(100vh-4rem)] overflow-hidden lg:block">
          <img
            src="/images/gedung-kampus.jpeg"
            alt="Gedung Politeknik Negeri Malang"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/10" />
        </section>
        <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white px-6 py-12 sm:px-10 lg:rounded-l-2xl lg:px-10 xl:px-16">
        <div className="w-full max-w-[430px]">
          <div className="mb-5 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
            {isAdmin ? organization || "Akses Admin BEM & HMJ" : "Akses Mahasiswa"}
          </div>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-[#171717] sm:text-[32px]">
            Login {isAdmin ? "Admin" : "User"}
          </h2>
          <p className="mb-8 text-sm leading-5 text-gray-600">
            {isAdmin
              ? "Gunakan akun pengurus untuk mengelola pengaduan, disposisi, berita, dan agenda."
              : "Gunakan NIM dan password Siakad Anda untuk mengajukan dan memantau status pengaduan."}
          </p>
          <form id="loginForm" className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="nim"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                {isAdmin ? "NIP / Email Pengurus" : "NIM"}
              </label>
              <div className="flex h-12 items-center gap-3 rounded-lg border border-gray-300 bg-gray-100/90 px-3 shadow-sm transition focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                <svg
                  className="h-5 w-5 shrink-0 text-gray-600"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a4 4 0 0 0-4 4v1H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4Zm-2 5V6a2 2 0 1 1 4 0v1h-4Zm2 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
                </svg>
                <input
                  id="nim"
                  name="nim"
                  type="text"
                  inputMode={isAdmin ? "text" : "numeric"}
                  autoComplete="username"
                  placeholder={isAdmin ? "Masukkan NIP atau email" : "Masukkan NIM Anda"}
                  required
                  className="border-0 p-0 focus:ring-0 h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-gray-900"
              >
                Password
              </label>
              <div className="flex h-12 items-center gap-3 rounded-lg border border-gray-300 bg-gray-100/90 px-3 shadow-sm transition focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                <svg
                  className="h-5 w-5 shrink-0 text-gray-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                  <path d="M12 14v3" />
                </svg>
                <input
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Masukkan password Anda"
                  required
                  className="border-0 p-0 focus:ring-0 h-full w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={show ? "text" : "password"}
                />
                <button
                  type="button"
                  id="togglePassword"
                  className="shrink-0 text-gray-600 hover:text-gray-900"
                  aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
                  onClick={() => setShow(!show)}
                >
                  <svg
                    id="eyeIcon"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded border-gray-300 text-blue-700 focus:ring-blue-200"
                />
                Ingat saya
              </label>
              <GoLink
                href="/verifikasi-otp"
                id="forgotLink"
                className="font-semibold text-[#0759bd] hover:text-blue-800 hover:underline"
              >
                Lupa password?
              </GoLink>
            </div>
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0759bd] px-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Login sebagai {isAdmin ? "Admin" : "User"}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-500">
            Salah peran?{" "}
            <Link href="/pilih-peran" className="font-semibold text-[#0759bd] hover:underline">
              Pilih peran lain
            </Link>
          </p>
        </div>
      </section>
      </div>
    </main>
  );
}
