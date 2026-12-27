'use client';
import { useSyncExternalStore } from 'react';

// Progres disimpan hanya di browser pengguna. Tidak ada akun dan tidak ada data yang dikirim.
const KUNCI = 'latihan-mandarin:v1';
const HARI = 86_400_000;
/** Jarak ulasan per kotak, dalam hari. Makin sering diingat, makin jarang diulang. */
const JEDA = [0, 1, 3, 7, 14, 30];

type Kartu = { kotak: number; jatuhTempo: number };
export type Progres = { kartu: Record<string, Kartu>; kuis: Record<string, number>; dasar: Record<string, boolean> };

const KOSONG: Progres = { kartu: {}, kuis: {}, dasar: {} };
let cache: Progres | null = null;
let bisaSimpan = true;
const pendengar = new Set<() => void>();

function baca(): Progres {
  if (cache) return cache;
  try {
    cache = { ...KOSONG, ...JSON.parse(localStorage.getItem(KUNCI) ?? '{}') };
  } catch {
    cache = KOSONG;
  }
  return cache!;
}

/** Baca ulang dari penyimpanan sebelum menulis, supaya progres dari tab lain tidak tertimpa. */
function terbaru(): Progres {
  if (bisaSimpan) cache = null;
  return baca();
}

function simpan(p: Progres) {
  cache = p;
  try {
    localStorage.setItem(KUNCI, JSON.stringify(p));
    bisaSimpan = true;
  } catch {
    bisaSimpan = false;
    // Mode privat atau penyimpanan penuh: progres tetap berlaku sampai halaman ditutup.
  }
  pendengar.forEach((f) => f());
}

function langganan(f: () => void) {
  const dariTabLain = (e: StorageEvent) => {
    if (e.key === KUNCI) {
      cache = null;
      f();
    }
  };
  pendengar.add(f);
  window.addEventListener('storage', dariTabLain);
  return () => {
    pendengar.delete(f);
    window.removeEventListener('storage', dariTabLain);
  };
}

export const useProgres = () => useSyncExternalStore(langganan, baca, () => KOSONG);

export function nilaiKartu(hanzi: string, ingat: boolean) {
  const p = terbaru();
  const kotak = ingat ? Math.min((p.kartu[hanzi]?.kotak ?? 0) + 1, JEDA.length - 1) : 0;
  simpan({ ...p, kartu: { ...p.kartu, [hanzi]: { kotak, jatuhTempo: Date.now() + JEDA[kotak] * HARI } } });
}

export function simpanKuis(id: string, persen: number) {
  const p = terbaru();
  simpan({ ...p, kuis: { ...p.kuis, [id]: Math.max(persen, p.kuis[id] ?? 0) } });
}

export function tandaiDasar(id: string, selesai: boolean) {
  const p = terbaru();
  simpan({ ...p, dasar: { ...p.dasar, [id]: selesai } });
}

export const hapusProgres = () => simpan(KOSONG);
export const LULUS = 80;
