# 7norman

Skill untuk [OpenCode](https://opencode.ai) yang membantu mengaudit, menilai, dan membangun antarmuka web atau aplikasi memakai **7 prinsip desain Don Norman**.

Tujuannya: siapa pun — termasuk pengguna baru dan kakek-nenek — bisa memahami apa yang bisa dilakukan, apa yang sedang terjadi, dan apa yang harus dilakukan berikutnya.

## Prinsip yang dicakup

| 7 prinsip inti | Pelengkap |
|---|---|
| Visibility | Mapping |
| Feedback | Signifier |
| Constraints | Conceptual Model |
| Consistency | Lensa pengguna awam & lansia (pendukung WCAG 2.2 AA) |
| Affordance | |
| Flexibility & Efficiency | |
| Error Prevention & Recovery | |

## Isi repo

```text
7norman/
├── SKILL.md                 # alur kerja skill
├── references/
│   ├── prinsip.md           # daftar periksa rinci per prinsip, sinyal di kode, ambang WCAG
│   └── laporan.md           # kerangka laporan audit + rubrik status
└── scripts/
    └── scan.mjs             # pemindai statis HTML/CSS (Node.js, tanpa dependensi)
```

## Instalasi

Salin folder `7norman/` ke salah satu lokasi yang dibaca OpenCode:

- **Proyek**: `.opencode/skills/7norman/` (hanya berlaku di proyek itu)
- **Global**: `~/.config/opencode/skills/7norman/` (berlaku di semua proyek)

Dari akar proyek:

```powershell
git clone https://github.com/zatulakmam/7norman.git
New-Item -ItemType Directory -Force .opencode\skills | Out-Null
Copy-Item -Recurse 7norman\7norman .opencode\skills\7norman
```

```sh
# macOS / Linux
git clone https://github.com/zatulakmam/7norman.git
mkdir -p .opencode/skills
cp -r 7norman/7norman .opencode/skills/7norman
```

OpenCode membaca skill secara otomatis tanpa perlu restart.

## Pemakaian

Panggil dengan `@7norman`, misalnya:

```text
@7norman audit halaman menu situs ini
```

Atau minta biasa — "review UX halaman ini pakai 7 prinsip Norman" — skill akan muncul lewat deskripsinya.

Skill ini punya dua mode:

- **Audit / review** — laporan temuan berbukti (`file:baris`, dampak, perbaikan, tingkat keparahan) plus tabel status per prinsip.
- **Bangun / ubah UI** — prinsip dipakai sebagai panduan saat menulis atau mengubah tampilan, lalu diverifikasi ulang.

## Pemindai bantu

```sh
node 7norman/scripts/scan.mjs <berkas-atau-folder> [--json]
```

Contoh: `node 7norman/scripts/scan.mjs .`

Pemindai menandai sinyal mekanis di HTML/CSS — label, `alt`, nama aksesibel tombol, zoom, `outline` fokus, `onclick` pada elemen non-interaktif, `tabindex` positif, ukuran font di bawah 12px — lalu memetakannya ke prinsip. Ini **bukan** audit lengkap: sebagian besar prinsip Norman hanya terlihat saat UI dibaca dan dipakai. Butuh Node.js 18+; tanpa dependensi.
