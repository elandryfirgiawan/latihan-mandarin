import type { Metadata } from 'next';
import { DaftarLangkah } from '@/components/Jalur';
import { pelajaran } from '@/lib/materi';

export const metadata: Metadata = { title: 'HSK 1', description: '300 kata HSK 1 dalam 16 pelajaran bertema, dengan arti Indonesia, contoh kalimat, dan kuis.' };

export default function Hsk1() {
  return (
    <>
      <h1>HSK 1</h1>
      <p className="utama-teks">300 kata pertama, sesuai silabus HSK 3.0 terbitan 2025. Kerjakan berurutan: baca katanya, latih dengan kartu, tulis hurufnya, lalu ikuti kuis.</p>
      <DaftarLangkah langkah={pelajaran.map((p) => ({ id: p.id, href: `/hsk1/${p.id}`, judul: p.judul, ringkasan: p.ringkasan }))} />
    </>
  );
}
