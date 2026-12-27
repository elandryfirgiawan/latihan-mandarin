# Ikut berkontribusi

## Memperbaiki materi

Buka file pelajaran di `content/hsk1/`, `content/hsk2/`, `content/hsk3/`, `content/hsk4/`, `content/hsk5/`, atau `content/hsk6/`, ubah isinya, lalu kirim pull request. Setiap kata berbentuk seperti ini:

```json
{
  "hanzi": "老师",
  "pinyin": "lǎoshī",
  "arti": "guru",
  "contoh": { "hanzi": "她是汉语老师。", "pinyin": "Tā shì Hànyǔ lǎoshī.", "arti": "Dia guru bahasa Mandarin." },
  "audio": "kata/8001-5e08"
}
```

- Contoh kalimat harus memuat katanya dan hanya memakai huruf dari tingkat itu dan tingkat di bawahnya.
- Tulis perubahan nada 不 dan 一 sesuai pengucapannya, misalnya `bú shì` dan `yí gè`.
- Beri spasi di antara kata pada pinyin, misalnya `Wǒ shì xuéshēng`. Latihan menyusun kalimat memakai spasi ini untuk membagi kalimat menjadi kata.
- `audio` boleh dihapus. Tanpa rekaman, kata dibacakan oleh suara perangkat pengguna.
- Jalankan `npm test` sebelum mengirim.

Tidak bisa mengedit kode? Buka issue berisi kata yang salah dan perbaikannya.

## Menambah rekaman atau bahan lain

Hanya gunakan bahan yang lisensinya mengizinkan penyebaran ulang, dan cantumkan sumbernya di `README.md` dan halaman Tentang.
