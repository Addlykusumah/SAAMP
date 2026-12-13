"use client";

import {
  type ClipboardEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import PortalFooter from "@/components/portal/Footer";
import { useRouter } from "next/navigation";

export default function VerifikasiOtpPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState(
    "Kode OTP telah dikirim ke email institusi Anda",
  );
  const [secondsLeft, setSecondsLeft] = useState(45);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const countdown = `00:${String(secondsLeft).padStart(2, "0")}`;

  const handleDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(0, 1);
    setDigits((d) => d.map((old, i) => (i === index ? digit : old)));
    if (digit) boxes.current[index + 1]?.focus();
  };

  const handleKey = (index: number, e: KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[index])
      boxes.current[index - 1]?.focus();
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, digits.length);
    if (!pasted) return;
    setDigits((d) => d.map((old, i) => pasted[i] ?? old));
    boxes.current[Math.min(pasted.length, digits.length - 1)]?.focus();
  };

  const checkEmail = () => {
    const valid = /^[^\s@]+@[^\s@]+$/.test(email.trim());
    setEmailError(
      valid
        ? ""
        : "Email harus mengandung @, contoh: nama@student.polinema.ac.id",
    );
    return valid;
  };

  const sendCode = (message: string) => {
    if (!checkEmail()) return;
    setStatus(`${message} ${email.trim()}`);
    setSecondsLeft(45);
  };

  const verify = () => {
    if (!checkEmail()) return;
    const empty = digits.findIndex((d) => !d);
    if (empty !== -1) {
      setStatus("Mohon lengkapi 6 digit kode OTP terlebih dahulu.");
      boxes.current[empty]?.focus();
      return;
    }
    router.push("/buat-password");
  };

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col isolate">
      <title>{"Verifikasi Kode OTP - Portal Pengaduan BEM & HMJ"}</title>
      <main className="flex-1 relative overflow-hidden bg-gradient-to-br from-primary-fixed/60 via-surface to-tertiary-fixed/50 flex items-center justify-center py-12 px-4 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-fixed/50 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-tertiary-fixed/60 blur-3xl" />
          <div className="hidden lg:flex absolute top-20 left-16 items-center gap-3 opacity-35 animate-float-slow">
            <div className="w-16 h-16 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/40 flex items-center justify-center shadow-sm -rotate-12">
              <span className="material-symbols-outlined text-primary text-[32px]">
                send
              </span>
            </div>
          </div>
          <div className="hidden lg:flex absolute bottom-24 right-20 items-center gap-3 opacity-35 animate-float-delayed">
            <div className="w-20 h-20 rounded-xl bg-surface-container-lowest/80 border border-outline-variant/40 flex items-center justify-center shadow-sm rotate-12">
              <span className="material-symbols-outlined text-primary-container text-[36px]">
                mark_email_read
              </span>
            </div>
          </div>
        </div>
        <section className="relative z-10 w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_-12px_rgba(0,87,194,0.12),0_4px_16px_-4px_rgba(0,87,194,0.06)] border border-outline-variant/40 p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-xl bg-primary-fixed text-primary flex items-center justify-center mb-5 shadow-sm">
              <span
                className="material-symbols-outlined text-[34px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified_user
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-surface mb-2">
              Verifikasi Kode OTP
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Masukkan alamat email institusi Anda untuk menerima kode
              verifikasi 6 digit demi keamanan akses Portal Pengaduan BEM &amp;
              HMJ.
            </p>
          </div>
          <div
            className="mt-6 rounded-lg bg-primary-fixed/70 border border-primary/20 px-4 py-3 flex items-start gap-3 transition-all duration-200"
            id="status-banner"
          >
            <span
              className="material-symbols-outlined text-primary text-[20px] mt-0.5"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              info
            </span>
            <div className="flex-1">
              <p
                className="font-label-lg text-label-lg text-on-primary-fixed-variant"
                id="status-banner-text"
              >
                {status}
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Periksa kotak masuk atau folder spam pada email kampus Anda.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <label
              className="block font-label-lg text-label-lg text-on-surface mb-2"
              htmlFor="institutional-email"
            >
              Email Institusi
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-3.5 top-1/2 -translate-y-1/2">
                  mail
                </span>
                <input
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                  id="institutional-email"
                  placeholder="nama@student.polinema.ac.id"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                />
              </div>
              <button
                className="px-4 py-2.5 rounded-lg bg-secondary-container text-primary font-label-lg text-label-lg hover:bg-primary-fixed active:scale-95 transition-all duration-200 whitespace-nowrap inline-flex items-center justify-center gap-1.5"
                id="send-otp-btn"
                type="button"
                onClick={() => sendCode("Kode OTP baru telah dikirim ke")}
              >
                <span className="material-symbols-outlined text-[18px]">
                  send
                </span>
                <span>Kirim Kode OTP</span>
              </button>
            </div>
            {emailError && (
              <p className="mt-2 font-body-sm text-body-sm text-error">
                {emailError}
              </p>
            )}
          </div>
          <div className="mt-7">
            <div className="flex items-center justify-between mb-3">
              <label className="font-label-lg text-label-lg text-on-surface">
                Masukkan 6 Digit Kode OTP
              </label>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Berlaku 5 menit
              </span>
            </div>
            <div className="grid grid-cols-6 gap-2.5 sm:gap-3" id="otp-inputs">
              <input
                aria-label="Digit 1"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[0] = el;
                }}
                value={digits[0]}
                onChange={(e) => handleDigit(0, e.target.value)}
                onKeyDown={(e) => handleKey(0, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
              <input
                aria-label="Digit 2"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[1] = el;
                }}
                value={digits[1]}
                onChange={(e) => handleDigit(1, e.target.value)}
                onKeyDown={(e) => handleKey(1, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
              <input
                aria-label="Digit 3"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[2] = el;
                }}
                value={digits[2]}
                onChange={(e) => handleDigit(2, e.target.value)}
                onKeyDown={(e) => handleKey(2, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
              <input
                aria-label="Digit 4"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[3] = el;
                }}
                value={digits[3]}
                onChange={(e) => handleDigit(3, e.target.value)}
                onKeyDown={(e) => handleKey(3, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
              <input
                aria-label="Digit 5"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[4] = el;
                }}
                value={digits[4]}
                onChange={(e) => handleDigit(4, e.target.value)}
                onKeyDown={(e) => handleKey(4, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
              <input
                aria-label="Digit 6"
                className="otp-box w-full h-13 sm:h-14 text-center font-headline-sm text-headline-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary focus:bg-surface-container-lowest transition-all"
                inputMode="numeric"
                maxLength={1}
                type="password"
                autoComplete="one-time-code"
                ref={(el) => {
                  boxes.current[5] = el;
                }}
                value={digits[5]}
                onChange={(e) => handleDigit(5, e.target.value)}
                onKeyDown={(e) => handleKey(5, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
            </div>
          </div>
          <button
            className="mt-7 w-full py-3 px-6 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:shadow-[0_8px_20px_-4px_rgba(0,87,194,0.35)] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            id="verify-btn"
            type="button"
            onClick={verify}
          >
            <span className="material-symbols-outlined text-[20px]">
              check_circle
            </span>
            <span>Verifikasi</span>
          </button>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 pt-5 border-t border-outline-variant/40">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
              <span className="material-symbols-outlined text-[18px] text-primary">
                schedule
              </span>
              <span id="countdown-text">
                Kirim ulang kode dalam{" "}
                <strong
                  className="text-primary font-label-lg"
                  id="countdown-timer"
                >
                  {countdown}
                </strong>
              </span>
            </div>
            <button
              id="resend-btn"
              type="button"
              disabled={secondsLeft > 0}
              className={
                secondsLeft > 0
                  ? "font-label-lg text-label-lg text-outline cursor-not-allowed transition-colors duration-200"
                  : "font-label-lg text-label-lg text-primary hover:underline cursor-pointer active:scale-95 transition-all duration-200"
              }
              onClick={() => sendCode("Kode OTP telah dikirim ulang ke")}
            >
              Kirim Ulang Kode
            </button>
          </div>
        </section>
      </main>
      <PortalFooter className="" />
    </div>
  );
}
