import type { Metadata } from 'next';
import { Ulasan } from '@/components/Ulasan';
import { semuaKata } from '@/lib/materi';

export const metadata: Metadata = { title: 'Ulasan', description: 'Ulangi kata yang sudah dipelajari tepat sebelum terlupa.' };

export default function HalamanUlasan() {
  return (
    <>
      <h1>Ulasan</h1>
      <p className="utama-teks">Kata yang Anda ingat muncul makin jarang: setelah 1, 3, 7, 14, lalu 30 hari. Kata yang lupa diulang lebih cepat.</p>
      <Ulasan total={semuaKata.length} />
    </>
  );
}
