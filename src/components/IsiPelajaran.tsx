'use client';
import { useState } from 'react';
import type { Pelajaran } from '@/lib/tipe';
import { DaftarKata } from './DaftarKata';
import { Guratan } from './Guratan';
import { Kuis } from './Kuis';
import { SesiKartu } from './Kartu';
import { LatihKalimat } from './LatihKalimat';
import { TombolSuara } from './Suara';

const TAB = [['kata', 'Kata'], ['kartu', 'Kartu'], ['tulis', 'Tulis'], ['kalimat', 'Kalimat'], ['kuis', 'Kuis']] as const;
type Tab = (typeof TAB)[number][0];

export function IsiPelajaran({ p }: { p: Pelajaran }) {
  const [tab, setTab] = useState<Tab>('kata');
  const huruf = [...new Set(p.kata.flatMap((k) => [...k.hanzi]))];
  const [pilih, setPilih] = useState(huruf[0]);

  return (
    <>
      <div className="tab" role="group" aria-label="Cara belajar">
        {TAB.map(([id, nama]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{nama}</button>
        ))}
      </div>

      {tab === 'kata' && (
        <>
          <DaftarKata kata={p.kata} />
          <section className="tata">
            <h2>Tata bahasa</h2>
            {p.tataBahasa.map((t) => (
              <article key={t.judul} className="panel">
                <h3>{t.judul}</h3>
                <p className="pola">{t.pola}</p>
                <p>{t.isi}</p>
                {t.contoh.map((c) => (
                  <div key={c.hanzi} className="contoh">
                    <p className="hanzi" lang="zh-CN">{c.hanzi} <TombolSuara teks={c.hanzi} kalimat /></p>
                    <p className="pinyin">{c.pinyin}</p>
                    <p>{c.arti}</p>
                  </div>
                ))}
              </article>
            ))}
          </section>
        </>
      )}
      {tab === 'kartu' && <SesiKartu kata={p.kata} selesai={<button type="button" className="tombol utama" onClick={() => setTab('kuis')}>Lanjut ke kuis</button>} />}
      {tab === 'tulis' && (
        <div className="tulis">
          <Guratan huruf={pilih} latihan />
          <div className="huruf" role="group" aria-label="Pilih huruf">
            {huruf.map((h) => <button key={h} type="button" lang="zh-CN" aria-pressed={h === pilih} onClick={() => setPilih(h)}>{h}</button>)}
          </div>
        </div>
      )}
      {tab === 'kalimat' && <LatihKalimat p={p} />}
      {tab === 'kuis' && <Kuis id={p.id} kata={p.kata} />}
    </>
  );
}
