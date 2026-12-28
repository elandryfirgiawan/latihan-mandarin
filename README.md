# Latihan Mandarin

Website gratis dan open source untuk belajar bahasa Mandarin dari nol, dalam bahasa Indonesia.

## Isi

- **Dasar:** pinyin, empat nada dengan latihan tebak nada, dan guratan Hanzi.
- **HSK 1 sampai 6 serta HSK 7–9 bagian 1 dan 2:** 9.132 kata dalam 363 pelajaran, masing-masing dengan contoh kalimat, tata bahasa, kartu, latihan menulis, latihan menyimak dan menyusun kalimat, dan kuis.
- **Ulasan:** kartu diulang dengan jarak 1, 3, 7, 14, lalu 30 hari.

Progres disimpan di browser. Tidak ada akun dan tidak ada database.

## Menjalankan

Butuh Node.js 22.18 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # memeriksa kelengkapan materi
npm run typecheck
npm run build
```

## Struktur

- `content/` materi pelajaran, satu folder per tingkat dan satu file JSON per pelajaran. HSK 7–9 dibagi menjadi beberapa bagian, yaitu `content/hsk7-9-1/` dan `content/hsk7-9-2/`
- `public/audio/` rekaman suara
- `public/hanzi/` data guratan
- `src/` halaman dan komponen Next.js

Ingin memperbaiki atau menambah materi? Baca [CONTRIBUTING.md](CONTRIBUTING.md).

## Sumber dan lisensi

Kode situs ini berlisensi [MIT](LICENSE). Bahan berikut mengikuti lisensinya masing-masing:

| Bahan | Sumber | Lisensi |
| --- | --- | --- |
| `public/audio/` | [Audio-CMN](https://github.com/hugolpz/audio-cmn/), 2015, Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Hanya nama file yang diubah. | CC BY-SA 4.0 |
| `public/hanzi/` | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) lewat [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data), dari font Arphic Technology | [Arphic Public License](public/hanzi/ARPHICPL.TXT) |
| Animasi guratan | [Hanzi Writer](https://hanziwriter.org/) | MIT |
| Daftar kata HSK | [hsk3.1-syllabus](https://github.com/leonsilicon/hsk3.1-syllabus), dicocokkan dengan [hsk30](https://github.com/harukicoder/hsk30) | MIT |

Arti, contoh kalimat, dan penjelasan tata bahasa ditulis dengan bantuan AI dan belum diperiksa penutur asli. Koreksi sangat diterima.
