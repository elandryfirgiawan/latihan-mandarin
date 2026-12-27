'use client';
import { useState } from 'react';
import { Guratan } from './Guratan';
import { Kontur } from './Nada';
import { Suku } from './Suara';

const HURUF = [
  { huruf: '学', pinyin: 'xué', audio: 'xue2', nada: 2, arti: 'belajar' },
  { huruf: '好', pinyin: 'hǎo', audio: 'hao3', nada: 3, arti: 'baik' },
  { huruf: '家', pinyin: 'jiā', audio: 'jia1', nada: 1, arti: 'rumah' },
  { huruf: '爱', pinyin: 'ài', audio: 'ai4', nada: 4, arti: 'cinta' },
];

export function Sapaan() {
  const [i, setI] = useState(0);
  const h = HURUF[i];
  return (
    <div className="sapaan">
      <Guratan huruf={h.huruf} latihan otomatis />
      <Suku audio={h.audio} label={h.pinyin} className="bunyi">
        <Kontur nada={h.nada} />
        <span className="pinyin besar">{h.pinyin}</span>
        <span>{h.arti}</span>
      </Suku>
      <div className="huruf" role="group" aria-label="Pilih huruf">
        {HURUF.map((x, n) => <button key={x.huruf} type="button" lang="zh-CN" aria-pressed={n === i} onClick={() => setI(n)}>{x.huruf}</button>)}
      </div>
    </div>
  );
}
