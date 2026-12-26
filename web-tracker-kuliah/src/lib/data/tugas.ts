import { createClient } from "@/lib/supabase/server";
import type { StatusTugas, Tugas, TugasInput } from "@/types/tugas";

const COLUMNS =
  "id, mata_kuliah_id, judul, catatan, tenggat, status, created_at, mata_kuliah(nama)";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const GENERIC_ERROR = "Terjadi kesalahan pada server. Coba lagi sebentar lagi.";
const NOT_FOUND_ERROR = "Tugas tidak ditemukan atau sudah dihapus.";

type TugasRow = {
  id: string;
  mata_kuliah_id: string;
  judul: string;
  catatan: string | null;
  tenggat: string;
  status: StatusTugas;
  created_at: string;
  mata_kuliah: { nama: string } | { nama: string }[] | null;
};

function mapTugasRow(row: TugasRow): Tugas {
  const rel = Array.isArray(row.mata_kuliah) ? row.mata_kuliah[0] : row.mata_kuliah;
  return {
    id: row.id,
    mata_kuliah_id: row.mata_kuliah_id,
    mata_kuliah_nama: rel?.nama ?? "-",
    judul: row.judul,
    catatan: row.catatan,
    tenggat: row.tenggat,
    status: row.status,
    created_at: row.created_at,
  };
}

export async function getTugasList(): Promise<{
  data: Tugas[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tugas")
    .select(COLUMNS)
    .order("tenggat", { ascending: true });

  if (error) {
    console.error("getTugasList:", error.message);
    return { data: null, error: "Gagal memuat daftar tugas. Coba muat ulang halaman." };
  }

  const rows = (data ?? []) as unknown as TugasRow[];
  return { data: rows.map(mapTugasRow), error: null };
}

export async function getTugasById(id: string): Promise<{
  data: Tugas | null;
  error: string | null;
}> {
  if (!UUID_PATTERN.test(id)) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tugas")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getTugasById:", error.message);
    return { data: null, error: "Gagal memuat detail tugas. Coba muat ulang halaman." };
  }
  if (!data) return { data: null, error: null };

  return { data: mapTugasRow(data as unknown as TugasRow), error: null };
}

export async function createTugas(input: TugasInput): Promise<{ error: string | null }> {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims.sub;
  if (!userId) return { error: "Sesi login berakhir. Silakan masuk lagi." };

  const { error } = await supabase
    .from("tugas")
    .insert({ user_id: userId, ...input });

  if (error) {
    console.error("createTugas:", error.message);
    return { error: GENERIC_ERROR };
  }
  return { error: null };
}

export async function updateTugas(
  id: string,
  input: TugasInput
): Promise<{ error: string | null }> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tugas")
    .update(input)
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("updateTugas:", error.message);
    return { error: GENERIC_ERROR };
  }
  if (!data || data.length === 0) return { error: NOT_FOUND_ERROR };
  return { error: null };
}

export async function updateStatusTugas(
  id: string,
  status: StatusTugas
): Promise<{ error: string | null }> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tugas")
    .update({ status })
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("updateStatusTugas:", error.message);
    return { error: GENERIC_ERROR };
  }
  if (!data || data.length === 0) return { error: NOT_FOUND_ERROR };
  return { error: null };
}

export async function deleteTugas(id: string): Promise<{ error: string | null }> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tugas")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("deleteTugas:", error.message);
    return { error: GENERIC_ERROR };
  }
  if (!data || data.length === 0) return { error: NOT_FOUND_ERROR };
  return { error: null };
}
