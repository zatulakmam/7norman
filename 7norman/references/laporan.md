# Kerangka laporan audit 7 Norman

Pakai kerangka ini untuk hasil akhir. Tulis dalam bahasa pengguna. Hapus bagian yang tidak relevan, tetapi jangan hilangkan "yang belum diverifikasi".

## 1. Ringkasan

- **Lingkup**: halaman/alur/komponen yang dinilai.
- **Tugas utama yang diuji**: 1–3 tugas.
- **Pengguna & asumsi**: siapa penggunanya; asumsi yang diambil.
- **Cara verifikasi**: dibaca di kode / dijalankan di browser (sebut alat) / diuji dengan keyboard & zoom.
- **Belum diverifikasi**: hal yang tidak sempat diuji di sini.

## 2. Tabel prinsip

| Prinsip | Status | Catatan (satu kalimat) |
|---|---|---|
| Visibility | | |
| Feedback | | |
| Constraints | | |
| Consistency | | |
| Affordance | | |
| Flexibility & Efficiency | | |
| Error Prevention & Recovery | | |
| Mapping *(pelengkap)* | | |
| Signifier *(pelengkap)* | | |
| Conceptual Model *(pelengkap)* | | |
| Pengguna awam/lansia *(lensa)* | | |

Aturan status:

- **Kuat** — ada bukti prinsip diterapkan secara konsisten di lingkup yang dinilai.
- **Sebagian** — ada yang baik, tetapi ada celah nyata.
- **Lemah** — pelanggaran berarti di alur utama.
- **Tidak relevan** — tidak ada elemen yang bisa dinilai; sebutkan alasannya.

Jangan menandai **Kuat** untuk prinsip yang tidak benar-benar diperiksa.

## 3. Temuan

Urutkan dari keparahan tertinggi. Satu temuan = satu masalah. Tulis judul yang langsung menyebut masalahnya.

### Contoh format

```markdown
### 1. [Tinggi] Tombol ikon tanpa nama tidak bisa dipahami — Affordance
- **Bukti**: `src/components/Header.tsx:37` — tombol menu hanya berisi ikon dua garis tanpa teks terlihat; `aria-label` tidak menyebut aksinya.
- **Dampak**: pengguna baru tidak tahu ikon itu membuka navigasi; pembaca layar hanya membacakan "tombol".
- **Perbaikan**: tambahkan teks terlihat "Menu" atau `aria-label="Buka menu navigasi"`; tampilkan label saat layar cukup lebar.
```

```markdown
### 2. [Sedang] Jumlah item hanya bisa diubah lewat tombol kecil — Flexibility & Efficiency
- **Bukti**: `src/components/JumlahPesanan.tsx:12-16` — jumlah hanya bisa +/− satu per ketukan; tidak ada input angka.
- **Dampak**: memesan 5 gelas butuh 5 ketukan; pengguna tremor/lansia lebih mudah salah tekan.
- **Perbaikan**: jadikan angka jumlah input `type="number"` (min 1, max 20, `inputmode="numeric"`) yang bisa diketik langsung, tetap dengan tombol +/−.
```

## 4. Kekuatan

Sebutkan hal yang sudah baik dan alasannya, dengan bukti yang sama konkretnya.

## 5. Langkah cepat (quick wins)

1–3 perbaikan yang paling berdampak dan paling murah dikerjakan. Boleh merujuk nomor temuan.

## Lampiran (opsional)

Ringkasan keluaran `scripts/scan.mjs` dan hal yang perlu dicek manual.
