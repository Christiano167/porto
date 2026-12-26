import { MataKuliahForm } from "@/components/mata-kuliah/MataKuliahForm";
import { createMataKuliahAction } from "../actions";

export default function TambahMataKuliahPage() {
  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-gray-900">Tambah mata kuliah</h1>
      <div className="mt-6">
        <MataKuliahForm action={createMataKuliahAction} submitLabel="Simpan" />
      </div>
    </div>
  );
}