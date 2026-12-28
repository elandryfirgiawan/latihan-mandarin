'use client';
import { useEffect, useRef, useState } from 'react';
import type { Kalimat, Kata } from '@/lib/tipe';
import { acak } from '@/lib/acak';
import { kalimatRancu, kataRancu, pilihan } from '@/lib/soal';
import { bacakan, putar, suaraMandarin } from '@/lib/suara';
import { HasilLatihan, JUMLAH_SOAL } from './HasilLatihan';

type Butir = { hanzi: string; pinyin: string; arti: string; audio?: string };
type Soal = { benar: Butir; pilihan: Butir[] };

const soalKalimat = (k: Kalimat[]): Soal[] => acak(k).slice(0, JUMLAH_SOAL).map((b) => ({ benar: b, pilihan: pilihan(b, k, kalimatRancu) }));
const soalKata = (k: Kata[]): Soal[] => acak(k.filter((x) => x.audio)).slice(0, JUMLAH_SOAL).map((b) => ({ benar: b, pilihan: pilihan(b, k, kataRancu) }));

export function Simak({ kalimat, kata, kembali }: { kalimat: Kalimat[]; kata: Kata[]; kembali: () => void }) {
  // Tanpa suara Mandarin di perangkat, kalimat tidak bisa dibacakan. Rekaman kata selalu bisa diputar.
  const [pakaiKalimat] = useState(() => Boolean(suaraMandarin()));
  const buat = () => (pakaiKalimat ? soalKalimat(kalimat) : soalKata(kata));
  const [soal, setSoal] = useState(buat);
  const [i, setI] = useState(0);
  const [jawab, setJawab] = useState<Butir | null>(null);
  const [benar, setBenar] = useState(0);
  const lanjut = useRef<HTMLButtonElement>(null);
  const s = soal[i];

  const main = (laju?: number) => (pakaiKalimat ? bacakan(s.benar.hanzi, laju) : putar(s.benar.audio, s.benar.hanzi));
  useEffect(() => { if (s) main(); }, [s]);
  useEffect(() => { if (jawab) lanjut.current?.focus(); }, [jawab]);

  if (!s) {
    return (
      <HasilLatihan
        judul={`${benar} dari ${soal.length} jawaban benar`}
        isi={benar === soal.length ? 'Semua terdengar jelas.' : 'Putar lagi contoh kalimat di tab Kata, lalu coba latihan baru.'}
        ulangi={() => { setSoal(buat()); setI(0); setBenar(0); }}
        kembali={kembali}
      />
    );
  }

  const pilih = (b: Butir) => {
    if (jawab) return;
    setJawab(b);
    if (b === s.benar) setBenar((n) => n + 1);
  };

  return (
    <div className="panel kuis">
      <p className="kecil">Soal {i + 1} dari {soal.length}</p>
      {!pakaiKalimat && <p className="kecil">Perangkat ini belum punya suara Mandarin untuk membacakan kalimat, jadi latihan ini memakai rekaman kata.</p>}
      <p>{pakaiKalimat ? 'Apa arti kalimat yang Anda dengar?' : 'Apa arti kata yang Anda dengar?'}</p>
      <div className="aksi putar">
        <button type="button" className="tombol kecil" onClick={() => main()}>Putar lagi</button>
        {pakaiKalimat && <button type="button" className="tombol kecil" onClick={() => main(0.5)}>Putar pelan</button>}
      </div>
      <div className="pilihan satu">
        {s.pilihan.map((b) => (
          <button key={b.hanzi} type="button" disabled={!!jawab} onClick={() => pilih(b)} className={!jawab ? '' : b === s.benar ? 'benar' : b === jawab ? 'salah' : ''}>{b.arti}</button>
        ))}
      </div>
      <div className="umpan" role="status">
        {jawab && (
          <>
            <p><strong>{jawab === s.benar ? 'Benar.' : 'Belum tepat.'}</strong> Yang Anda dengar:</p>
            <p className="hanzi" lang="zh-CN">{s.benar.hanzi}</p>
            <p className="pinyin">{s.benar.pinyin}</p>
          </>
        )}
      </div>
      {jawab && <div className="aksi"><button ref={lanjut} type="button" className="tombol utama" onClick={() => { setJawab(null); setI(i + 1); }}>{i + 1 === soal.length ? 'Lihat hasil' : 'Soal berikutnya'}</button></div>}
    </div>
  );
}
