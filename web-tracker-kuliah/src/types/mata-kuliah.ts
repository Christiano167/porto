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

// Hasil sebuah form: pesan error, dan isi form supaya tidak hilang saat error
export type FormState = {
  error?: string;
  values?: Record<string, string>;
};