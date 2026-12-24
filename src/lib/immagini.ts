// Regole comuni per le immagini responsive.
import type { ImageMetadata } from 'astro';

/** Attributo sizes per ogni contesto di impaginazione. */
export const SIZES = {
  /** Schede prodotto e famiglia, gallerie: tre colonne su desktop. */
  scheda: '(min-width: 64rem) 24rem, (min-width: 40rem) 46vw, 92vw',
  /** Schede prodotto in griglia a due colonne. */
  schedaLarga: '(min-width: 76rem) 37rem, (min-width: 40rem) 46vw, 92vw',
  /** Schede delle realizzazioni: quattro colonne su desktop. */
  lavoro: '(min-width: 64rem) 18rem, (min-width: 40rem) 46vw, 92vw',
  /** Lavoro in evidenza nella home: metà larghezza da tablet, tutta su mobile. */
  lavoroGrande: '(min-width: 76rem) 38rem, (min-width: 48rem) 50vw, 100vw',
  /** Mosaico delle realizzazioni: tre colonne su desktop, due su tablet, una su mobile. */
  mosaico: '(min-width: 64rem) 24rem, (min-width: 48rem) 31vw, (min-width: 40rem) 45vw, 92vw',
  /** Foto di apertura affiancata al testo. */
  meta: '(min-width: 64rem) 50vw, 100vw',
  copertina: '(min-width: 64rem) 36rem, 100vw',
  dettaglio: '(min-width: 64rem) 46rem, 100vw',
  colonna: '(min-width: 64rem) 36rem, 92vw',
} as const;

/**
 * Larghezze da generare per una foto mostrata nelle sue proporzioni: mai più grandi
 * dell'originale; se l'originale è più piccolo dell'ultima larghezza prevista, si aggiunge
 * l'originale stesso, così la versione migliore disponibile c'è sempre.
 */
export function larghezze(immagine: ImageMetadata, previste: number[]): number[] {
  const massima = previste[previste.length - 1];
  const adatte = previste.filter((w) => w <= immagine.width);
  return immagine.width < massima ? [...adatte, immagine.width] : adatte;
}
