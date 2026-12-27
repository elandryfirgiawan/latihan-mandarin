import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import '@fontsource-variable/source-sans-3';
import './globals.css';
import { Pesan } from '@/components/Suara';

const deskripsi = 'Belajar bahasa Mandarin dari nol dalam bahasa Indonesia: pinyin, nada, menulis Hanzi, dan kosakata HSK 1 dan 2. Gratis dan open source.';
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title: { default: 'Latihan Mandarin: belajar bahasa Mandarin gratis', template: '%s | Latihan Mandarin' },
  description: deskripsi,
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Latihan Mandarin', description: deskripsi, images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7faf6' }, { media: '(prefers-color-scheme: dark)', color: '#101815' }] };

const REPO = 'https://github.com/elandryfirgiawan/latihan-mandarin';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a className="lompat" href="#isi">Langsung ke isi</a>
        <header className="kepala">
          <Link href="/" className="merek"><span lang="zh-CN" className="hanzi" aria-hidden="true">练</span> Latihan Mandarin</Link>
          <nav aria-label="Utama">
            <Link href="/#dasar">Dasar</Link>
            <Link href="/hsk1">HSK 1</Link>
            <Link href="/hsk2">HSK 2</Link>
            <Link href="/ulasan">Ulasan</Link>
            <Link href="/kata">Kata</Link>
          </nav>
        </header>
        <main id="isi">{children}</main>
        <footer className="kaki">
          <p>Gratis dan open source. <Link href="/tentang">Tentang dan sumber materi</Link></p>
          <p><a href={REPO}>Kode di GitHub</a></p>
        </footer>
        <Pesan />
      </body>
    </html>
  );
}
