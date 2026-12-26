"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/types/mata-kuliah";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaultValues?: Record<string, string>;
  submitLabel: string;
};

const inputClass =
  "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-black focus:border-black focus:outline-none";
const labelClass = "block text-sm font-medium text-black";

export function MataKuliahForm({ action, defaultValues, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  // Prioritas: isi terakhir yang dikirim (saat error), lalu nilai awal, lalu kosong
  const value = (key: string) => state.values?.[key] ?? defaultValues?.[key] ?? "";

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="nama" className={labelClass}>Nama mata kuliah</label>
        <input
          id="nama" name="nama" type="text" required maxLength={100}
          defaultValue={value("nama")} className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="semester" className={labelClass}>Semester</label>
        <input
          id="semester" name="semester" type="number" required min={1} max={14}
          defaultValue={value("semester")} className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="dosen" className={labelClass}>Dosen (opsional)</label>
        <input
          id="dosen" name="dosen" type="text" maxLength={100}
          defaultValue={value("dosen")} className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="pertemuan" className={labelClass}>Jumlah pertemuan (opsional)</label>
        <input
          id="pertemuan" name="pertemuan" type="number" min={0} max={100}
          defaultValue={value("pertemuan")} className={inputClass}
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm text-red-600">{state.error}</p>
      )}

      <div className="flex gap-3">
        <button
          type="submit" disabled={pending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {pending ? "Menyimpan..." : submitLabel}
        </button>
        <Link
          href="/mata-kuliah"
          className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}