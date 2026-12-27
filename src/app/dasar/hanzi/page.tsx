import type { Metadata } from 'next';
import { Guratan } from '@/components/Guratan';
import { TandaiSelesai } from '@/components/Jalur';
import { LatihHuruf } from '@/components/LatihHuruf';

export const metadata: Metadata = { title: 'Guratan Hanzi', description: 'Guratan dasar, urutan menulis, dan komponen Hanzi, dengan animasi dan latihan menulis.' };

const DASAR = [['横', 'héng', 'mendatar, kiri ke kanan', '一'], ['竖', 'shù', 'tegak, atas ke bawah', '十'], ['撇', 'piě', 'miring ke kiri bawah', '人'], ['捺', 'nà', 'miring ke kanan bawah', '大'], ['点', 'diǎn', 'titik', '六'], ['提', 'tí', 'naik ke kanan atas', '打'], ['折', 'zhé', 'berbelok tanpa mengangkat pena', '口'], ['钩', 'gōu', 'kait kecil di ujung', '小']];
const ATURAN = [['三', 'Atas dulu, baru bawah'], ['八', 'Kiri dulu, baru kanan'], ['十', 'Mendatar dulu, baru tegak'], ['小', 'Tengah dulu, baru sisi kiri dan kanan'], ['月', 'Bingkai luar dulu, baru isinya'], ['国', 'Isi dulu, baru tutup bingkainya']];
const KOMPONEN = [['氵', 'air', '汉 没'], ['口', 'mulut', '吃 喝 唱 叫'], ['女', 'perempuan', '妈 姐 妹 她'], ['讠', 'ucapan', '说 话 语 读'], ['亻', 'orang', '你 他 们 住'], ['饣', 'makanan', '饭 饺']];
const LATIH = [['一', 'yī', 'satu'], ['二', 'èr', 'dua'], ['三', 'sān', 'tiga'], ['十', 'shí', 'sepuluh'], ['人', 'rén', 'orang'], ['大', 'dà', 'besar'], ['小', 'xiǎo', 'kecil'], ['口', 'kǒu', 'mulut'], ['日', 'rì', 'matahari; hari'], ['月', 'yuè', 'bulan'], ['水', 'shuǐ', 'air'], ['火', 'huǒ', 'api'], ['山', 'shān', 'gunung'], ['木', 'mù', 'kayu; pohon'], ['土', 'tǔ', 'tanah']].map(([h, p, arti]) => ({ h, p, arti }));

export default function Hanzi() {
  return (
    <div className="bacaan">
      <p className="remah">Dasar 3</p>
      <h1>Guratan Hanzi</h1>
      <p className="utama-teks">Setiap Hanzi tersusun dari guratan yang ditulis dengan urutan tetap. Urutan yang benar membuat huruf rapi, lebih mudah diingat, dan lebih mudah dikenali papan ketik tulisan tangan.</p>

      <h2>Delapan guratan dasar</h2>
      <ul className="bunyi-awal">
        {DASAR.map(([n, p, ket, c]) => <li key={n}><span className="hanzi suku" lang="zh-CN">{c}</span><span><strong>{p}</strong> <span lang="zh-CN">{n}</span>: {ket}</span></li>)}
      </ul>

      <h2>Enam aturan urutan</h2>
      <p>Tekan “Lihat urutan” untuk memutar animasinya.</p>
      <div className="aturan">
        {ATURAN.map(([c, ket]) => <figure key={c}><Guratan huruf={c} /><figcaption>{ket}</figcaption></figure>)}
      </div>

      <h2>Coba tulis sendiri</h2>
      <p>Gunakan jari di ponsel atau mouse di komputer. Petunjuk muncul setelah dua kali salah.</p>
      <LatihHuruf huruf={LATIH} />

      <h2>Komponen memberi petunjuk arti</h2>
      <p>Banyak Hanzi memuat komponen yang mengisyaratkan artinya. Mengenali enam komponen ini membantu Anda menebak kata baru.</p>
      <ul className="bunyi-awal">
        {KOMPONEN.map(([k, arti, c]) => <li key={k}><span className="hanzi suku" lang="zh-CN">{k}</span><span><strong>{arti}</strong>: <span className="hanzi" lang="zh-CN">{c}</span></span></li>)}
      </ul>
      <TandaiSelesai id="hanzi" href="/hsk1/salam" berikut="Berikutnya: Salam dan perkenalan" />
    </div>
  );
}
