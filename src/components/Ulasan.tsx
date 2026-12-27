'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { hapusProgres, useProgres } from '@/lib/progres';
import { useSemuaKata } from '@/lib/kata';
import { GagalMuat } from './GagalMuat';
import { SesiKartu } from './Kartu';

export function Ulasan({ total }: { total: number }) {
  const { kartu } = useProgres();
  const adaTempo = Object.values(kartu).some((k) => k.jatuhTempo <= Date.now());
  const { kata, gagal, muat } = useSemuaKata(adaTempo);
  // Daftar dibekukan saat halaman dibuka supaya kartu tidak hilang di tengah sesi.
  const [tempo, setTempo] = useState<Kata[] | null>(null);
  const [siap, setSiap] = useState(false);
  const [yakin, setYakin] = useState(false);
  useEffect(() => setSiap(true), []); // Progres baru terbaca di browser, bukan di HTML statis.
  useEffect(() => {
    if (tempo === null && kata) setTempo(kata.filter((k) => kartu[k.hanzi] && kartu[k.hanzi].jatuhTempo <= Date.now()));
  }, [kartu, kata, tempo]);

  const dipelajari = Object.keys(kartu).length;
  const kuat = Object.values(kartu).filter((k) => k.kotak >= 3).length;
  if (!siap) return null;
  if (tempo === null && adaTempo) return gagal ? <GagalMuat ulang={muat} /> : <p role="status">Memuat kartu…</p>;

  return (
    <>
      <p>Anda sudah mempelajari {dipelajari} dari {total} kata, dan {kuat} di antaranya sudah kuat di ingatan.</p>
      {tempo?.length ? <SesiKartu kata={tempo} /> : (
        <div className="panel tengah">
          <h2>{dipelajari ? 'Tidak ada kartu untuk diulang sekarang' : 'Belum ada kata untuk diulang'}</h2>
          <p>{dipelajari ? 'Kembali lagi besok, atau pelajari kata baru.' : 'Buka satu pelajaran dan coba tab Kartu. Kata yang Anda pelajari akan muncul di sini.'}</p>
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
