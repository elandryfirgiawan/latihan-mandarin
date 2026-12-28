import Link from 'next/link';
import { DaftarLangkah } from '@/components/Jalur';
import { Sapaan } from '@/components/Sapaan';
import { dasar } from '@/lib/dasar';
import { langkahTingkat, semuaTingkat } from '@/lib/materi';

export default function Beranda() {
  return (
    <>
      <section className="pembuka">
        <div>
          <h1>Belajar Mandarin dari guratan pertama</h1>
          <p className="utama-teks">Mulai dari nol dalam bahasa Indonesia. Kenali bunyinya, tulis hurufnya, lalu kuasai kosakata HSK 1 sampai tingkat mahir. Gratis, tanpa akun.</p>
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

      {semuaTingkat.map((t, n) => (
        <section key={t.id} id={n === 0 ? 'hsk' : undefined}>
          <h2>{t.nama}</h2>
          <p>{n === 0 ? `HSK adalah ujian standar bahasa Mandarin. Level pertamanya berisi 300 kata, dibagi di sini menjadi ${t.pelajaran.length} pelajaran.` : t.pengantar}</p>
          <DaftarLangkah langkah={langkahTingkat(t).slice(0, 4)} />
          <p><Link href={`/${t.id}`}>Lihat {t.pelajaran.length} pelajaran {t.nama}</Link></p>
        </section>
      ))}

      <section>
        <h2>Bagian berikutnya</h2>
        <p>HSK 7–9 dibagi menjadi tiga bagian. Bagian 2 tentang masyarakat, ekonomi, dan ilmu pengetahuan, serta bagian 3 tentang kata abstrak dan idiom, belum tersedia dan akan ditambahkan bertahap. Anda bisa <Link href="/tentang#kontribusi">ikut menulis materinya</Link>.</p>
      </section>
    </>
  );
}
