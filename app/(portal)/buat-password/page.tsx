"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cx } from "@/lib/cx";

const RULES = [
  { label: "Minimal 8 karakter", pattern: /.{8,}/ },
  { label: "Huruf besar & kecil", pattern: /(?=.*[a-z])(?=.*[A-Z])/ },
  { label: "Mengandung angka", pattern: /\d/ },
  { label: "Simbol (!@#$%)", pattern: /[^A-Za-z0-9]/ },
];

const ICON = "material-symbols-outlined text-[20px]";

type FieldProps = {
  id: string;
  label: string;
  icon: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
};

function PasswordField({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
}: FieldProps) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <span
          className={`${ICON} absolute left-3 top-1/2 -translate-y-1/2 text-slate-600`}
        >
          {icon}
        </span>
        <input
          id={id}
          type={show ? "text" : "password"}
          minLength={8}
          required
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-11 text-sm placeholder:text-slate-600 focus:border-[#1677ff] focus:outline-none focus:ring-2 focus:ring-[#1677ff]"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
          className="absolute right-3 top-1/2 flex -translate-y-1/2 text-slate-600 hover:text-slate-900"
        >
          <span className={ICON}>{show ? "visibility_off" : "visibility"}</span>
        </button>
      </div>
    </div>
  );
}

export default function BuatPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => router.replace("/login"), 1800);
    return () => clearTimeout(timer);
  }, [saved, router]);

  const score = RULES.filter((rule) => rule.pattern.test(password)).length;
  const match = password === confirm;
  const [level, levelColor, barColor] = !password
    ? ["Belum diisi", "text-slate-400", ""]
    : score <= 1
      ? ["Lemah", "text-red-500", "bg-red-500"]
      : score <= 3
        ? ["Cukup Kuat", "text-[#1677ff]", "bg-[#1677ff]"]
        : ["Sangat Kuat", "text-emerald-500", "bg-emerald-500"];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length >= 8 && match) setSaved(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fb] px-6 py-12 text-slate-900">
      <title>Buat Password Baru - Portal Pengaduan BEM &amp; HMJ</title>

      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15">
            <span
              className={ICON}
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold">Verifikasi OTP Berhasil</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Akun{" "}
              <b className="text-slate-900">
                ahmad.fauzi@student.polinema.ac.id
              </b>{" "}
              telah terverifikasi. Silakan buat password baru Anda.
            </p>
          </div>
        </div>

        <h1 className="font-headline-md text-[28px] font-semibold leading-tight">
          Buat Password Baru
        </h1>
        <p className="mb-6 mt-2 text-sm text-slate-600">
          Pastikan password baru Anda kuat dan belum pernah digunakan sebelumnya
          pada Portal Pengaduan.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <PasswordField
              id="new-password"
              label="Password Baru"
              icon="lock"
              placeholder="Masukkan password baru"
              value={password}
              onChange={setPassword}
            />
            <div className="mb-1.5 mt-3 flex justify-between text-xs font-medium">
              <span className="text-slate-600">Kekuatan Password</span>
              <span className={cx("font-semibold", levelColor)}>{level}</span>
            </div>
            <div className="grid h-1.5 grid-cols-4 gap-1.5">
              {RULES.map((rule, i) => (
                <div
                  key={rule.label}
                  className={cx(
                    "rounded-full",
                    i < score ? barColor : "bg-slate-100",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-lg border border-slate-100 bg-slate-50 p-3.5 text-xs font-medium">
            <p className="font-semibold">Kriteria Keamanan Password:</p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {RULES.map((rule) => {
                const passed = rule.pattern.test(password);
                return (
                  <li
                    key={rule.label}
                    className={cx(
                      "flex items-center gap-2",
                      passed ? "text-emerald-500" : "text-slate-600",
                    )}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {passed ? "check_circle" : "radio_button_unchecked"}
                    </span>
                    {rule.label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <PasswordField
              id="confirm-password"
              label="Konfirmasi Password Baru"
              icon="lock_reset"
              placeholder="Ulangi password baru"
              value={confirm}
              onChange={setConfirm}
            />
            {confirm && (
              <p
                className={cx(
                  "mt-1.5 text-xs font-medium",
                  match ? "text-emerald-500" : "text-red-500",
                )}
              >
                Konfirmasi password {match ? "cocok" : "belum cocok"}.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={saved}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1677ff] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1989ff] disabled:cursor-not-allowed disabled:opacity-70"
          >
            Simpan Password Baru
            <span className="material-symbols-outlined text-[16px]">
              check_circle
            </span>
          </button>
        </form>
      </div>
      {saved && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <span className="material-symbols-outlined text-xl text-emerald-400">
            check_circle
          </span>
          Password berhasil diperbarui.
        </div>
      )}
    </main>
  );
}
