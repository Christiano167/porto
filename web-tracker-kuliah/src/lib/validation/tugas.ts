import { parseWibInputToIso } from "@/lib/date/tenggat";
import { STATUS_TUGAS, type StatusTugas, type TugasInput } from "@/types/tugas";

const FIELDS = ["judul", "mata_kuliah_id", "tenggat", "status", "catatan"] as const;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export function readTugasFormValues(formData: FormData): Record<string, string> {
  return Object.fromEntries(FIELDS.map((key) => [key, text(formData, key)]));
}

export function isValidStatusTugas(value: string): value is StatusTugas {
  return (STATUS_TUGAS as readonly string[]).includes(value);
}

type ParseResult =
  | { ok: true; value: TugasInput }
  | { ok: false; error: string };

export function parseTugasForm(formData: FormData): ParseResult {
  const judul = text(formData, "judul");
  const mataKuliahId = text(formData, "mata_kuliah_id");
  const tenggatRaw = text(formData, "tenggat");
  const statusRaw = text(formData, "status") || "belum";
  const catatan = text(formData, "catatan");

  if (!judul) return { ok: false, error: "Judul tugas wajib diisi." };
  if (judul.length > 150) return { ok: false, error: "Judul tugas maksimal 150 karakter." };

  if (!UUID_PATTERN.test(mataKuliahId)) {
    return { ok: false, error: "Pilih mata kuliah yang valid." };
  }

  const tenggatIso = parseWibInputToIso(tenggatRaw);
  if (!tenggatIso) {
    return { ok: false, error: "Tenggat waktu wajib diisi dengan format yang valid." };
  }

  if (!isValidStatusTugas(statusRaw)) {
    return { ok: false, error: "Status tugas tidak valid." };
  }

  if (catatan.length > 2000) {
    return { ok: false, error: "Catatan maksimal 2000 karakter." };
  }

  return {
    ok: true,
    value: {
      judul,
      mata_kuliah_id: mataKuliahId,
      tenggat: tenggatIso,
      status: statusRaw,
      catatan: catatan || null,
    },
  };
}
