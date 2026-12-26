# Daftar periksa rinci — 7 prinsip Norman

Skill ini memakai daftar 7 prinsip yang umum diajarkan di mata kuliah Interaksi Manusia dan Komputer (mengacu Norman; dipopulerkan lewat Preece, Rogers, & Sharp):

1. Visibility
2. Feedback
3. Constraints
4. Consistency
5. Affordance
6. Flexibility & Efficiency
7. Error Prevention & Recovery

Buku *The Design of Everyday Things* (edisi revisi 2013) merumuskan tujuh prinsip fundamental sedikit berbeda: **discoverability, feedback, conceptual model, affordances, signifiers, mappings, constraints**. Tiga yang tidak ada di daftar atas — **mapping, signifier, conceptual model** — dipakai sebagai prinsip pelengkap di skill ini, jadi tidak ada yang hilang.

Cara pakai: untuk setiap prinsip, baca "Inti", lalu jalankan pertanyaan "Periksa" terhadap UI dan kode. "Sinyal di kode" adalah hal yang bisa dicari dengan grep atau pemindaian sekilas, bukan bukti otomatis — selalu konfirmasi di UI. "Pola perbaikan" adalah arah solusi yang bisa langsung ditulis di laporan.

---

## 1. Visibility

**Inti:** semakin terlihat fungsi dan informasi, semakin pengguna tahu apa yang harus dilakukan. Yang tersembunyi harus ditebak atau diingat.

**Periksa:**

- Bisakah pengguna melihat aksi utama ("Tambah", "Lanjut", "Kirim") tanpa membuka menu tersembunyi, hover, atau gestur?
- Apakah navigasi dan pilihan penting memakai label teks yang terlihat, bukan hanya ikon?
- Apakah status saat ini terlihat: jumlah item, langkah ke berapa, mode yang aktif, ringkasan pilihan?
- Apakah ada informasi penting yang hanya muncul saat hover/fokus sehingga hilang di layar sentuh?
- Apakah label field tetap terlihat setelah pengguna mengetik (bukan hanya placeholder)?
- Apakah hierarki visual menempatkan hal terpenting paling menonjol (ukuran, kontras, posisi)?

**Sinyal di kode:**

- elemen penting dengan `display: none`, `visibility: hidden`, `opacity: 0`, `hidden`, atau `aria-hidden="true"` yang hanya dibuka oleh hover/gestur;
- seluruh navigasi utama terkubur di dialog/hamburger tanpa jalan pintas;
- tombol ikon tanpa teks terlihat dan tanpa `aria-label`;
- `placeholder` sebagai satu-satunya label;
- teks penting dengan kontras rendah (`color` dekat dengan latar).

**Pola perbaikan:**

- beri label teks pada aksi utama; tampilkan jumlah/status di dekat tombol;
- tampilkan label secara permanen (label di atas field; placeholder hanya contoh);
- untuk informasi hover-only, sediakan alternatif ketuk/fokus;
- pastikan aksi utama berada di area yang terlihat di layar kecil.

---

## 2. Feedback

**Inti:** setiap aksi harus diikuti informasi tentang apa yang terjadi. Tanpa feedback, pengguna ragu apakah kliknya berhasil lalu mengulang atau berhenti.

**Periksa:**

- Setelah aksi penting (tambah, hapus, kirim, salin, buka), apakah ada respons yang terlihat atau terdengar dalam waktu singkat?
- Apakah proses yang butuh waktu menampilkan status memproses (tombol berubah "Memproses…", indikator berlabel)?
- Apakah status dinamis (jumlah keranjang, pesan sukses/gagal) disampaikan ke pembaca layar (`role="status"`, `aria-live`)?
- Apakah ada status hover, aktif, fokus, dan nonaktif yang jelas?
- Apakah pesan penting hilang terlalu cepat (toast) atau hilang saat pengguna masih membutuhkannya?
- Apakah pengguna tahu langkah berikutnya setelah berhasil?

**Sinyal di kode:**

