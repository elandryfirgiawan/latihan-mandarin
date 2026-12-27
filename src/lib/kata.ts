'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Kata } from './tipe';

let janji: Promise<Kata[]> | null = null;
const ambil = () =>
  (janji ??= fetch('/kata.json')
    .then((r) => (r.ok ? (r.json() as Promise<Kata[]>) : Promise.reject(new Error(String(r.status)))))
    .catch((e) => {
      janji = null; // Supaya percobaan berikutnya mengunduh ulang.
      throw e;
    }));

/** Memuat daftar semua kata setelah halaman tampil. */
export function useSemuaKata(perlu = true) {
  const [kata, setKata] = useState<Kata[] | null>(null);
  const [gagal, setGagal] = useState(false);
  const muat = useCallback(() => {
    setGagal(false);
    ambil().then(setKata, () => setGagal(true));
  }, []);
  useEffect(() => {
    if (perlu) muat();
  }, [perlu, muat]);
  return { kata, gagal, muat };
}
