import { createClient } from "@/lib/supabase/server";
import type { Materi, MateriInput } from "@/types/materi";

const COLUMNS =
  "id, user_id, mata_kuliah_id, nama_file, path_storage, tipe_file, ukuran, created_at, mata_kuliah(nama)";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const GENERIC_ERROR = "Terjadi kesalahan pada server. Coba lagi sebentar lagi.";
const NOT_FOUND_ERROR = "Materi tidak ditemukan atau sudah dihapus.";

type MateriRow = {
  id: string;
  user_id: string;
  mata_kuliah_id: string;
  nama_file: string;
  path_storage: string;
  tipe_file: string | null;
  ukuran: number | null;
  created_at: string;
  mata_kuliah: { nama: string } | { nama: string }[] | null;
};

function mapMateriRow(row: MateriRow): Materi {
  const rel = Array.isArray(row.mata_kuliah) ? row.mata_kuliah[0] : row.mata_kuliah;
  return {
    id: row.id,
    user_id: row.user_id,
    mata_kuliah_id: row.mata_kuliah_id,
    mata_kuliah_nama: rel?.nama ?? "-",
    nama_file: row.nama_file,
    path_storage: row.path_storage,
    tipe_file: row.tipe_file,
    ukuran: row.ukuran,
    created_at: row.created_at,
  };
}

export async function getMateriList(): Promise<{
  data: Materi[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("materi")
    .select(COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getMateriList:", error.message);
    return { data: null, error: "Gagal memuat daftar materi. Coba muat ulang halaman." };
  }

  const rows = (data ?? []) as unknown as MateriRow[];
  return { data: rows.map(mapMateriRow), error: null };
}

export async function getMateriById(id: string): Promise<{
  data: Materi | null;
  error: string | null;
}> {
  if (!UUID_PATTERN.test(id)) return { data: null, error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("materi")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getMateriById:", error.message);
    return { data: null, error: "Gagal memuat detail materi. Coba muat ulang halaman." };
  }
  if (!data) return { data: null, error: null };

  return { data: mapMateriRow(data as unknown as MateriRow), error: null };
}

export async function createMateri(
  input: MateriInput
): Promise<{ error: string | null; data?: Materi }> {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims.sub;
  if (!userId) return { error: "Sesi login berakhir. Silakan masuk lagi." };

  const { data, error } = await supabase
    .from("materi")
    .insert({ user_id: userId, ...input })
    .select(COLUMNS)
    .single();

  if (error) {
    console.error("createMateri:", error.message);
    return { error: GENERIC_ERROR };
  }

  return { error: null, data: mapMateriRow(data as unknown as MateriRow) };
}

export async function deleteMateri(id: string): Promise<{
  error: string | null;
  pathStorage: string | null;
}> {
  if (!UUID_PATTERN.test(id)) return { error: NOT_FOUND_ERROR, pathStorage: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("materi")
    .delete()
    .eq("id", id)
    .select("id, path_storage")
    .single();

  if (error) {
    console.error("deleteMateri:", error.message);
    return { error: GENERIC_ERROR, pathStorage: null };
  }
  if (!data) return { error: NOT_FOUND_ERROR, pathStorage: null };

  return { error: null, pathStorage: data.path_storage };
}