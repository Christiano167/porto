"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { MataKuliah } from "@/types/mata-kuliah";
import { STATUS_TUGAS, type FormState } from "@/types/tugas";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  mataKuliahList: MataKuliah[];
  defaultValues?: Record<string, string>;
  submitLabel: string;
};

const inputClass =
  "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-black focus:border-black focus:outline-none";
const labelClass = "block text-sm font-medium text-black";

const STATUS_LABEL: Record<string, string> = {
  belum: "Belum dikerjakan",
  proses: "Sedang dikerjakan",
  selesai: "Selesai",
};

export function TugasForm({
  action,
  mataKuliahList,
  defaultValues,
  submitLabel,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  const value = (key: string) => state.values?.[key] ?? defaultValues?.[key] ?? "";

  if (mataKuliahList.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-700">
        <p>Kamu belum memiliki mata kuliah. Tambahkan mata kuliah terlebih dahulu sebelum mencatat tugas.</p>
        <Link
          href="/mata-kuliah/baru"
          className="mt-3 inline-block rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Tambah mata kuliah
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="judul" className={labelClass}>
          Judul tugas
        </label>
        <input
          id="judul"
          name="judul"
          type="text"
          required
          maxLength={150}
          defaultValue={value("judul")}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="mata_kuliah_id" className={labelClass}>
          Mata kuliah
        </label>
        <select
          id="mata_kuliah_id"
          name="mata_kuliah_id"
          required
          defaultValue={value("mata_kuliah_id")}
          className={inputClass}
        >
          <option value="" disabled>
            Pilih mata kuliah
          </option>
          {mataKuliahList.map((mk) => (
            <option key={mk.id} value={mk.id}>
              {mk.nama} (Semester {mk.semester})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tenggat" className={labelClass}>
          Tenggat waktu (WIB)
        </label>
        <input
          id="tenggat"
          name="tenggat"
          type="datetime-local"
          required
          defaultValue={value("tenggat")}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="status" className={labelClass}>
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={value("status") || "belum"}
          className={inputClass}
        >
          {STATUS_TUGAS.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABEL[status]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="catatan" className={labelClass}>
          Catatan / instruksi dosen (opsional)
        </label>
        <textarea
          id="catatan"
          name="catatan"
          rows={3}
          maxLength={2000}
          defaultValue={value("catatan")}
          className={inputClass}
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : submitLabel}
        </button>
        <Link
          href="/tugas"
          className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
