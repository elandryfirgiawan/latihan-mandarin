import type { Metadata } from 'next';
import { CariKata } from '@/components/CariKata';
import { semuaKata } from '@/lib/materi';

export const metadata: Metadata = { title: 'Daftar kata HSK 1', description: 'Cari 300 kata HSK 1 dengan Hanzi, pinyin, atau arti Indonesia.' };

export default function HalamanKata() {
  return (<><h1>Daftar kata HSK 1</h1><CariKata kata={semuaKata} /></>);
}
