import Link from 'next/link';
import { DaftarLangkah } from '@/components/Jalur';
import { Sapaan } from '@/components/Sapaan';
import { dasar } from '@/lib/dasar';
import { pelajaran } from '@/lib/materi';

export default function Beranda() {
  return (
    <>
      <section className="pembuka">
        <div>
          <h1>Belajar Mandarin dari guratan pertama</h1>
          <p className="utama-teks">Mulai dari nol dalam bahasa Indonesia. Kenali bunyinya, tulis hurufnya, lalu kuasai 300 kata HSK 1. Gratis, tanpa akun.</p>
          <div className="aksi">
            <Link className="tombol utama" href="/dasar/pinyin">Mulai dari pinyin</Link>
            <Link className="tombol" href="/hsk1">Langsung ke HSK 1</Link>
          </div>
        </div>
        <Sapaan />
      </section>

      <section id="dasar">
        <h2>Dasar</h2>
        <p>Tiga pelajaran ini membuat kosakata jauh lebih mudah dibaca dan diingat.</p>
        <DaftarLangkah langkah={dasar} />
      </section>

      <section>
        <h2>HSK 1</h2>
        <p>HSK adalah ujian standar bahasa Mandarin. Level pertamanya berisi 300 kata, dibagi di sini menjadi {pelajaran.length} pelajaran.</p>
        <DaftarLangkah langkah={pelajaran.slice(0, 4).map((p) => ({ id: p.id, href: `/hsk1/${p.id}`, judul: p.judul, ringkasan: p.ringkasan }))} />
        <p><Link href="/hsk1">Lihat semua pelajaran HSK 1</Link></p>
      </section>

      <section>
        <h2>Setelah HSK 1</h2>
        <p>Materi HSK 2 sampai 6, lalu 7–9 untuk tingkat mahir, belum tersedia dan akan ditambahkan bertahap. Anda bisa <Link href="/tentang#kontribusi">ikut menulis materinya</Link>.</p>
      </section>
    </>
  );
}
