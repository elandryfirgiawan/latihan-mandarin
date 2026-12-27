'use client';
import { useEffect, useRef, useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { acak } from '@/lib/acak';
import { LULUS, simpanKuis } from '@/lib/progres';
import { putar } from '@/lib/suara';
import { TombolSuara } from './Suara';

type Jenis = 'arti' | 'hanzi' | 'dengar';
type Soal = { kata: Kata; jenis: Jenis; pilihan: Kata[] };
const JUMLAH = 10;

const artiInti = (k: Kata) => k.arti.replace(/\(.*?\)/g, '').split(/[;,]/).map((s) => s.trim());
/** Dua kata tidak boleh menjadi pilihan bersama jika artinya atau bunyinya sama. */
const rancu = (a: Kata, b: Kata) => a.pinyin === b.pinyin || artiInti(a).some((x) => artiInti(b).includes(x));

function buatSoal(kata: Kata[]): Soal[] {
  return acak(kata).slice(0, JUMLAH).map((k, i) => {
    // Soal mendengar hanya memakai kata yang punya rekaman, supaya selalu bisa dijawab.
    const jenis: Jenis = i % 3 === 2 && k.audio ? 'dengar' : i % 2 ? 'hanzi' : 'arti';
    const lain: Kata[] = [];
    for (const c of acak(kata)) {
      if (lain.length === 3) break;
      if (c !== k && !rancu(c, k) && !lain.some((x) => rancu(x, c))) lain.push(c);
    }
    return { kata: k, jenis, pilihan: acak([k, ...lain]) };
  });
}

export function Kuis({ id, kata }: { id: string; kata: Kata[] }) {
  const [soal, setSoal] = useState<Soal[]>([]);
  const [i, setI] = useState(0);
  const [jawab, setJawab] = useState<Kata | null>(null);
  const [benar, setBenar] = useState(0);
  const lanjut = useRef<HTMLButtonElement>(null);

  const s = soal[i];
  useEffect(() => { if (s?.jenis === 'dengar') putar(s.kata.audio, s.kata.hanzi); }, [s]);
  useEffect(() => { if (jawab) lanjut.current?.focus(); }, [jawab]);

  const mulai = () => { setSoal(buatSoal(kata)); setI(0); setBenar(0); setJawab(null); };

  if (!soal.length) {
    return (
      <div className="panel tengah">
        <h3>{JUMLAH} soal dari pelajaran ini</h3>
        <p>Nilai {LULUS} ke atas menandai pelajaran ini selesai. Beberapa soal memakai suara.</p>
        <div className="aksi"><button type="button" className="tombol utama" onClick={mulai}>Mulai kuis</button></div>
      </div>
    );
  }

  if (!s) {
    const persen = Math.round((benar / soal.length) * 100);
    return (
      <div className="panel tengah">
        <p className="nilai">{persen}</p>
        <h3>{persen >= LULUS ? 'Lulus! Pelajaran ini selesai.' : 'Belum lulus. Ulangi kartunya, lalu coba lagi.'}</h3>
        <p>{benar} dari {soal.length} jawaban benar.</p>
        <div className="aksi"><button type="button" className="tombol utama" onClick={mulai}>Kuis baru</button></div>
      </div>
    );
  }

  const pilih = (p: Kata) => {
    if (jawab) return;
    setJawab(p);
    if (p === s.kata) setBenar((n) => n + 1);
  };
  const berikut = () => {
    if (i + 1 === soal.length) simpanKuis(id, Math.round((benar / soal.length) * 100));
    setJawab(null);
    setI(i + 1);
  };

  return (
    <div className="panel kuis">
      <p className="kecil">Soal {i + 1} dari {soal.length}</p>
      {s.jenis === 'arti' && <><p>Apa arti kata ini?</p><p className="hanzi raksasa" lang="zh-CN">{s.kata.hanzi}</p></>}
      {s.jenis === 'hanzi' && <><p>Mana Hanzi untuk arti ini?</p><p className="tanya">{s.kata.arti}</p></>}
      {s.jenis === 'dengar' && <><p>Kata mana yang Anda dengar?</p><p className="tanya"><TombolSuara audio={s.kata.audio} teks="soal" /> Putar lagi</p></>}
      <div className="pilihan">
        {s.pilihan.map((p) => (
          <button
            key={p.hanzi}
            type="button"
            disabled={!!jawab}
            onClick={() => pilih(p)}
            className={!jawab ? '' : p === s.kata ? 'benar' : p === jawab ? 'salah' : ''}
          >
            {s.jenis === 'arti' ? p.arti : <span className="hanzi" lang="zh-CN">{p.hanzi}</span>}
          </button>
        ))}
      </div>
      <div className="umpan" role="status">
        {jawab && <p><strong>{jawab === s.kata ? 'Benar.' : 'Belum tepat.'}</strong> <span lang="zh-CN">{s.kata.hanzi}</span> ({s.kata.pinyin}) berarti {s.kata.arti}.</p>}
      </div>
      {jawab && <div className="aksi"><button ref={lanjut} type="button" className="tombol utama" onClick={berikut}>{i + 1 === soal.length ? 'Lihat nilai' : 'Soal berikutnya'}</button></div>}
    </div>
  );
}
