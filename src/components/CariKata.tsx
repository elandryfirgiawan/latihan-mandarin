'use client';
import { useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { DaftarKata } from './DaftarKata';

const polos = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s']/g, '');

// Hanya sebagian kata yang digambar sekaligus supaya halaman tetap ringan.
const LANGKAH = 50;

export function CariKata({ kata }: { kata: Kata[] }) {
  const [q, setQ] = useState('');
  const [tingkat, setTingkat] = useState('');
  const [batas, setBatas] = useState(LANGKAH);
  const c = polos(q);
  const daftarTingkat = [...new Set(kata.map((k) => k.tingkat!))];
  const sumber = tingkat ? kata.filter((k) => k.tingkat === tingkat) : kata;
  const hasil = c ? sumber.filter((k) => k.hanzi.includes(q.trim()) || polos(k.pinyin).includes(c) || polos(k.arti).includes(c)) : sumber;
  return (
    <>
      <label className="cari">Cari dengan Hanzi, pinyin tanpa nada, atau arti Indonesia
        <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setBatas(LANGKAH); }} placeholder="Contoh: pengyou atau teman" />
      </label>
      <div className="saring" role="group" aria-label="Tingkat">
        {['', ...daftarTingkat].map((t) => <button key={t} type="button" className="tombol kecil" aria-pressed={t === tingkat} onClick={() => { setTingkat(t); setBatas(LANGKAH); }}>{t || 'Semua'}</button>)}
      </div>
      <p className="kecil" role="status">{hasil.length} kata</p>
      {hasil.length ? <DaftarKata kata={hasil.slice(0, batas)} /> : <p>Tidak ada kata yang cocok. Coba kata lain, tingkat lain, atau periksa ejaannya.</p>}
      {hasil.length > batas && <div className="aksi"><button type="button" className="tombol" onClick={() => setBatas(batas + LANGKAH)}>Tampilkan {Math.min(LANGKAH, hasil.length - batas)} kata lagi</button></div>}
    </>
  );
}
