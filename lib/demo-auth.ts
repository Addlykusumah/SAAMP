"use client";

import { useSyncExternalStore } from "react";

/**
 * Login pura-pura untuk prototipe (tanpa backend), disimpan di localStorage.
 * Ganti dengan autentikasi asli kalau sudah ada API.
 */
const KEY = "demoUser";
const UNIT_KEY = "demoAdminUnit";
const EVENT = "demo-user-change";

/** Halaman yang boleh dibuka tanpa login. */
const GUEST_ROUTES = [
  "/",
  "/login",
  "/pilih-peran",
  "/verifikasi-otp",
  "/reset-password",
  "/tentang-kami",
  "/kilas-berita",
  "/kilas-berita/detail",
];

export function getDemoUser() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function getDemoAdminUnit() {
  try {
    return localStorage.getItem(UNIT_KEY);
  } catch {
    return null;
  }
}

export function setDemoUser(value: string | null, unit?: string | null) {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);

    if (value && unit) localStorage.setItem(UNIT_KEY, unit);
    else localStorage.removeItem(UNIT_KEY);
  } catch {
    // localStorage bisa diblokir browser; abaikan.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Tujuan sebenarnya dari sebuah link, tergantung status login. */
export function resolveRoute(href: string) {
  const user = getDemoUser();
  if (user) return href;
  if (href === "/beranda") return "/";
  return GUEST_ROUTES.includes(href) ? href : "/login";
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export function useDemoUser() {
  return useSyncExternalStore(subscribe, getDemoUser, () => null);
}

export function useDemoAdminUnit() {
  return useSyncExternalStore(subscribe, getDemoAdminUnit, () => null);
}
