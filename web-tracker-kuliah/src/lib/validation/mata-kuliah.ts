import type { MataKuliahInput } from "@/types/mata-kuliah";

const FIELDS = ["nama", "semester", "dosen", "pertemuan"] as const;

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

export function readFormValues(formData: FormData): Record<string, string> {
  return Object.fromEntries(FIELDS.map((key) => [key, text(formData, key)]));
}

type ParseResult =
  | { ok: true; value: MataKuliahInput }
  | { ok: false; error: string };

export function parseMataKuliahForm(formData: FormData): ParseResult {
  const nama = text(formData, "nama");
  const semesterRaw = text(formData, "semester");
  const dosen = text(formData, "dosen");
  const pertemuanRaw = text(formData, "pertemuan");

  if (!nama) return { ok: false, error: "Nama mata kuliah wajib diisi." };
  if (nama.length > 100) return { ok: false, error: "Nama mata kuliah maksimal 100 karakter." };

  const semester = Number(semesterRaw);
  if (semesterRaw === "" || !Number.isInteger(semester) || semester < 1 || semester > 14) {
    return { ok: false, error: "Semester harus berupa angka bulat 1 sampai 14." };
  }

  if (dosen.length > 100) return { ok: false, error: "Nama dosen maksimal 100 karakter." };

  let pertemuan: number | null = null;
  if (pertemuanRaw !== "") {
    const n = Number(pertemuanRaw);
    if (!Number.isInteger(n) || n < 0 || n > 100) {
      return { ok: false, error: "Jumlah pertemuan harus angka bulat 0 sampai 100." };
    }
    pertemuan = n;
  }

  return { ok: true, value: { nama, semester, dosen: dosen || null, pertemuan } };
}