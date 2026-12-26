export type MataKuliah = {
  id: string;
  nama: string;
  semester: number;
  dosen: string | null;
  pertemuan: number | null;
  created_at: string;
};

export type MataKuliahInput = {
  nama: string;
  semester: number;
  dosen: string | null;
  pertemuan: number | null;
};

export type Materi = {
  id: string;
  user_id: string;
  mata_kuliah_id: string;
  mata_kuliah_nama: string;
  nama_file: string;
  path_storage: string;
  tipe_file: string | null;
  ukuran: number | null;
  created_at: string;
};

export type MateriInput = {
  mata_kuliah_id: string;
  nama_file: string;
  path_storage: string;
  tipe_file: string | null;
  ukuran: number | null;
};

export type FormState = {
  error?: string;
  values?: Record<string, string>;
};