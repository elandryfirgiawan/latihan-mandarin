'use client';
import { useState } from 'react';
import { Guratan } from './Guratan';

export function LatihHuruf({ huruf }: { huruf: { h: string; p: string; arti: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="tulis">
      <div>
        <Guratan huruf={huruf[i].h} latihan />
        <p className="tengah"><span className="pinyin">{huruf[i].p}</span> {huruf[i].arti}</p>
      </div>
      <div className="huruf" role="group" aria-label="Pilih huruf">
        {huruf.map((x, n) => <button key={x.h} type="button" lang="zh-CN" aria-pressed={n === i} onClick={() => setI(n)}>{x.h}</button>)}
      </div>
    </div>
  );
}
