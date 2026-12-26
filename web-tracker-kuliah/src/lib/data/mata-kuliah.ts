import { createClient } from "@/lib/supabase/server";
import type { MataKuliah, MataKuliahInput } from "@/types/mata-kuliah";

const COLUMNS = "id, nama, semester, dosen, pertemuan, created_at";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const GENERIC_ERROR = "Terjadi kesalahan pada server. Coba lagi sebentar lagi.";
const NOT_FOUND_ERROR = "Mata kuliah tidak ditemukan atau sudah dihapus.";

export async function getMataKuliahList(): Promise<{
  data: MataKuliah[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .select(COLUMNS)
    .order("semester", { ascending: false })
    .order("nama", { ascending: true });

  if (error) {
    console.error("getMataKuliahList:", error.message);
    return { data: null, error: "Gagal memuat mata kuliah. Coba muat ulang halaman." };
  }
  return { data: data as MataKuliah[], error: null };
}

export async function getMataKuliahById(id: string): Promise<{
  data: MataKuliah | null;
  error: string | null;
}> {
  // id yang bukan UUID dianggap tidak ditemukan, bukan error server
  if (!UUID_PATTERN.test(id)) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getMataKuliahById:", error.message);
    return { data: null, error: "Gagal memuat mata kuliah. Coba muat ulang halaman." };
  }
  return { data: (data as MataKuliah | null) ?? null, error: null };
}

export async function createMataKuliah(
  input: MataKuliahInput
): Promise<{ error: string | null }> {
  const supabase = await createClient();

  // user_id diambil dari sesi login, bukan dari form, supaya tidak bisa dipalsukan
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims.sub;
  if (!userId) return { error: "Sesi login berakhir. Silakan masuk lagi." };

  const { error } = await supabase
    .from("mata_kuliah")
    .insert({ user_id: userId, ...input });

  if (error) {
    console.error("createMataKuliah:", error.message);
    return { error: GENERIC_ERROR };
  }
  return { error: null };
}

export async function updateMataKuliah(
  id: string,
  input: MataKuliahInput
): Promise<{ error: string | null }> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .update(input)
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("updateMataKuliah:", error.message);
    return { error: GENERIC_ERROR };
  }
  // RLS menyaring baris yang bukan milikmu, jadi hasil kosong = tidak ketemu
  if (!data || data.length === 0) return { error: NOT_FOUND_ERROR };
  return { error: null };
}

export async function deleteMataKuliah(id: string): Promise<{ error: string | null }> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("mata_kuliah")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("deleteMataKuliah:", error.message);
    return { error: GENERIC_ERROR };
  }
  if (!data || data.length === 0) return { error: NOT_FOUND_ERROR };
  return { error: null };
}