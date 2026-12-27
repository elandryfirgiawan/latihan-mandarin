export function GagalMuat({ ulang }: { ulang: () => void }) {
  return (
    <div className="panel" role="alert">
      <p>Daftar kata belum berhasil dimuat. Periksa koneksi internet Anda.</p>
      <div className="aksi"><button type="button" className="tombol" onClick={ulang}>Coba lagi</button></div>
    </div>
  );
}
