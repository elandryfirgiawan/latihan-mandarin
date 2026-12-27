'use client';
import { useEffect, useRef, useState } from 'react';
import type { Kalimat } from '@/lib/tipe';
import { acak } from '@/lib/acak';
import { potong, urutanBenar, type Potongan } from '@/lib/potong';
import { bacakan, suaraMandarin } from '@/lib/suara';
import { HasilLatihan, JUMLAH_SOAL } from './HasilLatihan';
import { TombolSuara } from './Suara';

type Soal = { kalimat: Kalimat; ubin: Potongan[]; kunci: string[][] };

const teks = (u: Potongan[]) => u.map((x) => x.hanzi).join(' ');

function buatSoal(kalimat: Kalimat[]): Soal[] {
  return acak(kalimat)
    .flatMap((k) => {
      const kata = potong(k);
      // Dua kata terlalu mudah, dan lebih dari sepuluh terlalu penuh untuk layar ponsel.
      if (!kata || kata.length < 3 || kata.length > 10) return [];
      let ubin = acak(kata);
      while (teks(ubin) === teks(kata)) ubin = acak(kata);
      return [{ kalimat: k, ubin, kunci: urutanBenar(kata.map((x) => x.hanzi)) }];
    })
    .slice(0, JUMLAH_SOAL);
}

export function Susun({ kalimat, kembali }: { kalimat: Kalimat[]; kembali: () => void }) {
  const [soal, setSoal] = useState(() => buatSoal(kalimat));
  const [i, setI] = useState(0);
  const [susunan, setSusunan] = useState<number[]>([]); // Nomor ubin, sesuai urutan yang dipilih.
  const [pesan, setPesan] = useState('');
  const [selesai, setSelesai] = useState(false);
  const [dibantu, setDibantu] = useState(false);
  const [sekaliBenar, setSekaliBenar] = useState(0);
  const [pinyin, setPinyin] = useState(false);
  const [adaSuara] = useState(() => Boolean(suaraMandarin()));
  const lanjut = useRef<HTMLButtonElement>(null);
  const bank = useRef<HTMLDivElement>(null);
  const s = soal[i];

  useEffect(() => { if (selesai) lanjut.current?.focus(); }, [selesai]);

  const siapkan = (n: number) => { setI(n); setSusunan([]); setPesan(''); setSelesai(false); setDibantu(false); };

  if (!s) {
    return (
      <HasilLatihan
        judul={`${sekaliBenar} dari ${soal.length} kalimat langsung benar`}
        isi="Yang dihitung adalah kalimat yang benar pada percobaan pertama."
        ulangi={() => { setSoal(buatSoal(kalimat)); setSekaliBenar(0); siapkan(0); }}
        kembali={kembali}
      />
    );
  }

  const ubah = (n: number) => {
    setPesan('');
    setSusunan((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]));
  };
  const periksa = () => {
    const sisa = s.ubin.length - susunan.length;
    if (sisa) return setPesan(`Masih ada ${sisa} kata yang belum dipakai.`);
    const kata = susunan.map((n) => s.ubin[n].hanzi);
    // Berapa kata pertama yang sudah cocok, menurut urutan benar yang paling mendekati.
    const cocok = Math.max(...s.kunci.map((k) => { const x = k.findIndex((h, n) => h !== kata[n]); return x < 0 ? k.length : x; }));
    if (cocok === kata.length) {
      if (!dibantu) setSekaliBenar((n) => n + 1);
      setPesan(dibantu ? 'Sekarang sudah benar.' : 'Benar.');
      return setSelesai(true);
    }
    setDibantu(true);
    setSusunan(susunan.slice(0, cocok));
    setPesan(cocok ? `Belum tepat, tetapi ${cocok} kata pertama sudah benar. Lanjutkan dari sana.` : 'Belum tepat. Coba mulai dengan kata lain.');
  };
  const lihatJawaban = () => {
    const bebas = s.ubin.map((_, n) => n);
    setSusunan(s.kunci[0].map((h) => bebas.splice(bebas.findIndex((n) => s.ubin[n].hanzi === h), 1)[0]));
    setDibantu(true);
    setPesan('Ini susunan yang benar.');
    setSelesai(true);
  };
  const isi = (u: Potongan) => <><span lang="zh-CN">{u.hanzi}</span>{pinyin && <span className="pinyin">{u.pinyin.toLowerCase()}</span>}</>;

  return (
    <div className="panel kuis">
      <p className="kecil">Kalimat {i + 1} dari {soal.length}</p>
      <p>Susun kalimat yang berarti:</p>
      <p className="tanya">{s.kalimat.arti}</p>
      <div className="ubin jawaban" role="group" aria-label="Susunan Anda">
        {susunan.map((n) => (
          <button
            key={n}
            type="button"
            disabled={selesai}
            className={selesai ? 'benar' : ''}
            onClick={() => { ubah(n); (bank.current?.children[n] as HTMLElement | undefined)?.focus(); }}
          >
            {isi(s.ubin[n])}
          </button>
        ))}
      </div>
      {!selesai && (
        <div className="ubin" role="group" aria-label="Pilihan kata" ref={bank}>
          {s.ubin.map((u, n) => <button key={n} type="button" aria-pressed={susunan.includes(n)} onClick={() => ubah(n)}>{isi(u)}</button>)}
        </div>
      )}
      <div className="umpan" role="status">
        {pesan && <p>{selesai ? <strong>{pesan}</strong> : pesan}</p>}
        {selesai && (
          <>
            <p className="hanzi" lang="zh-CN">{s.kalimat.hanzi} <TombolSuara teks={s.kalimat.hanzi} kalimat /></p>
            <p className="pinyin">{s.kalimat.pinyin}</p>
          </>
        )}
      </div>
      <div className="aksi">
        {selesai ? (
          <button ref={lanjut} type="button" className="tombol utama" onClick={() => siapkan(i + 1)}>{i + 1 === soal.length ? 'Lihat hasil' : 'Kalimat berikutnya'}</button>
        ) : (
          <>
            <button type="button" className="tombol utama" onClick={periksa}>Periksa</button>
            <button type="button" className="tombol" aria-pressed={pinyin} onClick={() => setPinyin(!pinyin)}>{pinyin ? 'Sembunyikan pinyin' : 'Tampilkan pinyin'}</button>
            {adaSuara && <button type="button" className="tombol" onClick={() => bacakan(s.kalimat.hanzi)}>Dengarkan</button>}
            <button type="button" className="tautan" onClick={lihatJawaban}>Lihat jawaban</button>
          </>
        )}
      </div>
    </div>
  );
}
