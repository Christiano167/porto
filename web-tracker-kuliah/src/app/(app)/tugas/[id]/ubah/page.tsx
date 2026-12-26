import { notFound } from "next/navigation";
import { TugasForm } from "@/components/tugas/TugasForm";
import { getMataKuliahList } from "@/lib/data/mata-kuliah";
import { getTugasById } from "@/lib/data/tugas";
import { formatIsoToWibInput } from "@/lib/date/tenggat";
import { updateTugasAction } from "../../actions";

export default async function UbahTugasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [tugasRes, mkRes] = await Promise.all([
    getTugasById(id),
    getMataKuliahList(),
  ]);

  if (tugasRes.error) {
    return (
      <p
        role="alert"
        className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
      >
        {tugasRes.error}
      </p>
    );
  }
  if (!tugasRes.data) notFound();

  const data = tugasRes.data;

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-gray-900">Ubah tugas</h1>
      <div className="mt-6">
        <TugasForm
          action={updateTugasAction.bind(null, id)}
          mataKuliahList={mkRes.data ?? []}
          submitLabel="Simpan perubahan"
          defaultValues={{
            judul: data.judul,
            mata_kuliah_id: data.mata_kuliah_id,
            tenggat: formatIsoToWibInput(data.tenggat),
            status: data.status,
            catatan: data.catatan ?? "",
          }}
        />
      </div>
    </div>
  );
}
