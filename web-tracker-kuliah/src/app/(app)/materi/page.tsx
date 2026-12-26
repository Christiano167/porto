"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Materi } from "@/types/materi";

export default function MateriPage() {
  const router = useRouter();
  const [materials, setMaterials] = useState<Materi[]>([]);
  const [newMaterial, setNewMaterial] = useState({
    mata_kuliah_id: "",
    nama_file: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load materials when component mounts
  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("materi")
        .select("id, mata_kuliah_id, mata_kuliah_nama, nama_file, path_storage, tipe_file, ukuran, created_at")
        .eq("user_id", (await supabase.auth.getUser()).data.user?.id ?? "")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setMaterials(data || []);
    } catch (err) {
      console.error("Failed to load materials:", err);
      setError("Gagal memuat daftar materi");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createClient();
    const { data: authUser } = await supabase.auth.getUser();
    const userId = authUser?.id ?? "";

    try {
      const { data, error } = await supabase
        .from("materi")
        .insert({
          user_id: userId,
          ...newMaterial,
        });

      if (error) throw error;
      setNewMaterial({ mata_kuliah_id: "", nama_file: "" });
      setError(null);
      loadMaterials();
    } catch (err) {
      console.error("Upload failed:", err);
      setError("Gagal mengunggah file. Coba lagi.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Yakin ingin menghapus materi ini?")) return;

    try {
      const supabase = createClient();
      const { error: deleteError, pathStorage } = await supabase
        .from("materi")
        .delete()
        .eq("id", id)
        .select("path_storage")
        .single();

      if (deleteError) throw deleteError;

      // Hapus file dari Supabase Storage
      if (pathStorage) {
        const { error: storageError } = await supabase.storage
          .from("materi")
          .remove([pathStorage]);

        if (storageError) console.error("Storage delete error:", storageError);
      }

      setError("Materi berhasil dihapus");
      loadMaterials();
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Gagal menghapus materi");
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Materi Kuliah</h1>

        <div className="flex flex-col gap-4">
          {/* Upload Form */}
          <form onSubmit={handleUpload} className="border p-4 rounded-lg">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mata Kuliah
              </label>
              <select
                value={newMaterial.mata_kuliah_id}
                onChange={(e) => setNewMaterial({ ...newMaterial, mata_kuliah_id: e.target.value })}
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Pilih Mata Kuliah</option>
                <option value="1">Matematika</option>
                <option value="2">Fisika</option>
                <option value="3">Kimia</option>
              </select>
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama File
              </label>
              <input
                type="text"
                value={newMaterial.nama_file}
                onChange={(e) => setNewMaterial({ ...newMaterial, nama_file: e.target.value })}
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Contoh: soal-uas-matematika.pdf"
                required
              />
            </div>

            <div className="mb-4">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Unggah File
              </button>
            </div>
          </form>

          {/* Daftar Materi */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700">
              <p className="font-medium">Error: {error}</p>
              <button
                onClick={loadMaterials}
                className="mt-2 text-blue-600 hover:underline"
              >
                Coba Muat Ulang
              </button>
            </div>
          )}

          {loading ? (
            <p className="text-gray-500">Memuat daftar materi...</p>
          ) : materials.length === 0 ? (
            <p className="text-gray-500">Belum ada materi. Klik "Unggah File" di atas.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {materials.map((material) => (
                <div
                  key={material.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">{material.nama_file}</span>
                    <span className="text-sm text-gray-500">{material.mata_kuliah_nama}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {material.tipe_file || "File"}
                    {material.ukuran && <span className="ml-1"> • {formatBytes(material.ukuran)}</span>}
                  </div>
                  <div className="mt-2">
                    <a
                      href={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/materi/${material.path_storage}`}
                      target="_blank"
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Unduh
                    </a>
                    <button
                      onClick={() => handleDelete(material.id)}
                      className="ml-2 text-red-600 hover:text-red-800 text-sm"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          © 2026 Tracker Kuliah • Semua hak dilindungi
        </footer>
      </div>
    </div>
  );
}

// Helper function to format file size
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024,
    dm = 2,
    sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}