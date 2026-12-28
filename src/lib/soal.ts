import { acak } from './acak';
import type { Kalimat, Kata } from './tipe';

const artiInti = (k: Kata) => k.arti.replace(/\(.*?\)/g, '').split(/[;,]/).map((s) => s.trim());
/** Dua kata tidak boleh menjadi pilihan bersama jika artinya atau bunyinya sama. */
export const kataRancu = (a: Kata, b: Kata) => a.pinyin === b.pinyin || artiInti(a).some((x) => artiInti(b).includes(x));
export const kalimatRancu = (a: Kalimat, b: Kalimat) => a.arti === b.arti || a.pinyin === b.pinyin;

/** Jawaban benar dan tiga pengecoh, dalam urutan acak. */
export function pilihan<T>(benar: T, daftar: T[], rancu: (a: T, b: T) => boolean): T[] {
  const lain: T[] = [];
  for (const c of acak(daftar)) {
    if (lain.length === 3) break;
    if (c !== benar && !rancu(c, benar) && !lain.some((x) => rancu(x, c))) lain.push(c);
  }
  return acak([benar, ...lain]);
}
