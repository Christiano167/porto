import { TugasForm } from "@/components/tugas/TugasForm";
import { getMataKuliahList } from "@/lib/data/mata-kuliah";
import { createTugasAction } from "../actions";

export default async function TambahTugasPage() {
  const { data, error } = await getMataKuliahList();

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-gray-900">Tambah tugas</h1>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      ) : (
        <div className="mt-6">
          <TugasForm
            action={createTugasAction}
            mataKuliahList={data ?? []}
            submitLabel="Simpan"
          />
        </div>
      )}
    </div>
  );
}
