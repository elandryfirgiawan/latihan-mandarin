import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IsiPelajaran } from '@/components/IsiPelajaran';
import { pelajaran } from '@/lib/materi';

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => pelajaran.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = pelajaran.find((x) => x.id === id);
  return { title: p?.judul, description: p?.ringkasan };
}

export default async function HalamanPelajaran({ params }: Props) {
  const { id } = await params;
  const i = pelajaran.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const p = pelajaran[i];
  const lanjut = pelajaran[i + 1];
  return (
    <>
      <p className="remah"><Link href="/hsk1">HSK 1</Link> / Pelajaran {i + 1}</p>
      <h1>{p.judul}</h1>
      <p className="utama-teks">{p.ringkasan}</p>
      <IsiPelajaran key={p.id} p={p} />
      <div className="aksi penutup">
        {lanjut ? <Link className="tombol" href={`/hsk1/${lanjut.id}`}>Berikutnya: {lanjut.judul}</Link> : <Link className="tombol" href="/ulasan">Ulangi semua kata</Link>}
      </div>
    </>
  );
}
