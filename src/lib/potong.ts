import type { Kalimat } from './tipe';

export type Potongan = { hanzi: string; pinyin: string };

const TANDA_BACA = /[^\p{L}\p{M}\s'-]/gu;

/** Jumlah Hanzi yang diwakili satu kata pinyin, misalnya xuéshēng 2 dan nǎr 2 (哪儿). */
function hitungSuku(kata: string) {
  const polos = kata.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  // Suku di tengah kata yang diawali vokal selalu didahului apostrof, jadi satu deret vokal berarti satu suku.
  const suku = polos.match(/[aeiou]+/g)?.length ?? 1;
  // Akhiran 儿 ditulis r tanpa vokal, kecuali suku "er" itu sendiri.
  const akhiran = /(?<!^|['-])[aeioung]r(?![aeiou])/.test(polos) ? 1 : 0;
  return suku + akhiran;
}

/** Memecah kalimat menjadi kata, mengikuti spasi pada pinyinnya. Hasilnya null jika jumlah sukunya tidak cocok. */
export function potong(k: Kalimat): Potongan[] | null {
  const hanzi = k.hanzi.match(/\p{Script=Han}/gu) ?? [];
  let i = 0;
  const hasil = k.pinyin.replace(TANDA_BACA, ' ').trim().split(/\s+/).map((pinyin) => {
    const n = hitungSuku(pinyin);
    i += n;
    return { hanzi: hanzi.slice(i - n, i).join(''), pinyin };
  });
  return i === hanzi.length ? hasil : null;
}

/** Kata yang boleh berada sebelum atau sesudah subjek: 我明天去 sama benarnya dengan 明天我去. */
const LUWES = new Set('今天 明天 昨天 现在 早上 上午 中午 下午 晚上 周末 今年 明年 去年 以前 后来 最近 刚才 平时 有时 有时候 其实 也许'.split(' '));
const SUBJEK = new Set('我 你 您 他 她 我们 你们 他们 她们 咱们 大家'.split(' '));

/** Semua urutan yang diterima. Urutan pertama adalah kalimat contohnya. */
export function urutanBenar(kata: string[]): string[][] {
  const [a, b, ...sisa] = kata;
  const bisaTukar = (LUWES.has(a) && SUBJEK.has(b)) || (SUBJEK.has(a) && LUWES.has(b));
  return bisaTukar ? [kata, [b, a, ...sisa]] : [kata];
}
