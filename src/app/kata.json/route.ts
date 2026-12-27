import { semuaKata } from '@/lib/materi';

export const dynamic = 'force-static';

/** Semua kata sebagai satu file statis, supaya halaman tidak perlu memuatnya di dalam HTML. */
export const GET = () => Response.json(semuaKata);
