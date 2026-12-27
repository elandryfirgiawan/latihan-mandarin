import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

const folder = new URL('../content/hsk1/', import.meta.url);
const pelajaran = fs.readdirSync(folder).sort().map((f) => JSON.parse(fs.readFileSync(new URL(f, folder), 'utf8')));
const kata = pelajaran.flatMap((p) => p.kata);
const ada = (p) => fs.existsSync(new URL(`../public/${p}`, import.meta.url));

test('HSK 1 berisi 300 kata tanpa pengulangan', () => {
  assert.equal(kata.length, 300);
  assert.equal(new Set(kata.map((k) => k.hanzi)).size, 300);
  assert.equal(new Set(pelajaran.map((p) => p.id)).size, pelajaran.length);
});

test('setiap kata lengkap dan muncul di contoh kalimatnya', () => {
  for (const k of kata) {
    for (const v of [k.pinyin, k.arti, k.contoh.hanzi, k.contoh.pinyin, k.contoh.arti]) assert.ok(v, k.hanzi);
    assert.ok(k.contoh.hanzi.includes(k.hanzi), k.hanzi);
  }
});

test('contoh kalimat hanya memakai huruf dari daftar HSK 1', () => {
  const kenal = new Set(kata.flatMap((k) => [...k.hanzi]));
  for (const k of kata) for (const h of k.contoh.hanzi.match(/\p{Script=Han}/gu)) assert.ok(kenal.has(h), `${h} di ${k.contoh.hanzi}`);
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
