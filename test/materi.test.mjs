import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const JUMLAH = { hsk1: 300, hsk2: 197, hsk3: 491, hsk4: 990, hsk5: 1579, hsk6: 1777 };
const baca = (id) => {
  const folder = new URL(`../content/${id}/`, import.meta.url);
  return fs.readdirSync(folder).sort().map((f) => JSON.parse(fs.readFileSync(new URL(f, folder), 'utf8')));
};
const tingkat = Object.keys(JUMLAH).map((id) => ({ id, pelajaran: baca(id) }));
const semuaPelajaran = tingkat.flatMap((t) => t.pelajaran);
const kata = semuaPelajaran.flatMap((p) => p.kata);
const ada = (p) => fs.existsSync(new URL(`../public/${p}`, import.meta.url));

test('jumlah kata sesuai, dan kata serta id pelajaran tidak berulang antar tingkat', () => {
  for (const t of tingkat) assert.equal(t.pelajaran.flatMap((p) => p.kata).length, JUMLAH[t.id], t.id);
  assert.equal(new Set(kata.map((k) => k.hanzi)).size, kata.length);
  // Progres disimpan per id, jadi id yang sama akan menimpa nilai pelajaran lain.
  assert.equal(new Set([...semuaPelajaran.map((p) => p.id), 'pinyin', 'nada', 'hanzi']).size, semuaPelajaran.length + 3);
});

test('setiap kata dan tata bahasa lengkap', () => {
  for (const k of kata) {
    for (const v of [k.pinyin, k.arti, k.contoh.hanzi, k.contoh.pinyin, k.contoh.arti]) assert.ok(v, k.hanzi);
    assert.ok(k.contoh.hanzi.includes(k.hanzi), k.hanzi);
  }
  for (const p of semuaPelajaran) assert.ok(p.tataBahasa.length && p.tataBahasa.every((t) => t.judul && t.pola && t.isi && t.contoh.length), p.id);
});

test('contoh kalimat hanya memakai huruf dari tingkat itu dan di bawahnya', () => {
  const kenal = new Set();
  for (const t of tingkat) {
    const isi = t.pelajaran.flatMap((p) => p.kata);
    for (const k of isi) for (const h of k.hanzi) kenal.add(h);
    for (const k of isi) for (const h of k.contoh.hanzi.match(/\p{Script=Han}/gu)) assert.ok(kenal.has(h), `${h} di ${k.contoh.hanzi}`);
  }
});

test('file suara dan data guratan tersedia', () => {
  for (const k of kata) {
    if (k.audio) assert.ok(ada(`audio/${k.audio}.mp3`), k.hanzi);
    for (const h of k.hanzi) assert.ok(ada(`hanzi/${h.codePointAt(0).toString(16)}.json`), h);
  }
});

test('setiap audio yang disebut di halaman tersedia', () => {
  const src = new URL('../src/', import.meta.url);
  for (const f of fs.readdirSync(src, { recursive: true }).filter((x) => x.endsWith('.tsx'))) {
    const isi = fs.readFileSync(new URL(f, src), 'utf8');
    for (const [, a] of isi.matchAll(/['"]([a-z]+[1-4])['"]/g)) if (!/^n[1-4]$/.test(a)) assert.ok(ada(`audio/suku/${a}.mp3`), `${a} di ${f}`);
  }
});
