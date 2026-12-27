'use client';
import { useState } from 'react';
import { putar } from '@/lib/suara';
import { acak } from '@/lib/acak';

const GARIS = ['M6 8H58', 'M6 32L58 8', 'M6 24C18 42 32 42 38 32L58 14', 'M6 6L58 40'];
const NAMA = ['Datar tinggi', 'Naik', 'Turun lalu naik', 'Turun tajam'];
const TANDA: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù' };
const SUKU = 'ma ba da ta la shu tang mai yi wu yu fei hao guo qing shi zhi xue ren jia che fan nan mao xin wan'.split(' ');

/** Menaruh tanda nada: pada a atau e, lalu o, dan selain itu pada vokal terakhir. */
export function bertanda(suku: string, nada: number) {
  const v = /[ae]/.exec(suku)?.index ?? (suku.includes('o') ? suku.indexOf('o') : Math.max(...['i', 'u'].map((x) => suku.lastIndexOf(x))));
  return suku.slice(0, v) + TANDA[suku[v]][nada - 1] + suku.slice(v + 1);
}

export function Kontur({ nada }: { nada: number }) {
  return (
    <svg className={`kontur n${nada}`} viewBox="0 0 64 46" aria-hidden="true">
      <path className="skala" d="M0 6H64M0 40H64" />
      <path d={GARIS[nada - 1]} />
    </svg>
  );
}

const CONTOH = [['mā', 'ibu', '妈'], ['má', 'rami', '麻'], ['mǎ', 'kuda', '马'], ['mà', 'memarahi', '骂']];

export function EmpatNada() {
  return (
    <div className="nada">
      {CONTOH.map(([bunyi, arti, hanzi], i) => (
        <button key={bunyi} type="button" onClick={() => putar(`suku/ma${i + 1}`, bunyi)} aria-label={`Dengarkan nada ${i + 1}, ${bunyi}`}>
          <Kontur nada={i + 1} />
          <span className="pinyin besar">{bunyi}</span>
          <span><span className="hanzi" lang="zh-CN">{hanzi}</span> {arti}</span>
          <span className="kecil">Nada {i + 1}: {NAMA[i].toLowerCase()}</span>
        </button>
      ))}
    </div>
  );
}

type Soal = { suku: string; nada: number };
const soalBaru = (lama?: Soal): Soal => ({ suku: acak(SUKU.filter((s) => s !== lama?.suku))[0], nada: 1 + Math.floor(Math.random() * 4) });

export function TebakNada() {
  const [soal, setSoal] = useState<Soal | null>(null);
  const [jawab, setJawab] = useState(0);
  const [skor, setSkor] = useState({ benar: 0, total: 0 });

  const main = (s: Soal, n = s.nada) => putar(`suku/${s.suku}${n}`, s.suku);
  const berikut = () => {
    const s = soalBaru(soal ?? undefined);
    setSoal(s);
    setJawab(0);
    main(s);
  };
  const pilih = (n: number) => {
    if (!soal) return;
    if (jawab) return main(soal, n);
    setJawab(n);
    setSkor((k) => ({ benar: k.benar + (n === soal.nada ? 1 : 0), total: k.total + 1 }));
  };

  if (!soal) return <div className="panel tengah"><p>Dengarkan satu suku kata, lalu tebak nadanya.</p><div className="aksi"><button type="button" className="tombol utama" onClick={berikut}>Mulai latihan</button></div></div>;

  return (
    <div className="panel kuis">
      <p className="kecil">Benar {skor.benar} dari {skor.total}</p>
      <p className="tanya">{jawab ? bertanda(soal.suku, soal.nada) : soal.suku} <button type="button" className="tombol kecil" onClick={() => main(soal)}>Putar lagi</button></p>
      <div className="pilihan empat">
        {[1, 2, 3, 4].map((n) => (
          <button key={n} type="button" onClick={() => pilih(n)} aria-label={`Nada ${n}`} className={!jawab ? '' : n === soal.nada ? 'benar' : n === jawab ? 'salah' : ''}>
            <Kontur nada={n} />Nada {n}
          </button>
        ))}
      </div>
      <div className="umpan" role="status">{jawab > 0 && <p><strong>{jawab === soal.nada ? 'Benar.' : `Belum tepat, ini nada ${soal.nada}.`}</strong> Tekan nada lain untuk membandingkan bunyinya.</p>}</div>
      {jawab > 0 && <div className="aksi"><button type="button" className="tombol utama" onClick={berikut}>Suku kata berikutnya</button></div>}
    </div>
  );
}
