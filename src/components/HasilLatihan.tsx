export const JUMLAH_SOAL = 8;

export function HasilLatihan({ judul, isi, ulangi, kembali }: { judul: string; isi: string; ulangi: () => void; kembali: () => void }) {
  return (
    <div className="panel tengah" role="status">
      <h3>{judul}</h3>
      <p>{isi} Latihan ini tidak mengubah nilai pelajaran.</p>
      <div className="aksi">
        <button type="button" className="tombol" onClick={kembali}>Pilih latihan lain</button>
        <button type="button" className="tombol utama" onClick={ulangi}>Latihan baru</button>
      </div>
    </div>
  );
}
