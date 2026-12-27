'use client';
import { useEffect, useState } from 'react';
import { bacakan, putar } from '@/lib/suara';

const Ikon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7.5v5h3l4 3.5v-12L6 7.5H3Z" fill="currentColor" />
    <path d="M13 7.2a4 4 0 0 1 0 5.6M15.5 4.8a7.4 7.4 0 0 1 0 10.4" />
  </svg>
);

export function TombolSuara({ audio, teks, kalimat }: { audio?: string; teks: string; kalimat?: boolean }) {
  return (
    <button type="button" className="suara" aria-label={`Dengarkan ${teks}`} onClick={() => (kalimat ? bacakan(teks) : putar(audio, teks))}>
      <Ikon />
    </button>
  );
}

/** Tombol dengan isi bebas yang memutar satu suku kata. */
export function Suku({ audio, className, children, label }: { audio: string; className?: string; children: React.ReactNode; label: string }) {
  return (
    <button type="button" className={className ?? 'suku'} aria-label={`Dengarkan ${label}`} onClick={() => putar(`suku/${audio}`, label)}>
      {children}
    </button>
  );
}

export function Pesan() {
  const [pesan, setPesan] = useState('');
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const f = (e: Event) => {
      setPesan((e as CustomEvent<string>).detail);
      clearTimeout(t);
      t = setTimeout(() => setPesan(''), 6000);
    };
    window.addEventListener('pesan', f);
    // Beberapa browser baru memuat daftar suara setelah diminta sekali.
    if ('speechSynthesis' in window) speechSynthesis.getVoices();
    return () => {
      clearTimeout(t);
      window.removeEventListener('pesan', f);
    };
  }, []);
  return <div role="status" className={pesan ? 'pesan tampil' : 'pesan'}>{pesan}</div>;
}
