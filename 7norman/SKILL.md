---
name: 7norman
description: Audit, nilai, dan perbaiki antarmuka web atau aplikasi dengan 7 prinsip desain Don Norman (visibility, feedback, constraints, consistency, affordance, flexibility & efficiency, error prevention & recovery) plus pelengkap mapping, signifier, conceptual model, dan lensa pengguna awam/lansia. Pakai saat pengguna minta review UX/usability, heuristic evaluation, cek apakah UI mudah dipahami pengguna baru atau kakek-nenek, atau saat membangun dan mengubah tampilan agar jelas dan tidak membingungkan.
---

# 7 Norman — Prinsip Desain untuk Antarmuka yang Mudah Dipahami

Tujuan skill ini: memastikan siapa pun — termasuk pengguna baru, kakek-nenek, dan orang yang tidak paham teknologi — bisa memahami apa yang bisa dilakukan, apa yang sedang terjadi, dan apa yang harus dilakukan berikutnya di sebuah web atau aplikasi.

Skill ini punya dua mode:

- **Audit / review** — menilai UI yang sudah ada, lalu melaporkan temuan berbukti beserta perbaikan konkret.
- **Bangun / ubah UI** — memakai prinsip yang sama sebagai panduan saat menulis atau mengubah antarmuka, lalu memverifikasi hasilnya.

Jawab dalam bahasa yang dipakai pengguna (default: Indonesia).

## Langkah kerja

### 1. Tentukan lingkup dan konteks

- Catat permukaan yang dinilai: halaman, alur, atau komponen. Contoh: "halaman checkout", "seluruh situs", "tombol tambah di daftar menu".
- Tentukan 1–3 tugas utama pengguna, misalnya "memilih menu lalu membuat pesanan".
- Ketahui penggunanya: siapa, seberapa paham teknologi, apakah ada kebutuhan khusus (lansia, pengguna ponsel, koneksi lambat). Jika tidak disebut, asumsikan pengguna awam dan sebutkan asumsimu.
- Baca konteks proyek: `README.md`, `DESIGN.md`, struktur proyek, dan cara menjalankan aplikasi. Arah desain yang sudah ditetapkan (palet, tipografi, tone) dihormati, bukan dirombak tanpa alasan.
- Jika permintaannya sempit ("cek tombol ini saja"), jangan melebar ke seluruh aplikasi.

### 2. Amati sebelum menilai

- Baca kode yang relevan (HTML, CSS, JS, komponen) dan catat lokasinya dengan `file:baris`.
- Jika aplikasi bisa dijalankan, jalankan dan lakukan tugas utama dari awal sampai selesai seperti pengguna baru. Jika ada alat browser, gunakan itu. Jika tidak, minimal telusuri alur logikanya di kode.
- Di setiap langkah, catat: apa yang terlihat, apa yang bisa diklik, apa yang terjadi setelah diklik, dan bagaimana pengguna tahu berhasil atau gagal.
- Bedakan yang **teramati** dari kode/UI dan yang **disimpulkan**. Jangan mengarang perilaku yang belum dicek.

### 3. Periksa tiap prinsip

Baca `references/prinsip.md` untuk daftar periksa lengkap tiap prinsip. Periksa ketujuh prinsip inti:

| # | Prinsip | Pertanyaan inti |
|---|---------|-----------------|
| 1 | Visibility | Apakah pilihan dan informasi penting terlihat, bukan terkubur? |
| 2 | Feedback | Apakah sistem memberi tahu apa yang baru terjadi? |
| 3 | Constraints | Apakah sistem mencegah aksi atau input yang salah? |
| 4 | Consistency | Apakah hal yang sama berperilaku dan dinamai sama? |
| 5 | Affordance | Apakah elemen terlihat seperti bisa dipakai? |
| 6 | Flexibility & Efficiency | Apakah mudah bagi pemula dan cepat bagi pengguna mahir? |
| 7 | Error Prevention & Recovery | Apakah kesalahan dicegah dan mudah dipulihkan? |

Lalu tambahkan pelengkap yang relevan:

- **Mapping** — apakah kontrol dekat dan cocok dengan efeknya?
- **Signifier** — apakah ada petunjuk terlihat yang menjelaskan aksi yang mungkin?
- **Conceptual model** — apakah cara pengguna membayangkan sistem cocok dengan cara kerjanya?
- **Lensa pengguna awam/lansia** — bahasa manusiawi, target sentuh cukup, kontras, bisa zoom, bisa keyboard, tanpa tekanan waktu.

