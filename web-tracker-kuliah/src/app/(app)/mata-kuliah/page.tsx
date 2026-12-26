import Link from "next/link";
import { DeleteButton } from "@/components/mata-kuliah/DeleteButton";
import { getMataKuliahList } from "@/lib/data/mata-kuliah";
import type { MataKuliah } from "@/types/mata-kuliah";

function groupBySemester(items: MataKuliah[]): [number, MataKuliah[]][] {
  const groups = new Map<number, MataKuliah[]>();
  for (const item of items) {
    groups.set(item.semester, [...(groups.get(item.semester) ?? []), item]);
  }
  return [...groups.entries()];
}

export default async function MataKuliahPage() {
  const { data, error } = await getMataKuliahList();
  const groups = groupBySemester(data ?? []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-gray-900">Mata Kuliah</h1>
        <Link
          href="/mata-kuliah/baru"
          className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Tambah mata kuliah
        </Link>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!error && data?.length === 0 && (
        <div className="mt-6 rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center">
          <p className="text-sm text-gray-600">Belum ada mata kuliah.</p>
          <Link href="/mata-kuliah/baru" className="mt-2 inline-block text-sm text-gray-900 underline">
            Tambah mata kuliah pertamamu
          </Link>
        </div>
      )}

      {groups.map(([semester, items]) => (
        <section key={semester} className="mt-6">
          <h2 className="text-sm font-medium text-gray-500">Semester {semester}</h2>
          <div className="mt-2 overflow-x-auto rounded-lg border border-gray-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-2 font-medium">Nama</th>
                  <th className="px-4 py-2 font-medium">Dosen</th>
                  <th className="px-4 py-2 font-medium">Pertemuan</th>
                  <th className="px-4 py-2 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item) => (
                  <tr key={item.id} className="align-top">
                    <td className="px-4 py-3 font-medium text-gray-900">{item.nama}</td>
                    <td className="px-4 py-3 text-gray-600">{item.dosen ?? "-"}</td>
                    <td className="px-4 py-3 text-gray-600">{item.pertemuan ?? "-"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-3">
                        <Link href={`/mata-kuliah/${item.id}/ubah`} className="text-sm text-gray-700 hover:underline">
                          Ubah
                        </Link>
                        <DeleteButton id={item.id} nama={item.nama} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}