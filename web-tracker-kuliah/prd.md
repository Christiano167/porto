# PRD: Aplikasi Tracker Kuliah

**Penulis:** Chriss  
**Status:** Draf 1  
**Nama aplikasi:** belum ditentukan (nama sementara: Tracker Kuliah)  
**Platform:** Web app yang dirancang untuk layar desktop/laptop

## 1. Latar Belakang dan Masalah

Sebagai mahasiswa, aku harus mengikuti banyak mata kuliah sekaligus. Masalah terbesarku adalah **sering lupa tenggat tugas**. Selain itu, materi kuliah berupa file tersebar di banyak tempat, dan jadwal kuliah perlu dilihat kembali dengan cepat.

Aplikasi ini dibuat untuk memusatkan tugas, materi, dan jadwal kuliah di satu tempat, dengan fokus utama: tidak ada lagi tugas yang terlewat.

## 2. Tujuan dan Ukuran Keberhasilan

**Tujuan**

- Membantu pengguna melihat tugas yang paling mendesak dalam sekali pandang.
- Mengirim pengingat tenggat ke email sebelum tenggat tiba.
- Menyimpan materi kuliah per mata kuliah agar mudah dicari kembali.
- Menampilkan jadwal kuliah tetap setiap minggu.

**Ukuran keberhasilan**

- Dipakai sendiri setiap minggu selama satu semester penuh.
- Tidak ada tugas yang terlewat tenggatnya karena lupa.
- Versi pertama sudah ter-deploy dan bisa dibuka lewat link dalam sekitar 6 minggu.

## 3. Non-Tujuan (Tidak Dibuat di Versi Pertama)

- Penggunaan oleh banyak orang secara terbuka (pengguna saat ini hanya aku sendiri).
- Jadwal dadakan, seperti pergantian hari atau jam kuliah.
- Notifikasi browser dan aplikasi HP.
- Fitur AI (misalnya ringkasan materi).
- Kustomisasi tampilan yang rumit.

## 4. Pengguna

**Pengguna utama:** mahasiswa (saat ini hanya aku sendiri) yang memakai laptop untuk kuliah.

**Konteks pemakaian:** dibuka di laptop saat mengatur tugas, mencari materi, atau melihat jadwal. Kuliah berlangsung malam hari, sehingga pengingat penting untuk dibaca di luar jam belajar.

## 5. Fitur dan Prioritas

### Wajib (Must Have)

**F1. Akun dan login**

- Pengguna dapat daftar, masuk, dan keluar.
- Data hanya bisa diakses oleh pemiliknya.

**F2. Mata kuliah**

- Tambah, ubah, dan hapus mata kuliah per semester.
- Kriteria selesai: mata kuliah muncul sebagai pilihan saat mencatat tugas, materi, dan jadwal.

**F3. Tugas**

- Catat tugas dengan judul, mata kuliah, tenggat, dan status (belum, proses, selesai).
- Ubah, hapus, dan tandai selesai.
- Kriteria selesai: mencatat satu tugas bisa dilakukan dengan cepat, hanya dengan judul, mata kuliah, dan tanggal.

**F4. Dashboard tenggat**

- Halaman utama menampilkan tugas yang belum selesai, dikelompokkan: Terlambat, Hari ini, Minggu ini, Nanti.
- Setiap tugas menampilkan hitung mundur (misalnya "2 hari lagi").
- Kriteria selesai: tugas dengan tenggat terdekat selalu tampil paling atas.

**F5. Pengingat lewat email**

- Email pengingat dikirim ke Gmail pengguna sebelum tenggat (usulan: H-3 dan H-1).
- Tugas yang sudah selesai tidak mengirim pengingat.
- Kriteria selesai: email terkirim tepat waktu, dan tidak terkirim dua kali untuk tugas yang sama.

**F6. Jadwal kuliah tetap**

