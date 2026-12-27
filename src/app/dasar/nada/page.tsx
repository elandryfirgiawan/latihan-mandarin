import type { Metadata } from 'next';
import { TandaiSelesai } from '@/components/Jalur';
import { EmpatNada, TebakNada } from '@/components/Nada';
import { TombolSuara } from '@/components/Suara';

export const metadata: Metadata = { title: 'Empat nada', description: 'Kenali empat nada Mandarin dan nada netral, lalu latih telinga dengan tebak nada.' };

const Contoh = ({ hanzi, pinyin, arti }: { hanzi: string; pinyin: string; arti: string }) => (
  <p className="baris"><span className="hanzi" lang="zh-CN">{hanzi}</span> <TombolSuara teks={hanzi} kalimat /> <span className="pinyin">{pinyin}</span> <span>{arti}</span></p>
);

export default function Nada() {
  return (
    <div className="bacaan">
      <p className="remah">Dasar 2</p>
      <h1>Empat nada</h1>
      <p className="utama-teks">Dalam bahasa Mandarin, nada menentukan arti. Suku kata “ma” berarti ibu, rami, kuda, atau memarahi, tergantung nadanya.</p>
      <EmpatNada />
      <ul>
        <li><strong>Nada 1</strong> tinggi dan rata, seperti menahan satu not saat bernyanyi.</li>
        <li><strong>Nada 2</strong> naik, seperti saat bertanya “Hah?”.</li>
        <li><strong>Nada 3</strong> rendah. Di tengah kalimat biasanya hanya turun, tanpa naik lagi.</li>
        <li><strong>Nada 4</strong> turun tegas, seperti memberi perintah “Stop!”.</li>
      </ul>

      <h2>Tebak nada</h2>
      <TebakNada />

      <h2>Nada netral</h2>
      <p>Beberapa suku kata diucapkan pendek dan ringan, dan ditulis tanpa tanda nada.</p>
      <Contoh hanzi="妈妈" pinyin="māma" arti="ibu" />
      <Contoh hanzi="谢谢" pinyin="xièxie" arti="terima kasih" />

      <h2>Nada yang berubah</h2>
      <p>Ada tiga perubahan yang sering muncul. Untuk 不 dan 一, situs ini menulis nada yang benar-benar diucapkan.</p>
      <h3>Dua nada 3 berurutan</h3>
      <p>Yang pertama dibaca nada 2, tetapi tulisannya tetap nada 3.</p>
      <Contoh hanzi="你好" pinyin="nǐ hǎo → ní hǎo" arti="halo" />
      <h3>不 (bù, tidak)</h3>
      <p>Menjadi bú sebelum nada 4.</p>
      <Contoh hanzi="不是" pinyin="bú shì" arti="bukan" />
      <Contoh hanzi="不好" pinyin="bù hǎo" arti="tidak baik" />
      <h3>一 (yī, satu)</h3>
      <p>Menjadi yí sebelum nada 4, dan yì sebelum nada 1, 2, atau 3. Saat menghitung, menyebut urutan, atau menyebut tanggal, tetap yī.</p>
      <Contoh hanzi="一下" pinyin="yíxià" arti="sebentar" />
      <Contoh hanzi="一本书" pinyin="yì běn shū" arti="sebuah buku" />
      <TandaiSelesai id="nada" href="/dasar/hanzi" berikut="Berikutnya: Guratan Hanzi" />
    </div>
  );
}
