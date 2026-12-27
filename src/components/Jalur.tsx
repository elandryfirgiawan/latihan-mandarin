'use client';
import Link from 'next/link';
import { LULUS, tandaiDasar, useProgres } from '@/lib/progres';

export type Langkah = { id: string; href: string; judul: string; ringkasan: string; dasar?: boolean };

export function DaftarLangkah({ langkah }: { langkah: Langkah[] }) {
  const p = useProgres();
  return (
    <ol className="jalur">
      {langkah.map((l, i) => {
        const nilai = p.kuis[l.id];
        const selesai = l.dasar ? p.dasar[l.id] : nilai >= LULUS;
        return (
          <li key={l.id} className={selesai ? 'selesai' : ''}>
            <Link href={l.href}>
              <span className="nomor" aria-hidden="true">{selesai ? '✓' : i + 1}</span>
              <span>
                <strong>{l.judul}</strong>
                <span className="ringkas">{l.ringkasan}</span>
              </span>
              <span className="keadaan">{selesai ? 'Selesai' : nilai !== undefined ? `Nilai ${nilai}` : ''}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function TandaiSelesai({ id, href, berikut }: { id: string; href: string; berikut: string }) {
  const selesai = useProgres().dasar[id];
  return (
    <div className="aksi penutup">
      <button type="button" className="tombol" aria-pressed={!!selesai} onClick={() => tandaiDasar(id, !selesai)}>{selesai ? '✓ Sudah dipelajari' : 'Tandai sudah dipelajari'}</button>
      <Link className="tombol utama" href={href}>{berikut}</Link>
    </div>
  );
}