- handler async tanpa status pending; tombol tetap bisa diklik berkali-kali;
- `alert()` / `confirm()` bawaan browser untuk feedback penting;
- teks status diubah tanpa `aria-live` / `role="status"` / `role="alert"`;
- tidak ada `:hover`, `:focus-visible`, `:active`, `:disabled` di CSS;
- galat hanya ditandai warna merah tanpa pesan teks;
- setelah submit, layar tidak berubah dan tidak ada pesan.

**Pola perbaikan:**

- letakkan feedback sedekat mungkin dengan aksi (pesan di bawah field, status di dekat tombol);
- pakai `role="status"` + `aria-live="polite"` untuk info non-darurat, `role="alert"` untuk galat;
- nonaktifkan tombol saat memproses dan ganti labelnya;
- arahkan fokus ke pesan sukses/galat bila perlu;
- jangan andalkan warna saja — sertakan ikon atau teks.

---

## 3. Constraints

**Inti:** batasi aksi yang tidak valid pada saat yang tepat sehingga kesalahan tidak bisa terjadi.

**Periksa:**

- Mungkinkah pengguna mengirim data kosong atau tidak valid (nomor HP berisi huruf, jumlah negatif, melebihi batas)?
- Apakah pilihan yang tidak tersedia dinonaktifkan atau disembunyikan dengan alasan yang jelas?
- Apakah tipe input dan atribut pembatas dimanfaatkan (`type`, `inputmode`, `maxlength`, `min`, `max`, `pattern`, `required`)?
- Apakah aksi merusak (hapus, kosongkan, batalkan) memerlukan konfirmasi atau menyediakan undo?
- Apakah pilihan eksklusif memakai radio, bukan checkbox?
- Apakah tombol nonaktif benar-benar tidak bisa diklik, bukan hanya terlihat pudar?

**Sinyal di kode:**

- input angka/telepon/email memakai `type="text"` tanpa `inputmode`;
- `novalidate` tanpa validasi JS yang setara;
- batas jumlah hanya di UI, tidak dicek saat menambah/mengurangi;
- checkbox untuk pilihan yang saling eksklusif;
- `class="disabled"` tanpa atribut `disabled` atau `aria-disabled`;
- hapus item langsung tanpa konfirmasi/undo.

**Pola perbaikan:**

- gunakan constraint native lalu tambah validasi JS yang menjelaskan kesalahan dengan bahasa manusia;
- batasi stepper pada rentang sah (misalnya 1–20);
- nonaktifkan tombol tidak valid dengan `disabled` + alasan dekat tombol;
- minta konfirmasi atau sediakan undo untuk aksi merusak.

---

## 4. Consistency

**Inti:** hal yang sama berperilaku dan dinamai sama; pengguna tidak perlu belajar ulang. Konsisten di dalam aplikasi dan terhadap kebiasaan platform.

**Periksa:**

- Apakah aksi yang sama memakai kata yang sama di semua tempat ("Tambah" selalu "Tambah")?
- Apakah warna, bentuk, dan posisi komponen sejenis konsisten (tombol utama, tombol tutup, tautan, pesan galat)?
- Apakah urutan langkah dan letak navigasi konsisten di semua halaman/panel?
- Apakah istilah teknis internal bocor ke antarmuka?
- Apakah konvensi platform diikuti (tautan berperilaku seperti tautan, Esc menutup dialog, logo kembali ke awal)?
- Apakah validasi dan pesan galat berperilaku sama di semua formulir?

**Sinyal di kode:**

- beberapa kelas tombol untuk aksi yang sama (`btn-primary`, `.cta`, `.green-btn`);
- label berbeda untuk aksi sama ("Tambah", "Tambahkan", "Beli", "Pilih");
- nilai warna/tipografi hard-code dan berbeda dari token;
- pola dialog berbeda-beda (satu memakai `<dialog>`, satu `div` overlay);
- format pesan galat berbeda antar formulir.

**Pola perbaikan:**

- tetapkan daftar istilah UI: satu aksi = satu kata kerja;
- pakai token dan komponen bersama untuk warna, tombol, dan dialog;
- ikuti konvensi platform; sediakan jalan keluar yang sama ("Kembali"/"Tutup") di setiap langkah.

