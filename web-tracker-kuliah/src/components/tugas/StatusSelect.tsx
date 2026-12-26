"use client";

import { useState, useTransition } from "react";
import { updateStatusTugasAction } from "@/app/(app)/tugas/actions";
import { STATUS_TUGAS, type StatusTugas } from "@/types/tugas";

const STATUS_LABEL: Record<StatusTugas, string> = {
  belum: "Belum",
  proses: "Proses",
  selesai: "Selesai",
};

export function StatusSelect({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: StatusTugas;
}) {
  const [status, setStatus] = useState<StatusTugas>(currentStatus);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleChange(next: StatusTugas) {
    const prev = status;
    setStatus(next);
    setError(null);

    startTransition(async () => {
      const res = await updateStatusTugasAction(id, next);
      if (res.error) {
        setStatus(prev);
        setError(res.error);
      }
    });
  }

  return (
    <div>
      <select
        aria-label="Ubah status tugas"
        value={status}
        disabled={pending}
        onChange={(e) => handleChange(e.target.value as StatusTugas)}
        className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-black focus:border-black focus:outline-none disabled:opacity-50"
      >
        {STATUS_TUGAS.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
