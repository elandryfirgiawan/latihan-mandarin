'use client';
import { useState } from 'react';
import type { Kata } from '@/lib/tipe';
import { DaftarKata } from './DaftarKata';

const polos = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s']/g, '');

export function CariKata({ kata }: { kata: Kata[] }) {
  const [q, setQ] = useState('');
  const c = polos(q);
  const hasil = c ? kata.filter((k) => k.hanzi.includes(q.trim()) || polos(k.pinyin).includes(c) || polos(k.arti).includes(c)) : kata;
  return (
    <>
      <label className="cari">Cari dengan Hanzi, pinyin tanpa nada, atau arti Indonesia
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Contoh: pengyou atau teman" />
      </label>
      <p className="kecil" role="status">{hasil.length} kata</p>
      {hasil.length ? <DaftarKata kata={hasil} /> : <p>Tidak ada kata HSK 1 yang cocok. Coba kata lain atau periksa ejaannya.</p>}
    </>
  );
}