---

## 5. Affordance

**Inti:** tampilan elemen memberi tahu cara memakainya. Yang bisa diklik harus terlihat bisa diklik; yang tidak bisa diklik jangan terlihat bisa diklik. Sering butuh *signifier* (petunjuk terlihat) agar affordance terbaca.

**Periksa:**

- Bisakah pengguna baru menebak apa yang bisa diklik hanya dari tampilannya?
- Apakah tombol terlihat seperti tombol, tautan dalam teks terlihat seperti tautan (garis bawah/warna), dan input terlihat bisa diisi?
- Apakah target sentuh cukup besar? Minimal 24×24 px CSS (WCAG 2.2 AA); disarankan ≥44×44 px untuk jempol dan lansia.
- Apakah ada petunjuk hover/tekanan/fokus yang jelas?
- Apakah ikon tanpa teks punya label (terlihat atau `aria-label`) dan bentuk yang lazim?
- Apakah kartu yang tidak bisa diklik tidak berperilaku seolah bisa diklik (misalnya terangkat saat hover)?

**Sinyal di kode:**

- `div`/`span` dengan `onclick` atau listener klik tanpa `role`, `tabindex`, dan penanganan keyboard;
- `<a>` tanpa `href`, atau dengan `href="#"` / `javascript:void(0)`;
- tombol berisi ikon tanpa teks dan tanpa `aria-label`;
- tidak ada `:focus-visible`; `outline: none` tanpa pengganti;
- `cursor: default` pada elemen yang bisa diklik, atau `cursor: pointer` pada yang tidak bisa;
- target sentuh sangat kecil (ukuran/padding < 24 px).

**Pola perbaikan:**

- gunakan elemen native: `<button>` untuk aksi, `<a href>` untuk navigasi;
- beri gaya yang membedakan tombol utama/sekunder/tautan dan status fokus yang jelas;
- tambahkan `aria-label` pada tombol ikon; jangan hanya mengandalkan ikon;
- perbesar area sentuh (tinggi/padding minimal 44 px untuk aksi utama).

---

## 6. Flexibility & Efficiency

**Inti:** pengguna baru bisa menyelesaikan tugas dengan mudah; pengguna berpengalaman bisa lebih cepat. Sediakan default, jalan pintas, dan penyesuaian tanpa mengorbankan kesederhanaan.

**Periksa:**

- Berapa langkah/ketukan dari niat sampai selesai? Adakah langkah yang bisa dihapus atau digabung?
- Apakah ada default yang masuk akal (opsi terpilih, pilihan tersering, data yang diingat)?
- Apakah pengguna mahir bisa mempercepat (ketik jumlah langsung, navigasi keyboard, lompat ke kategori, Enter untuk mengirim)?
- Apakah pengguna bisa kembali atau mengubah pilihan tanpa mengulang dari awal?
- Apakah daftar panjang bisa dipindai, dicari, atau difilter?
- Apakah alur utama terasa sama nyamannya di ponsel?

**Sinyal di kode:**

- wizard multi-langkah untuk tugas yang bisa selesai dalam satu formulir;
- radio tanpa pilihan default padahal ada yang paling umum;
- jumlah hanya bisa +/− tanpa input ketik;
- tidak ada dukungan keyboard (misalnya `Enter` di field tidak mengirim, tombol tidak bisa dijangkau Tab);
- data yang sama diketik ulang setiap kali;
- tidak ada anchor/lompatan ke bagian penting pada halaman panjang.

**Pola perbaikan:**

- pilih default yang paling aman/umum;
- biarkan pengguna mengetik jumlah langsung atau menekan tombol dengan cepat;
- tambahkan pintasan yang tidak mengganggu (lompat ke bagian, `Enter` untuk mengirim);
- ingat preferensi di penyimpanan lokal bila relevan dan aman, dengan pemberitahuan.

---

## 7. Error Prevention & Recovery

