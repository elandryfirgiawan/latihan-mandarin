import type { Metadata } from 'next';
import { CariKata } from '@/components/CariKata';
import { semuaKata } from '@/lib/materi';

export const metadata: Metadata = { title: 'Daftar kata', description: 'Cari kata HSK 1 sampai HSK 4 dengan Hanzi, pinyin, atau arti Indonesia.' };

export default function HalamanKata() {
  return (<><h1>Daftar kata</h1><CariKata kata={semuaKata} /></>);
}
