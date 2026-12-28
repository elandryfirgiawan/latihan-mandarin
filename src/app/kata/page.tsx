import type { Metadata } from 'next';
import { CariKata } from '@/components/CariKata';
import { semuaKata, semuaTingkat } from '@/lib/materi';

export const metadata: Metadata = { title: 'Daftar kata', description: 'Cari kata HSK 1 sampai HSK 7–9 dengan Hanzi, pinyin, atau arti Indonesia.' };

export default function HalamanKata() {
  return (<><h1>Daftar kata</h1><CariKata awal={semuaKata.slice(0, 50)} total={semuaKata.length} daftarTingkat={semuaTingkat.map((t) => t.nama)} /></>);
}
