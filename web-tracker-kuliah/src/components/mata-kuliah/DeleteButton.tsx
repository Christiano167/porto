"use client";

import { useActionState, useState } from "react";
import { deleteMataKuliahAction } from "@/app/(app)/mata-kuliah/actions";
import type { FormState } from "@/types/mata-kuliah";

export function DeleteButton({ id, nama }: { id: string; nama: string }) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(
    deleteMataKuliahAction.bind(null, id),
    {} as FormState
  );

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="text-sm text-red-600 hover:underline"
      >
        Hapus
      </button>
    );
  }

  return (
    <form
      action={formAction}
      className="space-y-2 rounded-md border border-red-200 bg-red-50 p-2 text-xs text-red-800"
    >
      <p>
        Hapus <strong>{nama}</strong>? Semua tugas, jadwal, dan materi di mata kuliah ini
        ikut terhapus.
      </p>
      {state.error && <p role="alert">{state.error}</p>}
      <div className="flex gap-2">
        <button
          type="submit" disabled={pending}
          className="rounded bg-red-600 px-2 py-1 text-white disabled:opacity-50"
        >
          {pending ? "Menghapus..." : "Ya, hapus"}
        </button>
        <button
          type="button" disabled={pending} onClick={() => setConfirming(false)}
          className="rounded border border-gray-300 bg-white px-2 py-1 text-gray-700"
        >
          Batal
        </button>
      </div>
    </form>
  );
}