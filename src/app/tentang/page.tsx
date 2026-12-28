import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Tentang dan sumber materi' };
const REPO = 'https://github.com/elandryfirgiawan/latihan-mandarin';

export default function Tentang() {
  return (
    <div className="bacaan">
      <h1>Tentang Latihan Mandarin</h1>
      <p className="utama-teks">Situs belajar Mandarin gratis untuk penutur bahasa Indonesia. Tidak ada akun, dan progres belajar hanya disimpan di browser Anda.</p>

      <h2>Mutu materi</h2>
      <p>Daftar kata dan pinyin mengikuti silabus HSK 3.0 terbitan 2025. Arti, contoh kalimat, dan penjelasan tata bahasa ditulis dengan bantuan AI dan belum diperiksa oleh penutur asli. Jika menemukan kesalahan, mohon <a href={`${REPO}/issues`}>laporkan di GitHub</a>.</p>

      <h2>Suara</h2>
      <p>Tombol suara pada kata dan suku kata memutar rekaman manusia jika tersedia. Contoh kalimat, dan kata yang belum punya rekaman, dibacakan oleh suara Mandarin di perangkat Anda. Jika perangkat belum punya suara Mandarin, latihan menyimak memakai rekaman kata.</p>

      <h2 id="kontribusi">Ikut berkontribusi</h2>
      <p>Materi disimpan sebagai file JSON yang mudah diedit. Perbaikan arti, contoh kalimat, dan materi HSK 7–9 bagian berikutnya sangat diterima. Panduannya ada di <a href={`${REPO}/blob/main/CONTRIBUTING.md`}>CONTRIBUTING.md</a>.</p>

      <h2>Sumber dan lisensi</h2>
      <ul>
        <li><strong>Rekaman suara:</strong> <a href="https://github.com/hugolpz/audio-cmn/">Audio-CMN</a> (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. Isi rekaman tidak diubah, hanya nama filenya.</li>
        <li><strong>Animasi guratan:</strong> <a href="https://hanziwriter.org/">Hanzi Writer</a> (MIT).</li>
        <li><strong>Data guratan:</strong> <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a>, dari font Arphic Technology, dengan <a href="/hanzi/ARPHICPL.TXT">Arphic Public License</a>.</li>
        <li><strong>Daftar kata HSK:</strong> <a href="https://github.com/leonsilicon/hsk3.1-syllabus">hsk3.1-syllabus</a> (MIT), dicocokkan dengan <a href="https://github.com/harukicoder/hsk30">hsk30</a> (MIT).</li>
        <li><strong>Huruf Latin:</strong> Source Sans 3 (SIL Open Font License).</li>
        <li><strong>Kode situs ini:</strong> MIT.</li>
      </ul>
    </div>
  );
}
