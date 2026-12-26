import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function CekKoneksiPage() {
  const supabase = await createClient();
  const { error } = await supabase.from("mata_kuliah").select("id").limit(1);

  return (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Cek koneksi Supabase</h1>
      {error ? (
        <p className="mt-4 text-red-600">Gagal: {error.message}</p>
      ) : (
        <p className="mt-4 text-green-700">Tersambung, tabel mata_kuliah terbaca.</p>
      )}
    </main>
  );
}