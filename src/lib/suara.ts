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

/** Suara Mandarin milik perangkat, jika ada. */
export function suaraMandarin() {
  if (!('speechSynthesis' in window)) return undefined;
  const suara = speechSynthesis.getVoices();
  return suara.find((s) => /^(zh[-_]CN|zh[-_]Hans|cmn)/i.test(s.lang)) ?? suara.find((s) => /^zh[-_]TW/i.test(s.lang));
}

/** Membacakan teks dengan suara Mandarin milik perangkat. */
export function bacakan(teks: string, laju = 0.8) {
  berhenti();
  if (!('speechSynthesis' in window)) return beriTahu('Browser ini tidak bisa membacakan teks.');
  const mandarin = suaraMandarin();
  if (speechSynthesis.getVoices().length > 0 && !mandarin) {
    return beriTahu('Perangkat ini belum punya suara Mandarin. Tambahkan bahasa Mandarin di pengaturan suara perangkat.');
  }
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = 'zh-CN';
  if (mandarin) u.voice = mandarin;
  u.rate = laju;
  u.onerror = (e) => {
    // Dibatalkan karena suara lain diputar bukanlah kegagalan.
    if (e.error !== 'interrupted' && e.error !== 'canceled') beriTahu('Kalimat tidak bisa dibacakan. Periksa koneksi internet atau pengaturan suara perangkat Anda.');
  };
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
