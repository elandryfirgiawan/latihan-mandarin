import fs from 'node:fs';
import path from 'node:path';
import type { Langkah } from '@/components/Jalur';
import type { Pelajaran } from './tipe';

export type Tingkat = { id: string; nama: string; pengantar: string; pelajaran: Pelajaran[] };

const baca = (id: string): Pelajaran[] => {
  const folder = path.join(process.cwd(), 'content', id);
  return fs
    .readdirSync(folder)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8')));
};

/** Semua tingkat, urut dari yang termudah. Hanya untuk komponen server. */
export const semuaTingkat: Tingkat[] = [
  {
    id: 'hsk1',
    nama: 'HSK 1',
    pengantar: '300 kata pertama, sesuai silabus HSK 3.0 terbitan 2025. Kerjakan berurutan: baca katanya, latih dengan kartu, tulis hurufnya, latih kalimatnya, lalu ikuti kuis.',
  },
  {
    id: 'hsk2',
    nama: 'HSK 2',
    pengantar: '197 kata baru untuk bepergian, bercerita, dan menghubungkan kalimat. Contoh kalimatnya hanya memakai huruf dari HSK 1 dan HSK 2.',
  },
  {
    id: 'hsk3',
    nama: 'HSK 3',
    pengantar: '491 kata baru untuk kantor, sekolah, perasaan, dan pendapat, ditambah pola kalimat penting seperti 把 dan 被. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 3.',
  },
  {
    id: 'hsk4',
    nama: 'HSK 4',
    pengantar: '990 kata baru untuk membahas pekerjaan, sifat orang, lingkungan, dan pendapat, dengan kata hubung yang lebih kaya. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 4.',
  },
  {
    id: 'hsk5',
    nama: 'HSK 5',
    pengantar: '1.579 kata baru untuk berita, bisnis, ilmu pengetahuan, dan bahasa resmi, ditambah kata lama dengan arti atau bacaan baru. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 5.',
  },
  {
    id: 'hsk6',
    nama: 'HSK 6',
    pengantar: '1.777 kata baru untuk sejarah, hukum, ekonomi, sastra, dan tulisan resmi, dengan banyak kata yang artinya berdekatan. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 6.',
  },
  {
    id: 'hsk7-9-1',
    nama: 'HSK 7–9 bagian 1',
    pengantar: '1.843 kata pertama dari sekitar 5.600 kata tingkat mahir: tubuh, rumah, sifat orang, perasaan, alam, hobi, dan uang. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 6 dan bagian ini.',
  },
  {
    id: 'hsk7-9-2',
    nama: 'HSK 7–9 bagian 2',
    pengantar: '1.955 kata tentang hukum, pemerintahan, ekonomi, pekerjaan, ilmu pengetahuan, sejarah, media, dan sikap moral. Contoh kalimatnya hanya memakai huruf dari HSK 1 sampai HSK 6, bagian 1, dan bagian ini.',
  },
  {
    id: 'hsk7-9-3',
    nama: 'HSK 7–9 bagian 3',
    pengantar: '1.764 kata terakhir: kata hubung, kata abstrak, ungkapan percakapan, bahasa tulis, dan idiom empat huruf. Contoh kalimatnya memakai huruf dari seluruh silabus HSK.',
  },
].map((t) => ({ ...t, pelajaran: baca(t.id) }));

export const langkahTingkat = (t: Tingkat): Langkah[] =>
  t.pelajaran.map((p) => ({ id: p.id, href: `/${t.id}/${p.id}`, judul: p.judul, ringkasan: p.ringkasan }));

export const semuaKata = semuaTingkat.flatMap((t) => t.pelajaran.flatMap((p) => p.kata.map((k) => ({ ...k, tingkat: t.nama }))));