- Jadwal diisi sekali di awal semester: mata kuliah, hari, dan jam.
- Tampilan mingguan, dengan penanda kuliah hari ini.

**F7. Materi kuliah**

- Unggah file materi dan kaitkan ke mata kuliah.
- File bisa dibuka atau diunduh kembali.

### Bonus (Setelah Versi Pertama)

- Jadwal dadakan (pergantian hari atau jam).
- Notifikasi browser.
- Tampilan kalender gabungan jadwal dan tenggat.
- Ringkasan progres semester.
- Fitur AI untuk meringkas materi atau menyusun rencana belajar.

## 6. Alur Pengguna Utama

1. Daftar dan masuk.
2. Tambah mata kuliah semester ini.
3. Isi jadwal kuliah tetap (sekali di awal semester).
4. Saat ada tugas baru: catat judul, mata kuliah, dan tenggat.
5. Buka dashboard untuk melihat apa yang harus dikerjakan lebih dulu.
6. Terima email pengingat sebelum tenggat.
7. Tandai tugas selesai setelah dikerjakan.
8. Unggah materi setelah kuliah, lalu buka kembali saat belajar.

## 7. Gambaran Data

Tabel utama (rancangan awal, dapat berubah saat perancangan database):

- **Mata kuliah:** nama, semester, dosen, pertemuan
- **Tugas:** judul, catatan, tenggat, status, mata kuliah, dosen.
- **Jadwal:** mata kuliah, hari, jam mulai, jam selesai.
- **Materi:** nama file, lokasi penyimpanan, mata kuliah.
- **Pengingat:** tugas, waktu kirim, status terkirim.

Semua data terikat pada pemiliknya.

## 8. Teknologi

- Next.js (App Router), TypeScript, Tailwind CSS
- Supabase: database, autentikasi, penyimpanan file, dan penjadwalan pengingat
- Layanan pengirim email (opsi: Resend) untuk pengingat
- Deploy sebagai web app yang bisa dibuka lewat link

## 9. Kebutuhan Non-Fungsional

- **Keamanan data:** data tiap pengguna terisolasi dengan Row Level Security di Supabase.
- **Kecepatan:** dashboard terbuka dengan cepat dan mencatat tugas tidak memerlukan banyak langkah.
- **Ketahanan:** menangani kasus tepi seperti zona waktu, tenggat yang diubah setelah pengingat dijadwalkan, dan kegagalan pengiriman email.
- **Tampilan:** dirancang untuk desktop; gaya visual ditentukan kemudian.

## 10. Rencana Waktu

Estimasi 10 jam per minggu, sekitar 6 minggu:

| Minggu | Fokus |
|---|---|
| 1-2 | Database, login, mata kuliah, dan tugas |
| 3 | Dashboard tenggat |
| 4 | Pengingat lewat email |
| 5 | Jadwal kuliah tetap dan unggah materi |
| 6 | Perapihan, deploy, dan README |

Jika waktu tidak cukup, fitur F7 (materi) atau F6 (jadwal) dapat digeser terlebih dahulu. Fitur F1 sampai F5 adalah inti yang tidak boleh dikorbankan.

## 11. Risiko

- **Pengingat email adalah bagian paling baru:** disediakan waktu satu minggu penuh dan diuji lebih awal.
- **Cakupan melebar:** fitur bonus tidak disentuh sebelum F1-F7 selesai.
- **Waktu kuliah malam membatasi jam kerja:** rencana mengikuti 10 jam per minggu dan dapat digeser menjadi sekitar 2 bulan.
- **Bug pada kasus tepi (async, zona waktu):** perlu diuji, bukan hanya dijalankan.

## 12. Pertanyaan yang Belum Terjawab

- Nama aplikasi.
- Gaya tampilan (minimalis, mode gelap, warna).
- Waktu pasti pengingat (H-3 dan H-1 baru usulan).
- Materi dikelompokkan per mata kuliah (sudah diputuskan).
