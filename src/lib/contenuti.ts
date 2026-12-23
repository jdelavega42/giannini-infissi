// Unico punto di accesso alle collezioni: ordinamento, filtri, relazioni e indirizzi.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Categoria, IdFamiglia } from '../config/catalogo';

export type Famiglia = CollectionEntry<'famiglie'>;
export type Prodotto = CollectionEntry<'prodotti'>;
export type Realizzazione = CollectionEntry<'realizzazioni'>;
export type Guida = CollectionEntry<'guide'>;

const perOrdine = <T extends { data: { ordine: number } }>(a: T, b: T) => a.data.ordine - b.data.ordine;

// Indirizzi, senza percorso di base: per i link si passano a u() di lib/url.
export const urlFamiglia = (id: string) => `/${id}/`;
export const urlProdotto = (p: Prodotto) => `/${p.data.famiglia}/${p.id}/`;
export const urlRealizzazione = (l: Realizzazione) => `/realizzazioni/${l.id}/`;
export const urlGuida = (g: Guida) => `/guide/${g.id}/`;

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
  soloInEvidenza?: boolean;
  /** Id della scheda da escludere (quella che si sta guardando). */
  esclusa?: string;
  limite?: number;
}

export async function getRealizzazioni(filtro: FiltroRealizzazioni = {}): Promise<Realizzazione[]> {
  const { categorie, soloInEvidenza, esclusa, limite } = filtro;
  const lavori = await getCollection(
    'realizzazioni',
    (l) =>
      (!categorie || categorie.includes(l.data.categoria)) &&
      (!soloInEvidenza || l.data.inEvidenza) &&
      l.id !== esclusa,
  );
  return lavori.sort(perOrdine).slice(0, limite);
}

/** Il prodotto a cui rimanda una realizzazione: il primo, in ordine di catalogo, che copre la sua categoria. */
export async function prodottoPerCategoria(categoria: Categoria): Promise<Prodotto | undefined> {
  return (await getProdotti()).find((p) => p.data.categorie.includes(categoria));
}

export async function getGuide(): Promise<Guida[]> {
  return (await getCollection('guide')).sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}
