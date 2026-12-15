"use client";

import type { ReactNode } from "react";

export function Modal({
  title,
  onClose,
  children,
  size = "max-w-lg",
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  size?: string;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`my-8 w-full ${size} overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
          <h3 className="font-bold text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Overlay({
  label,
  onClose,
  children,
  size = "max-w-3xl",
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  size?: string;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
    >
      <div
        className={`my-4 flex max-h-[calc(100vh-2rem)] w-full ${size} flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:my-8 sm:max-h-[calc(100vh-4rem)]`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
      <span className="material-symbols-outlined text-xl text-emerald-400">check_circle</span>
      {message}
    </div>
  );
}
