import type { Kata } from '@/lib/tipe';
import { TombolSuara } from './Suara';

export function DaftarKata({ kata }: { kata: Kata[] }) {
  return (
    <ul className="daftar">
      {kata.map((k) => (
        <li key={k.hanzi}>
          <div className="lema">
            <span className="hanzi" lang="zh-CN">{k.hanzi}</span>
            <TombolSuara audio={k.audio} teks={k.hanzi} />
          </div>
          <div className="makna">
            <p><span className="pinyin">{k.pinyin}</span> <strong>{k.arti}</strong></p>
            <div className="kalimat">
              <p className="hanzi" lang="zh-CN">{k.contoh.hanzi} <TombolSuara teks={k.contoh.hanzi} kalimat /></p>
              <p className="pinyin">{k.contoh.pinyin}</p>
              <p>{k.contoh.arti}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
