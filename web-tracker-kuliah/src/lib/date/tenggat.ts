import type { StatusTugas } from "@/types/tugas";

const WIB_TIMEZONE = "Asia/Jakarta";
const ONE_HOUR_MS = 60 * 60 * 1000;
const ONE_DAY_MS = 24 * ONE_HOUR_MS;

/**
 * Mengubah nilai input `datetime-local` (YYYY-MM-DDTHH:mm) yang dianggap WIB
 * menjadi string ISO UTC (+07:00) untuk disimpan ke kolom timestamptz.
 */
export function parseWibInputToIso(raw: string): string | null {
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed)) return null;

  const date = new Date(`${trimmed}:00+07:00`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

/**
 * Mengubah string ISO dari database menjadi format `YYYY-MM-DDTHH:mm` (WIB)
 * untuk nilai awal `<input type="datetime-local">`.
 */
export function formatIsoToWibInput(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: WIB_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  const hour = get("hour") === "24" ? "00" : get("hour");
  return `${get("year")}-${get("month")}-${get("day")}T${hour}:${get("minute")}`;
}

/**
 * Format tampilan tanggal & jam yang mudah dibaca dalam zona waktu WIB.
 */
export function formatTenggatWib(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";

  const formatted = new Intl.DateTimeFormat("id-ID", {
    timeZone: WIB_TIMEZONE,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

  return `${formatted} WIB`;
}

export type InfoTenggat = {
  label: string;
  isTerlambat: boolean;
  isMerah: boolean;
};

/**
 * Menghitung sisa waktu dan status penanda merah:
 * - Merah jika tugas terlambat atau tenggat kurang dari 24 jam (selama belum selesai).
 */
export function getInfoTenggat(
  tenggatIso: string,
  status: StatusTugas,
  now: Date = new Date()
): InfoTenggat {
  if (status === "selesai") {
    return { label: "Selesai", isTerlambat: false, isMerah: false };
  }

  const target = new Date(tenggatIso);
  if (Number.isNaN(target.getTime())) {
    return { label: "-", isTerlambat: false, isMerah: false };
  }

  const diffMs = target.getTime() - now.getTime();

  if (diffMs < 0) {
    const absMs = Math.abs(diffMs);
    if (absMs < ONE_HOUR_MS) {
      return { label: "Terlambat < 1 jam", isTerlambat: true, isMerah: true };
    }
    if (absMs < ONE_DAY_MS) {
      const jam = Math.floor(absMs / ONE_HOUR_MS);
      return { label: `Terlambat ${jam} jam`, isTerlambat: true, isMerah: true };
    }
    const hari = Math.floor(absMs / ONE_DAY_MS);
    return { label: `Terlambat ${hari} hari`, isTerlambat: true, isMerah: true };
  }

  const isMerah = diffMs < ONE_DAY_MS;
  if (diffMs < ONE_HOUR_MS) {
    return { label: "Kurang dari 1 jam lagi", isTerlambat: false, isMerah };
  }
  if (diffMs < ONE_DAY_MS) {
    const jam = Math.floor(diffMs / ONE_HOUR_MS);
    return { label: `${jam} jam lagi`, isTerlambat: false, isMerah };
  }

  const hari = Math.floor(diffMs / ONE_DAY_MS);
  return { label: `${hari} hari lagi`, isTerlambat: false, isMerah };
}
