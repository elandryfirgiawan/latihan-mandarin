import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DaftarLangkah } from '@/components/Jalur';
import { langkahTingkat, semuaTingkat } from '@/lib/materi';

type Props = { params: Promise<{ tingkat: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => semuaTingkat.map((t) => ({ tingkat: t.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tingkat } = await params;
  const t = semuaTingkat.find((x) => x.id === tingkat);
  return { title: t?.nama, description: t?.pengantar };
}

export default async function HalamanTingkat({ params }: Props) {
  const { tingkat } = await params;
  const i = semuaTingkat.findIndex((x) => x.id === tingkat);
  if (i < 0) notFound();
  const t = semuaTingkat[i];
  const lanjut = semuaTingkat[i + 1];
  return (
    <>
      <h1>{t.nama}</h1>
      <p className="utama-teks">{t.pengantar}</p>
      <DaftarLangkah langkah={langkahTingkat(t)} />
      {lanjut && <p><Link href={`/${lanjut.id}`}>Lanjut ke {lanjut.nama}</Link></p>}
    </>
  );
}
