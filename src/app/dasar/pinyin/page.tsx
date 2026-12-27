import type { Metadata } from 'next';
import { TandaiSelesai } from '@/components/Jalur';
import { Suku } from '@/components/Suara';

export const metadata: Metadata = { title: 'Pinyin', description: 'Cara membaca pinyin untuk penutur bahasa Indonesia, dengan rekaman suara.' };

// [ejaan, file audio, petunjuk]
const AWAL: [string, [string, string, string][]][] = [
  ['Bibir dan gigi', [['b', 'bo1', 'seperti p pada “pagi”, tanpa embusan'], ['p', 'po1', 'p dengan embusan udara kuat'], ['m', 'mo1', 'sama dengan m'], ['f', 'fo1', 'sama dengan f']]],
  ['Ujung lidah', [['d', 'de1', 'seperti t pada “tali”, tanpa embusan'], ['t', 'te1', 't dengan embusan kuat'], ['n', 'ne1', 'sama dengan n'], ['l', 'le1', 'sama dengan l']]],
  ['Pangkal lidah', [['g', 'ge1', 'seperti k pada “kaki”, tanpa embusan'], ['k', 'ke1', 'k dengan embusan kuat'], ['h', 'he1', 'seperti kh yang ringan']]],
  ['Lidah datar, bibir tersenyum', [['j', 'ji1', 'seperti c pada “cari”, tanpa embusan'], ['q', 'qi1', 'c dengan embusan kuat'], ['x', 'xi1', 'antara s dan sy']]],
  ['Lidah melengkung ke atas', [['zh', 'zhi1', 'seperti c, tetapi ujung lidah ditarik ke belakang'], ['ch', 'chi1', 'zh dengan embusan kuat'], ['sh', 'shi1', 'seperti sy, tetapi lidah melengkung'], ['r', 'ri4', 'lidah melengkung dan bergetar halus, bukan r yang digetarkan']]],
  ['Desis di belakang gigi', [['z', 'zi1', 'seperti ts, tanpa embusan'], ['c', 'ci1', 'ts dengan embusan kuat'], ['s', 'si1', 'sama dengan s']]],
];
const AKHIR: [string, string, [string, string][]][] = [
  ['Dasar', '“e” dibunyikan di belakang mulut, mirip e pada “emas” dengan bibir tidak bulat. “ei” seperti pada “survei”.', [['a', 'a1'], ['o', 'o1'], ['e', 'e4'], ['ai', 'ai4'], ['ei', 'ei1'], ['ao', 'ao4'], ['ou', 'ou1'], ['an', 'an1'], ['en', 'en1'], ['ang', 'ang1'], ['eng', 'eng1'], ['er', 'er4']]],
  ['Diawali bunyi i', 'Tanpa konsonan di depan, i ditulis y. “yan” dan “-ian” dibaca “yen”, bukan “yan”.', [['yi', 'yi1'], ['ya', 'ya1'], ['ye', 'ye4'], ['yao', 'yao4'], ['you', 'you1'], ['yan', 'yan1'], ['yin', 'yin1'], ['yang', 'yang1'], ['ying', 'ying1'], ['yong', 'yong4']]],
  ['Diawali bunyi u', 'Tanpa konsonan di depan, u ditulis w. Setelah konsonan, wei, wen, dan you disingkat menjadi -ui, -un, dan -iu.', [['wu', 'wu1'], ['wa', 'wa1'], ['wo', 'wo4'], ['wai', 'wai4'], ['wei', 'wei1'], ['wan', 'wan1'], ['wen', 'wen1'], ['wang', 'wang1'], ['weng', 'weng1']]],
  ['Diawali bunyi ü', 'Ucapkan i, lalu bulatkan bibir seperti mengucapkan u tanpa menggerakkan lidah.', [['yu', 'yu1'], ['yue', 'yue4'], ['yuan', 'yuan1'], ['yun', 'yun1']]],
];

export default function Pinyin() {
  return (
    <div className="bacaan">
      <p className="remah">Dasar 1</p>
      <h1>Pinyin</h1>
      <p className="utama-teks">Pinyin menulis bunyi Mandarin dengan huruf Latin. Hurufnya terlihat akrab, tetapi beberapa dibaca berbeda dari bahasa Indonesia. Tekan setiap suku kata untuk mendengarnya.</p>

      <h2>Satu suku kata, tiga bagian</h2>
      <p>Hampir setiap Hanzi dibaca satu suku kata. Suku kata terdiri dari bunyi awal, bunyi akhir, dan nada.</p>
      <p className="urai"><Suku audio="hao3" label="hǎo">hǎo</Suku> <span>= h (awal) + ao (akhir) + nada 3</span></p>

      <h2>Bunyi awal</h2>
      <p>Kunci terpentingnya adalah embusan udara. Letakkan tangan di depan mulut: saat mengucapkan p, t, k, q, ch, dan c, udaranya harus terasa. Saat mengucapkan b, d, g, j, zh, dan z, tidak.</p>
      {AWAL.map(([nama, isi]) => (
        <section key={nama}>
          <h3>{nama}</h3>
          <ul className="bunyi-awal">
            {isi.map(([e, a, t]) => <li key={e}><Suku audio={a} label={e}>{e}</Suku><span>{t}</span></li>)}
          </ul>
        </section>
      ))}

      <h2>Bunyi akhir</h2>
      {AKHIR.map(([nama, ket, isi]) => (
        <section key={nama}>
          <h3>{nama}</h3>
          <p>{ket}</p>
          <div className="deret">{isi.map(([e, a]) => <Suku key={e} audio={a} label={e}>{e}</Suku>)}</div>
        </section>
      ))}

      <h2>Tiga jebakan ejaan</h2>
      <ul>
        <li><strong>i setelah zh, ch, sh, r, z, c, s</strong> bukan bunyi i. Tahan saja bunyi konsonannya: <Suku audio="shi4" label="shì">shì</Suku> <Suku audio="si4" label="sì">sì</Suku></li>
        <li><strong>u setelah j, q, x, y</strong> selalu dibaca ü: <Suku audio="xue2" label="xué">xué</Suku> <Suku audio="qu4" label="qù">qù</Suku></li>
        <li><strong>Tanda nada</strong> diletakkan pada a atau e jika ada, lalu o pada “ou”. Selain itu, pada vokal terakhir: hǎo, xiè, gǒu, guì.</li>
      </ul>
      <TandaiSelesai id="pinyin" href="/dasar/nada" berikut="Berikutnya: Empat nada" />
    </div>
  );
}
