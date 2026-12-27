'use client';

let aktif: HTMLAudioElement | null = null;

function beriTahu(pesan: string) {
  window.dispatchEvent(new CustomEvent('pesan', { detail: pesan }));
}

function berhenti() {
  aktif?.pause();
  aktif = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/** Membacakan teks dengan suara Mandarin milik perangkat. */
export function bacakan(teks: string) {
  berhenti();
  if (!('speechSynthesis' in window)) return beriTahu('Browser ini tidak bisa membacakan teks.');
  const suara = speechSynthesis.getVoices();
  const mandarin = suara.find((s) => /^(zh[-_]CN|zh[-_]Hans|cmn)/i.test(s.lang)) ?? suara.find((s) => /^zh[-_]TW/i.test(s.lang));
  if (suara.length > 0 && !mandarin) {
    return beriTahu('Perangkat ini belum punya suara Mandarin. Tambahkan bahasa Mandarin di pengaturan suara perangkat.');
  }
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = 'zh-CN';
  if (mandarin) u.voice = mandarin;
  u.rate = 0.8;
  speechSynthesis.speak(u);
}

/** Memutar rekaman jika ada. Jika tidak, teks dibacakan perangkat. */
export function putar(audio: string | undefined, teks: string) {
  if (!audio) return bacakan(teks);
  berhenti();
  aktif = new Audio(`/audio/${audio}.mp3`);
  aktif.play().catch((e: Error) => {
    if (e.name !== 'AbortError') beriTahu('Suara tidak bisa diputar. Periksa koneksi internet Anda.');
  });
}
