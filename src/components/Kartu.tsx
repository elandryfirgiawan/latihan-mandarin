'use client';
import { useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { nilaiKartu } from '@/lib/progres';
import { acak } from '@/lib/acak';
import { TombolSuara } from './Suara';

/** Satu sesi flashcard. Kata yang lupa muncul lagi di akhir antrean. */
export function SesiKartu({ kata, selesai }: { kata: Kata[]; selesai?: React.ReactNode }) {
  const [antrean, setAntrean] = useState(() => acak(kata));
  const [buka, setBuka] = useState(false);
  const [ingatan, setIngatan] = useState(0);
  const k = antrean[0];

  if (!k) {
    return (
      <div className="panel tengah">
        <h3>Semua kartu selesai</h3>
        <p>Anda mengingat {ingatan} kata. Kata ini akan muncul lagi di halaman Ulasan saat waktunya diulang.</p>
        <div className="aksi">
          <button type="button" className="tombol" onClick={() => { setAntrean(acak(kata)); setIngatan(0); setBuka(false); }}>Ulangi kartu ini</button>
          {selesai}
        </div>
      </div>
    );
  }

  const nilai = (ingat: boolean) => {
    nilaiKartu(k.hanzi, ingat);
    setBuka(false);
    if (ingat) setIngatan((n) => n + 1);
    setAntrean(([a, ...sisa]) => (ingat ? sisa : [...sisa, a]));
  };

  return (
    <div className="panel kartu">
      <p className="kecil">{antrean.length} kartu tersisa</p>
      <p className="hanzi raksasa" lang="zh-CN">{k.hanzi}</p>
      {buka ? (
        <>
          <p className="pinyin besar">{k.pinyin} <TombolSuara audio={k.audio} teks={k.hanzi} /></p>
          <p className="arti">{k.arti}</p>
          <div className="contoh">
            <p className="hanzi" lang="zh-CN">{k.contoh.hanzi}</p>
            <p className="pinyin">{k.contoh.pinyin}</p>
            <p>{k.contoh.arti}</p>
          </div>
          <div className="aksi">
            <button type="button" className="tombol" onClick={() => nilai(false)}>Lupa</button>
            <button type="button" className="tombol utama" onClick={() => nilai(true)}>Ingat</button>
          </div>
        </>
      ) : (
        <>
          <p>Coba ingat bunyi dan artinya.</p>
          <div className="aksi"><button type="button" className="tombol utama" onClick={() => setBuka(true)}>Buka jawaban</button></div>
        </>
      )}
    </div>
  );
}
