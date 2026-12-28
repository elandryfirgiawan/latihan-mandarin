import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { polos } from '../src/lib/cari.ts';
import { potong, urutanBenar } from '../src/lib/potong.ts';

const JUMLAH = { hsk1: 300, hsk2: 197, hsk3: 491, hsk4: 990, hsk5: 1579, hsk6: 1777, 'hsk7-9-1': 1843, 'hsk7-9-2': 1955, 'hsk7-9-3': 1764 };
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

test('setiap kalimat bisa dipecah menjadi kata untuk latihan menyusun', () => {
  const pecah = (hanzi, pinyin) => potong({ hanzi, pinyin, arti: '' })?.map((x) => x.hanzi).join(' ');
  assert.equal(pecah('你去哪儿？', 'Nǐ qù nǎr?'), '你 去 哪儿');
  assert.equal(pecah('儿子在西安。', "Érzi zài Xī'ān."), '儿子 在 西安');
  assert.equal(pecah('有一点儿冷，对吗？', 'Yǒu yīdiǎnr lěng, duì ma?'), '有 一点儿 冷 对 吗');
  assert.equal(pecah('我是学生。', 'Wǒ shì xué.'), undefined);

  for (const p of semuaPelajaran) {
    const kalimat = [...p.kata.map((k) => k.contoh), ...p.tataBahasa.flatMap((t) => t.contoh)];
    for (const k of kalimat) {
      const kata = potong(k);
      assert.ok(kata, `Jumlah suku pinyin tidak sama dengan jumlah Hanzi: ${k.hanzi} ${k.pinyin}`);
      // Batas kata harus jatuh tepat di setiap tanda baca, sehingga tidak ada pergeseran di tengah kalimat.
      const batas = new Set();
      kata.reduce((n, x) => (batas.add(n + x.hanzi.length), n + x.hanzi.length), 0);
      let n = 0;
      for (const bagian of k.hanzi.split(/[^\p{Script=Han}]+/u).filter(Boolean)) assert.ok(batas.has((n += bagian.length)), k.hanzi);
    }
    const cukup = kalimat.filter((k) => { const n = potong(k).length; return n >= 3 && n <= 10; });
    assert.ok(cukup.length >= 8, p.id);
  }
});

test('keterangan waktu boleh sebelum atau sesudah subjek', () => {
  assert.deepEqual(urutanBenar(['我', '明天', '去']), [['我', '明天', '去'], ['明天', '我', '去']]);
  assert.deepEqual(urutanBenar(['今天', '比', '昨天', '冷']), [['今天', '比', '昨天', '冷']]);
});

test('pinyin bisa dicari tanpa nada, spasi, dan tanda hubung', () => {
  assert.equal(polos('wǔyán-liùsè'), 'wuyanliuse');
  assert.equal(polos("nǚ'ér"), 'nuer');
  for (const k of semuaPelajaran.flatMap((p) => p.kata)) assert.match(polos(k.pinyin), /^[a-z]+(\/[a-z]+)*$/, k.hanzi);
});
