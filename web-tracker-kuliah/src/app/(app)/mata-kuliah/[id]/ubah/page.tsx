import { notFound } from "next/navigation";
import { MataKuliahForm } from "@/components/mata-kuliah/MataKuliahForm";
import { getMataKuliahById } from "@/lib/data/mata-kuliah";
import { updateMataKuliahAction } from "../../actions";

export default async function UbahMataKuliahPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data, error } = await getMataKuliahById(id);

  if (error) {
    return (
      <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
        {error}
      </p>
    );
  }
  if (!data) notFound();

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-gray-900">Ubah mata kuliah</h1>
      <div className="mt-6">
        <MataKuliahForm
          action={updateMataKuliahAction.bind(null, id)}
          submitLabel="Simpan perubahan"
          defaultValues={{
            nama: data.nama,
            semester: String(data.semester),
            dosen: data.dosen ?? "",
            pertemuan: data.pertemuan === null ? "" : String(data.pertemuan),
          }}
        />
      </div>
    </div>
  );
}