**Inti:** cegah kesalahan sebelum terjadi (slip dan mistake); bila terjadi, buat mudah dideteksi, dijelaskan dengan bahasa manusia, dan dipulihkan tanpa kehilangan pekerjaan.

**Periksa:**

- Apa yang terjadi bila pengguna salah ketik nomor, mengirim dua kali, menutup panel di tengah jalan, atau memuat ulang halaman?
- Apakah pesan galat menyebut apa yang salah, di mana, dan cara memperbaikinya — tanpa kode teknis dan tanpa menyalahkan?
- Apakah fokus berpindah ke galat pertama dan galat terhubung ke field (`aria-describedby`)?
- Apakah isian pengguna dipertahankan setelah galat atau saat kembali?
- Apakah aksi merusak punya konfirmasi atau undo?
- Apakah status kosong menjelaskan langkah berikutnya?

**Sinyal di kode:**

- `alert()` untuk validasi; pesan generik "Input tidak valid" / "Terjadi kesalahan";
- galat hanya mengubah warna border;
- `form.reset()` setelah galat; reload menghilangkan isian;
- tombol kirim tidak dinonaktifkan saat proses (risiko kirim ganda);
- tidak ada `aria-describedby` / `aria-invalid` pada field bermasalah;
- item terhapus langsung tanpa konfirmasi/undo.

**Pola perbaikan:**

- validasi sedini mungkin dan saat blur/submit; pesan spesifik dan memberi contoh;
- `aria-invalid="true"` + `aria-describedby` ke pesan galat; fokus ke galat pertama;
- pertahankan state (draft/localStorage) dan sediakan "Kembali ke pesanan";
- konfirmasi atau undo untuk aksi merusak.

---

## Prinsip pelengkap

### Mapping

**Inti:** hubungan kontrol dan efeknya harus jelas dan alami — secara spasial (dekat dengan yang dipengaruhi), temporal (efek segera), dan semantik (label/urutan sesuai).

**Periksa:** Apakah tombol +/− berada tepat di sebelah jumlah dan itemnya? Apakah urutan kontrol mengikuti urutan langkah? Apakah label/ikon menunjukkan efeknya? Apakah warna tidak dipakai sendirian untuk membedakan arti?

**Sinyal:** kontrol jauh dari objek yang dipengaruhi; beberapa tombol "Tambah" identik berjajar tanpa pengikat visual ke itemnya; slider tanpa label nilai; urutan field acak; toggle tanpa label aktif/nonaktif.

**Perbaikan:** kelompokkan kontrol dengan objeknya; beri label eksplisit; tampilkan nilai saat ini di dekat kontrol.

### Signifier

**Inti:** tanda yang bisa dipersepsi (teks, ikon, warna, bentuk, posisi) yang memberi tahu aksi apa yang mungkin. *Affordance* adalah kemampuan; *signifier* adalah petunjuk yang mengomunikasikannya.

**Periksa:** Apakah ada petunjuk terlihat untuk setiap aksi penting? Apakah ikon tanpa teks tetap bisa dipahami? Apakah placeholder bukan satu-satunya petunjuk? Apakah status terpilih/aktif terlihat?

**Sinyal:** tombol ikon tanpa tooltip/label; field hanya dengan placeholder; tab aktif tidak terlihat bedanya; tautan tidak dibedakan dari teks biasa.

**Perbaikan:** tambahkan teks/label; beri indikator status aktif; gunakan pola visual yang lazim.

### Conceptual Model

**Inti:** pengguna membentuk model mental tentang cara sistem bekerja; antarmuka harus mendukung model yang sederhana dan benar, serta memberi tahu aturan penting di awal.

**Periksa:** Apakah pengguna tahu apa yang terjadi setelah menekan tombol (misalnya "pesanan belum terkirim sampai dikirim lewat WhatsApp")? Apakah istilah dan alur cocok dengan cara pengguna berpikir tentang tugasnya? Apakah ada kejutan (langkah, biaya, efek) yang tidak dijelaskan?

