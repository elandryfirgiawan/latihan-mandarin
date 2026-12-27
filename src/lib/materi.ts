import fs from 'node:fs';
import path from 'node:path';
import type { Pelajaran } from './tipe';

const folder = path.join(process.cwd(), 'content', 'hsk1');

/** Semua pelajaran HSK 1, urut sesuai nomor di nama file. Hanya untuk komponen server. */
export const pelajaran: Pelajaran[] = fs
  .readdirSync(folder)
  .filter((f) => f.endsWith('.json'))
  .sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(folder, f), 'utf8')));

export const semuaKata = pelajaran.flatMap((p) => p.kata.map((k) => ({ ...k, pelajaran: p.id })));
