/** Bentuk polos untuk pencarian: tanpa nada, spasi, apostrof, dan tanda hubung. */
export const polos = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s'’-]/g, '');
