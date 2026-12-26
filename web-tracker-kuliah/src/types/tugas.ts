export const STATUS_TUGAS = ["belum", "proses", "selesai"] as const;

export type StatusTugas = (typeof STATUS_TUGAS)[number];

export type Tugas = {
  id: string;
  mata_kuliah_id: string;
  mata_kuliah_nama: string;
  judul: string;
  catatan: string | null;
  tenggat: string;
  status: StatusTugas;
  created_at: string;
};

export type TugasInput = {
  mata_kuliah_id: string;
  judul: string;
  catatan: string | null;
  tenggat: string;
  status: StatusTugas;
};

export type FormState = {
  error?: string;
  values?: Record<string, string>;
};
