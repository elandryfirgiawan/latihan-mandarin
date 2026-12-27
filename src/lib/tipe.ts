export type Kalimat = { hanzi: string; pinyin: string; arti: string };
export type Kata = { hanzi: string; pinyin: string; arti: string; contoh: Kalimat; audio?: string; tingkat?: string };
export type TataBahasa = { judul: string; pola: string; isi: string; contoh: Kalimat[] };
export type Pelajaran = { id: string; judul: string; ringkasan: string; tataBahasa: TataBahasa[]; kata: Kata[] };
