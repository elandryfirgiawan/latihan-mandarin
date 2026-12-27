import type { Langkah } from '@/components/Jalur';

export const dasar: Langkah[] = [
  { id: 'pinyin', href: '/dasar/pinyin', judul: 'Pinyin', ringkasan: 'Membaca bunyi Mandarin dengan huruf Latin', dasar: true },
  { id: 'nada', href: '/dasar/nada', judul: 'Empat nada', ringkasan: 'Bunyi sama, nada berbeda, arti berbeda', dasar: true },
  { id: 'hanzi', href: '/dasar/hanzi', judul: 'Guratan Hanzi', ringkasan: 'Menulis huruf dengan urutan yang benar', dasar: true },
];
