import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IsiPelajaran } from '@/components/IsiPelajaran';
import { semuaTingkat } from '@/lib/materi';

type Props = { params: Promise<{ tingkat: string; id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => semuaTingkat.flatMap((t) => t.pelajaran.map((p) => ({ tingkat: t.id, id: p.id })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tingkat, id } = await params;
  const p = semuaTingkat.find((t) => t.id === tingkat)?.pelajaran.find((x) => x.id === id);
  return { title: p?.judul, description: p?.ringkasan };
}

export default async function HalamanPelajaran({ params }: Props) {
  const { tingkat, id } = await params;
  const n = semuaTingkat.findIndex((t) => t.id === tingkat);
  const t = semuaTingkat[n];
  const i = t?.pelajaran.findIndex((x) => x.id === id) ?? -1;
  if (i < 0) notFound();
  const p = t.pelajaran[i];
  const lanjut = t.pelajaran[i + 1];
  const tingkatLanjut = semuaTingkat[n + 1];
  return (
    <>
      <p className="remah"><Link href={`/${t.id}`}>{t.nama}</Link> / Pelajaran {i + 1}</p>
      <h1>{p.judul}</h1>
      <p className="utama-teks">{p.ringkasan}</p>
      <IsiPelajaran key={p.id} p={p} />
      <div className="aksi penutup">
        {lanjut ? <Link className="tombol" href={`/${t.id}/${lanjut.id}`}>Berikutnya: {lanjut.judul}</Link>
          : tingkatLanjut ? <Link className="tombol" href={`/${tingkatLanjut.id}`}>Lanjut ke {tingkatLanjut.nama}</Link>
          : <Link className="tombol" href="/ulasan">Ulangi semua kata</Link>}
      </div>
    </>
  );
}