Prinsip pelengkap cukup dilaporkan jika ada temuan nyata. Jangan memaksakan semuanya muncul. Jangan pula mengulang temuan yang sama di beberapa prinsip.

### 4. Tulis temuan yang berbukti

Setiap temuan wajib memuat:

- **Prinsip** yang dilanggar (atau diperkuat).
- **Bukti**: file dan baris, elemen/selector, atau perilaku yang teramati.
- **Dampak** bagi pengguna, terutama pengguna awam/lansia: apa yang bisa salah dipahami.
- **Perbaikan konkret**: perubahan spesifik, bukan "tingkatkan usability".
- **Tingkat keparahan**: Kritis / Tinggi / Sedang / Rendah.

Panduan keparahan:

- **Kritis** — pengguna bisa gagal menyelesaikan tugas utama atau kehilangan data.
- **Tinggi** — pengguna awam kemungkinan besar bingung, salah, atau frustrasi.
- **Sedang** — memperlambat atau menambah beban ingatan, tetapi tugas tetap selesai.
- **Rendah** — ketidaknyamanan kecil, kosmetik, atau peningkatan opsional.

Satu temuan = satu masalah = satu perbaikan. Jangan menggabungkan banyak hal dalam satu temuan. Jika suatu prinsip sudah diterapkan dengan baik, catat sebagai **kekuatan** — itu tetap berguna.

### 5. Mode bangun/ubah UI

- Sebelum menulis kode, pilih 2–4 prinsip yang paling menentukan untuk layar ini, lalu tentukan wujud konkretnya: label, status, batasan, pesan galat.
- Terapkan sejak awal: kontrol native (`<button>`, `<label>`, `<dialog>`), status kosong/memuat/galat yang jelas, teks tombol berupa kata kerja + objek ("Buat pesanan", bukan "Submit"), validasi yang menjelaskan cara memperbaiki.
- Setelah selesai, verifikasi ulang dengan daftar periksa dan jalankan `scripts/scan.mjs` bila ada berkas HTML.

### 6. Laporkan

Gunakan format di `references/laporan.md`. Wajib ada:

1. Ringkasan konteks (lingkup, tugas, asumsi) dan apa yang belum diverifikasi.
2. Tabel ringkas per prinsip: status (Kuat / Sebagian / Lemah / Tidak relevan) + catatan satu kalimat.
3. Temuan berprioritas, diurutkan dari keparahan tertinggi, dengan bukti dan perbaikan.
4. Kekuatan yang sudah baik.
5. Langkah cepat (quick wins) yang paling berdampak.

Jangan memberi skor atau cap "lulus" jika tidak semua alur diuji. Jika hanya diminta audit, jangan mengubah berkas sebelum pengguna setuju. Jika diminta sekaligus memperbaiki, kerjakan perbaikan berprioritas lalu verifikasi ulang.

## Alat bantu

- `scripts/scan.mjs` — pemindai statis untuk HTML/CSS. Menandai sinyal mekanis (label, alt, nama aksesibel, zoom, outline, onclick pada elemen non-interaktif) dan memetakannya ke prinsip. Ini **bukan** audit lengkap: banyak temuan Norman hanya terlihat saat UI dibaca dan dipakai. Jalankan:

  ```sh
  node .opencode/skills/7norman/scripts/scan.mjs <berkas-atau-folder> [--json]
  ```

  (Dari folder skill ini sendiri, path-nya `scripts/scan.mjs`.)

- `references/prinsip.md` — daftar periksa rinci per prinsip, sinyal di kode, pola perbaikan, dan ambang aksesibilitas.
- `references/laporan.md` — kerangka laporan, rubrik status, dan contoh temuan.

## Aturan penting

- Bukti dulu, opini belakangan. Jangan melaporkan masalah tanpa menunjuk elemen, baris, atau perilaku.
- Jangan mengarang angka (persentase, jumlah pengguna, skor) atau mengklaim lolos WCAG tanpa mengacu ke kriteria yang jelas.
- Puji yang sudah benar; jangan hanya mencari kesalahan.
- Hormati arah desain yang ada. Perbaikan usability tidak boleh merusak identitas visual tanpa persetujuan.
- Utamakan bahasa Indonesia yang manusiawi untuk teks UI; hindari istilah teknis di antarmuka ("Submit", "Error 422", "Autentikasi gagal").
- Jangan mengubah berkas di luar lingkup atau melakukan redesign besar saat hanya diminta review.
