'use client';
import { useState } from 'react';
import type { Pelajaran } from '@/lib/tipe';
import { Simak } from './Simak';
import { Susun } from './Susun';

export function LatihKalimat({ p }: { p: Pelajaran }) {
  const [latihan, setLatihan] = useState<'simak' | 'susun' | null>(null);
  const kalimat = [...p.kata.map((k) => k.contoh), ...p.tataBahasa.flatMap((t) => t.contoh)];
  const kembali = () => setLatihan(null);

  if (latihan === 'simak') return <Simak kalimat={kalimat} kata={p.kata} kembali={kembali} />;
  if (latihan === 'susun') return <Susun kalimat={kalimat} kembali={kembali} />;
  return (
    <>
      <div className="panel">
        <h3>Menyimak</h3>
        <p>Dengarkan kalimat tanpa melihat tulisannya, lalu pilih artinya.</p>
        <div className="aksi"><button type="button" className="tombol utama" onClick={() => setLatihan('simak')}>Mulai menyimak</button></div>
      </div>
      <div className="panel">
        <h3>Menyusun kalimat</h3>
        <p>Baca artinya, lalu urutkan kata-katanya menjadi kalimat Mandarin.</p>
        <div className="aksi"><button type="button" className="tombol utama" onClick={() => setLatihan('susun')}>Mulai menyusun</button></div>
      </div>
    </>
  );
}