**Sinyal:** aturan tersembunyi baru muncul di akhir; istilah sistem ("autentikasi", "sesi", "payload") di UI; metafora campur aduk; informasi penting (pembayaran di kasir, pesanan belum terkirim) tidak disebut sebelum pengguna berkomitmen.

**Perbaikan:** jelaskan aturan penting sebelum aksi; gunakan bahasa pengguna; konsisten dengan metafora; tampilkan ringkasan "apa yang terjadi berikutnya".

---

## Lensa pengguna awam & lansia (pendukung WCAG 2.2 AA)

**Inti:** hal-hal yang paling menentukan bagi pengguna baru dan lansia, di luar ketujuh prinsip inti.

**Periksa:**

- **Bahasa** — kalimat pendek, kata sehari-hari, jelaskan singkatan. Hindari "Submit", "Login", "Error 500".
- **Teks** — ukuran dasar ≥16 px; bisa di-zoom sampai 200% tanpa terpotong; kontras teks ≥4.5:1 (≥3:1 untuk teks besar ≥24 px atau ≥18.66 px bold); jangan andalkan warna saja.
- **Target sentuh** — ≥24×24 px CSS (WCAG 2.5.8 AA); disarankan ≥44×44 px untuk aksi utama; jarak antar target cukup.
- **Keyboard** — semua fungsi terjangkau Tab; fokus terlihat jelas; urutan fokus logis; tidak ada jebakan fokus; Esc menutup dialog.
- **Waktu & gerak** — tidak ada batas waktu yang memaksa; hormati `prefers-reduced-motion`; tidak ada animasi berulang tanpa henti.
- **Formulir** — label terlihat, `autocomplete` sesuai, pesan galat jelas, bantuan tersedia secara konsisten.
- **Halaman** — `<html lang="id">`; judul halaman deskriptif; `alt` pada gambar bermakna.

**Sinyal:** `user-scalable=no` atau `maximum-scale=1`; font-size sangat kecil; `outline: none`; `<div onclick>`; ikon tanpa label; teks abu-abu muda di atas krem.

**Perbaikan:** ikuti ambang di atas; uji dengan zoom 200%, keyboard saja, dan pembaca layar bila tersedia.

---

## Ambang cepat

| Hal | Ambang | Rujukan |
|---|---|---|
| Kontras teks normal | ≥ 4.5:1 | WCAG 1.4.3 AA |
| Kontras teks besar (≥24 px, atau ≥18.66 px bold) | ≥ 3:1 | WCAG 1.4.3 AA |
| Kontras komponen UI & fokus | ≥ 3:1 | WCAG 1.4.11 AA |
| Ukuran target sentuh | ≥ 24×24 px CSS (disarankan 44×44) | WCAG 2.5.8 AA |
| Zoom tanpa kehilangan konten | sampai 200% | WCAG 1.4.4 AA |
| Jarak spasi teks | bisa diubah tanpa terpotong | WCAG 1.4.12 AA |
| Bahasa halaman | `lang` sesuai | WCAG 3.1.1 A |
| Label field terlihat | selalu, bukan hanya placeholder | WCAG 3.3.2 A |
| Fokus keyboard | terlihat jelas | WCAG 2.4.7 AA |
| Gerak | hormati `prefers-reduced-motion` | WCAG 2.3.3 AAA (praktik baik) |

## Uji manual cepat (5 menit)

1. **Tutup layar, pakai Tab saja** — apakah semua yang perlu bisa dicapai dan fokus selalu terlihat?
2. **Zoom 200%** — apakah ada teks/tombol yang terpotong atau tumpang tindih?
3. **Pura-pura jadi kakek/nenek** — dalam 5 detik, tahukah kamu harus menekan apa? Paham semua istilahnya?
4. **Salah dengan sengaja** — kosongkan field wajib, ketik huruf di nomor telepon, klik kirim dua kali cepat, muat ulang di tengah formulir. Apakah jelas apa yang harus dilakukan dan apakah isianmu hilang?
5. **Layar sentuh** — apakah ada aksi penting yang hanya muncul saat hover atau targetnya terlalu kecil?
