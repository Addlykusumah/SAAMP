"use client";

import { useCallback, useEffect, useState } from "react";

export type ComplaintTarget = "BEM" | "HMJ";

export type ComplaintFile = {
  id: string;
  name: string;
  size: number;
  type: string;
};

export type ComplaintDraft = {
  tujuan: ComplaintTarget;
  kategori: string;
  judul: string;
  lokasi: string;
  uraian: string;
  anonim: boolean;
  files: ComplaintFile[];
};

export const DEFAULT_COMPLAINT_DRAFT: ComplaintDraft = {
  tujuan: "BEM",
  kategori: "Fasilitas Kampus",
  judul: "",
  lokasi: "",
  uraian: "",
  anonim: false,
  files: [],
};

const STORAGE_KEY = "siar-complaint-draft-v1";

function createFileId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isComplaintFile(value: unknown): value is ComplaintFile {
  if (!value || typeof value !== "object") return false;
  const file = value as Partial<ComplaintFile>;
  return (
    typeof file.name === "string" &&
    typeof file.size === "number" &&
    typeof file.type === "string"
  );
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function loadComplaintDraft(): ComplaintDraft {
  if (typeof window === "undefined") return DEFAULT_COMPLAINT_DRAFT;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMPLAINT_DRAFT;

    const parsed = JSON.parse(raw) as Partial<ComplaintDraft> | null;
    if (!parsed || typeof parsed !== "object") return DEFAULT_COMPLAINT_DRAFT;

    return {
      tujuan: parsed.tujuan === "HMJ" ? "HMJ" : "BEM",
      kategori:
        typeof parsed.kategori === "string" && parsed.kategori
          ? parsed.kategori
          : DEFAULT_COMPLAINT_DRAFT.kategori,
      judul: typeof parsed.judul === "string" ? parsed.judul : "",
      lokasi: typeof parsed.lokasi === "string" ? parsed.lokasi : "",
      uraian: typeof parsed.uraian === "string" ? parsed.uraian : "",
      anonim: Boolean(parsed.anonim),
      files: Array.isArray(parsed.files)
        ? parsed.files
            .filter(isComplaintFile)
            .map((file) => ({
              id: typeof file.id === "string" ? file.id : createFileId(),
              name: file.name,
              size: file.size,
              type: file.type,
            }))
        : [],
    };
  } catch {
    return DEFAULT_COMPLAINT_DRAFT;
  }
}

export function saveComplaintDraft(draft: ComplaintDraft) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // localStorage bisa diblokir browser; abaikan.
  }
}

export function clearComplaintDraft() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage bisa diblokir browser; abaikan.
  }
}

export function useComplaintDraft() {
  const [draft, setDraft] = useState<ComplaintDraft>(DEFAULT_COMPLAINT_DRAFT);

  useEffect(() => {
    setDraft(loadComplaintDraft());
  }, []);

  const update = useCallback((patch: Partial<ComplaintDraft>) => {
    setDraft((current) => {
      const next = { ...current, ...patch };
      saveComplaintDraft(next);
      return next;
    });
  }, []);

  return { draft, update };
}
