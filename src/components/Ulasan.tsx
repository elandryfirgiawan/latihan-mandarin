'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { hapusProgres, useProgres } from '@/lib/progres';
import { SesiKartu } from './Kartu';

export function Ulasan({ kata }: { kata: Kata[] }) {
  const { kartu } = useProgres();
  // Daftar dibekukan saat halaman dibuka supaya kartu tidak hilang di tengah sesi.
  const [tempo, setTempo] = useState<Kata[] | null>(null);
  const [yakin, setYakin] = useState(false);
  useEffect(() => {
    if (tempo === null) setTempo(kata.filter((k) => kartu[k.hanzi] && kartu[k.hanzi].jatuhTempo <= Date.now()));
  }, [kartu, kata, tempo]);

  const dipelajari = Object.keys(kartu).length;
  const kuat = Object.values(kartu).filter((k) => k.kotak >= 3).length;
  if (tempo === null) return null;

  return (
    <>
      <p>Anda sudah mempelajari {dipelajari} dari {kata.length} kata, dan {kuat} di antaranya sudah kuat di ingatan.</p>
      {tempo.length ? <SesiKartu kata={tempo} /> : (
        <div className="panel tengah">
          <h2>{dipelajari ? 'Tidak ada kartu untuk diulang sekarang' : 'Belum ada kata untuk diulang'}</h2>
          <p>{dipelajari ? 'Kembali lagi besok, atau pelajari kata baru.' : 'Buka satu pelajaran HSK 1 dan coba tab Kartu. Kata yang Anda pelajari akan muncul di sini.'}</p>
          <div className="aksi"><Link className="tombol utama" href="/hsk1">Buka HSK 1</Link></div>
        </div>
      )}
      {dipelajari > 0 && (
        <p className="kecil hapus">
          Progres disimpan di browser ini saja.{' '}
          {yakin ? (
            <><button type="button" className="tautan" onClick={() => { hapusProgres(); setTempo([]); setYakin(false); }}>Ya, hapus semua progres</button> <button type="button" className="tautan" onClick={() => setYakin(false)}>Batal</button></>
          ) : <button type="button" className="tautan" onClick={() => setYakin(true)}>Hapus progres</button>}
        </p>
      )}
    </>
  );
}
