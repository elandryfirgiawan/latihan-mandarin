'use client';
import { useEffect, useRef, useState } from 'react';
import type HanziWriter from 'hanzi-writer';

const Kisi = () => (
  <svg className="kisi" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M0 50H100M50 0V100M0 0L100 100M100 0L0 100" />
  </svg>
);

/** Satu huruf di kotak latihan. `latihan` menambahkan mode menulis sendiri. */
export function Guratan({ huruf, latihan = false, otomatis = false }: { huruf: string; latihan?: boolean; otomatis?: boolean }) {
  const wadah = useRef<HTMLDivElement>(null);
  const penulis = useRef<HanziWriter | null>(null);
  const [status, setStatus] = useState('');
  const [siap, setSiap] = useState(false);
  const [menulis, setMenulis] = useState(false);

  useEffect(() => {
    const el = wadah.current;
    if (!el) return;
    let batal = false;
    setSiap(false);
    setMenulis(false);
    setStatus('');
    import('hanzi-writer').then(({ default: HW }) => {
      if (batal) return;
      const gaya = getComputedStyle(el);
      const warna = (n: string) => gaya.getPropertyValue(n).trim();
      const ukuran = el.clientWidth;
      penulis.current = HW.create(el, huruf, {
        width: ukuran,
        height: ukuran,
        padding: ukuran * 0.07,
        strokeColor: warna('--tinta'),
        outlineColor: warna('--garis-tegas'),
        drawingColor: warna('--giok'),
        highlightColor: warna('--giok'),
        drawingWidth: ukuran / 14,
        delayBetweenStrokes: 220,
        charDataLoader: (c, selesai, gagal) => {
          fetch(`/hanzi/${c.codePointAt(0)!.toString(16)}.json`)
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then(selesai)
            .catch(gagal);
        },
        onLoadCharDataSuccess: () => {
          if (batal) return;
          setSiap(true);
          if (otomatis && !matchMedia('(prefers-reduced-motion: reduce)').matches) penulis.current?.animateCharacter();
        },
        onLoadCharDataError: () => !batal && setStatus('Data guratan tidak bisa dimuat. Coba buka ulang halaman ini.'),
      });
    });
    return () => {
      batal = true;
      penulis.current?.cancelQuiz();
      penulis.current = null;
      el.replaceChildren();
    };
  }, [huruf, otomatis]);

  const contohkan = () => {
    penulis.current?.cancelQuiz();
    penulis.current?.showCharacter();
    setMenulis(false);
    setStatus('');
    penulis.current?.animateCharacter();
  };
  const mulai = () => {
    setMenulis(true);
    setStatus('Tulis guratan pertama di dalam kotak.');
    penulis.current?.quiz({
      showHintAfterMisses: 2,
      onMistake: () => setStatus('Belum tepat. Coba lagi, petunjuk muncul setelah dua kali salah.'),
      onCorrectStroke: (d) => setStatus(d.strokesRemaining ? `Benar. Sisa ${d.strokesRemaining} guratan.` : ''),
      onComplete: (d) => {
        setMenulis(false);
        setStatus(d.totalMistakes ? `Selesai dengan ${d.totalMistakes} kesalahan.` : 'Selesai tanpa kesalahan!');
      },
    });
  };

  return (
    <div className="guratan">
      <div className={menulis ? 'kotak menulis' : 'kotak'}>
        <Kisi />
        <div ref={wadah} className="kanvas" role="img" aria-label={`Huruf ${huruf}`} />
      </div>
      <div className="aksi">
        <button type="button" className="tombol kecil" disabled={!siap} onClick={contohkan}>Lihat urutan</button>
        {latihan && <button type="button" className="tombol kecil utama" disabled={!siap} onClick={mulai}>{menulis ? 'Ulangi' : 'Tulis sendiri'}</button>}
      </div>
      {(latihan || status) && <p className="status" role="status">{status}</p>}
    </div>
  );
}
