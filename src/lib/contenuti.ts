// Unico punto di accesso alle collezioni: ordinamento, filtri, relazioni e indirizzi.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Categoria, IdFamiglia } from '../config/catalogo';

export type Famiglia = CollectionEntry<'famiglie'>;
export type Prodotto = CollectionEntry<'prodotti'>;
export type Realizzazione = CollectionEntry<'realizzazioni'>;
export type Guida = CollectionEntry<'guide'>;
export type Notizia = CollectionEntry<'notizie'>;
export type Sistema = CollectionEntry<'sistemi'>;

const perOrdine = <T extends { data: { ordine: number } }>(a: T, b: T) => a.data.ordine - b.data.ordine;

// Indirizzi, senza percorso di base: per i link si passano a u() di lib/url.
export const urlFamiglia = (id: string) => `/${id}/`;
export const urlProdotto = (p: Prodotto) => `/${p.data.famiglia}/${p.id}/`;
export const urlRealizzazione = (l: Realizzazione) => `/realizzazioni/${l.id}/`;
export const urlGuida = (g: Guida) => `/guide/${g.id}/`;
export const urlNotizia = (n: Notizia) => `/news/${n.id}/`;

export async function getFamiglie(): Promise<Famiglia[]> {
  return (await getCollection('famiglie')).sort(perOrdine);
}

/** Prodotti in ordine di catalogo, di tutte le famiglie o di una sola. */
export async function getProdotti(famiglia?: IdFamiglia | string): Promise<Prodotto[]> {
  const tutti = await getCollection('prodotti', (p) => !famiglia || p.data.famiglia === famiglia);
  return tutti.sort(perOrdine);
}

/** Categorie di realizzazioni coperte da un insieme di prodotti (per esempio quelli di una famiglia). */
export function categorieDi(prodotti: Prodotto[]): Categoria[] {
  return [...new Set(prodotti.flatMap((p) => p.data.categorie))];
}

interface FiltroRealizzazioni {
  categorie?: readonly Categoria[];
  /** Id della scheda da escludere (quella che si sta guardando). */
  esclusa?: string;
  limite?: number;
}

export async function getRealizzazioni(filtro: FiltroRealizzazioni = {}): Promise<Realizzazione[]> {
  const { categorie, esclusa, limite } = filtro;
  const lavori = await getCollection(
    'realizzazioni',
    (l) => (!categorie || categorie.includes(l.data.categoria)) && l.id !== esclusa,
  );
  return lavori.sort(perOrdine).slice(0, limite);
}

/** I lavori scelti per la home, nell'ordine indicato da `ordineHome` (il primo è quello grande). */
export async function getRealizzazioniHome(): Promise<Realizzazione[]> {
  const scelti = await getCollection('realizzazioni', (l) => l.data.ordineHome !== undefined);
  return scelti.sort((a, b) => a.data.ordineHome! - b.data.ordineHome!);
}

/**
 * I lavori da mostrare nella pagina di un prodotto: quelli assegnati esplicitamente a lui;
 * se non ce ne sono, quelli delle sue categorie non assegnati ad altri prodotti.
 */
export async function getRealizzazioniDelProdotto(prodotto: Prodotto, limite?: number): Promise<Realizzazione[]> {
  const suoi = await getCollection('realizzazioni', (l) => l.data.prodottoId === prodotto.id);
  const lavori = suoi.length
    ? suoi
    : await getCollection(
        'realizzazioni',
        (l) => prodotto.data.categorie.includes(l.data.categoria) && !l.data.prodottoId,
      );
  return lavori.sort(perOrdine).slice(0, limite);
}

/**
 * Il prodotto a cui rimanda una realizzazione: quello indicato in `prodottoId`, altrimenti
 * il primo, in ordine di catalogo, che copre la sua categoria.
 */
export async function prodottoDellaRealizzazione(lavoro: Realizzazione): Promise<Prodotto | undefined> {
  const prodotti = await getProdotti();
  return (
    prodotti.find((p) => p.id === lavoro.data.prodottoId) ??
    prodotti.find((p) => p.data.categorie.includes(lavoro.data.categoria))
  );
}

export async function getGuide(): Promise<Guida[]> {
  return (await getCollection('guide')).sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

/** Notizie, dalla più recente. */
export async function getNotizie(limite?: number): Promise<Notizia[]> {
  return (await getCollection('notizie')).sort((a, b) => b.data.data.getTime() - a.data.data.getTime()).slice(0, limite);
}

/** Sistemi dei produttori da mostrare nella scheda tecnica di un prodotto, in ordine di catalogo. */
export async function getSistemi(prodottoId: string): Promise<Sistema[]> {
  return (await getCollection('sistemi', (s) => s.data.prodotto === prodottoId)).sort(perOrdine);
}
