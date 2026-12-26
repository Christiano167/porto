import Link from "next/link";
import { DeleteTugasButton } from "@/components/tugas/DeleteTugasButton";
import { StatusSelect } from "@/components/tugas/StatusSelect";
import { getTugasList } from "@/lib/data/tugas";
import { formatTenggatWib, getInfoTenggat } from "@/lib/date/tenggat";

export default async function TugasPage() {
  const { data, error } = await getTugasList();
  const now = new Date();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-gray-900">Tugas</h1>
        <Link
          href="/tugas/baru"
          className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Tambah tugas
        </Link>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {!error && data?.length === 0 && (
        <div className="mt-6 rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center">
          <p className="text-sm text-gray-600">Belum ada tugas yang dicatat.</p>
          <Link
            href="/tugas/baru"
            className="mt-2 inline-block text-sm text-gray-900 underline"
          >
            Catat tugas pertamamu
          </Link>
        </div>
      )}

      {data && data.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-4 py-2 font-medium">Tugas</th>
                <th className="px-4 py-2 font-medium">Mata Kuliah</th>
                <th className="px-4 py-2 font-medium">Tenggat (WIB)</th>
                <th className="px-4 py-2 font-medium">Sisa Waktu</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((item) => {
                const info = getInfoTenggat(item.tenggat, item.status, now);
                return (
                  <tr key={item.id} className="align-top">
                    <td className="px-4 py-3">
                      <p
                        className={`font-medium ${
                          item.status === "selesai"
                            ? "text-gray-400 line-through"
                            : "text-gray-900"
                        }`}
                      >
                        {item.judul}
                      </p>
                      {item.catatan && (
                        <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                          {item.catatan}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.mata_kuliah_nama}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                      {formatTenggatWib(item.tenggat)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                          info.isMerah
                            ? "border-red-200 bg-red-100 text-red-700"
                            : item.status === "selesai"
                              ? "border-green-200 bg-green-50 text-green-700"
                              : "border-gray-200 bg-gray-100 text-gray-700"
                        }`}
                      >
                        {info.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelect id={item.id} currentStatus={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-3">
                        <Link
                          href={`/tugas/${item.id}/ubah`}
                          className="text-sm text-gray-700 hover:underline"
                        >
                          Ubah
                        </Link>
                        <DeleteTugasButton id={item.id} judul={item.judul} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
