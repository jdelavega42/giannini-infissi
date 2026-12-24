import { azienda } from '../config/azienda';

export const telHref = `tel:${azienda.telefono.link}`;

/** Una realizzazione da cui parte la richiesta: «vorrei un lavoro come questo». */
export interface LavoroDiRiferimento {
  titolo: string;
  /** Indirizzo completo della scheda. */
  url: string;
}

const righePreventivo = (prodotto?: string) => [
  'Buongiorno,',
  'vorrei un preventivo.',
  '',
  `- Cosa mi serve: ${prodotto ? prodotto.toLowerCase() : ''}`,
  '- Quanti pezzi (anche a occhio): ',
  '- Misure indicative: ',
  '- Dove: casa / negozio / condominio',
  '- Zona (quartiere o comune): ',
  '- Telefono e orario in cui richiamarmi: ',
  '',
  'Se utile allego qualche foto.',
  'Grazie.',
];

const righeLavoro = (lavoro: LavoroDiRiferimento) => [
  'Buongiorno,',
  `ho visto sul vostro sito «${lavoro.titolo}» e vorrei qualcosa di simile.`,
  `Pagina: ${lavoro.url}`,
  '',
  '- Cosa cambierei (misure, colore, apertura): ',
  '- Misure indicative: ',
  '- Zona (quartiere o comune): ',
  '- Telefono e orario in cui richiamarmi: ',
  '',
  'Grazie.',
];

const RIGHE_INFO = [
  'Buongiorno,',
  'vi scrivo per avere informazioni.',
  '',
  '- Di cosa ho bisogno: ',
  '- Zona (quartiere o comune): ',
  '- Telefono e orario in cui richiamarmi: ',
  '',
  'Grazie.',
];

/**
 * Costruisce un indirizzo mailto: con oggetto e corpo codificati (RFC 6068:
 * spazi come %20, ritorni a capo come %0D%0A).
 */
export function mailtoHref(
  tipo: 'preventivo' | 'informazioni' = 'preventivo',
  prodotto?: string,
  lavoro?: LavoroDiRiferimento,
): string {
  let oggetto: string;
  let righe: string[];
  if (lavoro) {
    oggetto = `Vorrei un lavoro come: ${lavoro.titolo}`;
    righe = righeLavoro(lavoro);
  } else if (tipo === 'preventivo') {
    oggetto = prodotto ? `Richiesta preventivo: ${prodotto.toLowerCase()}` : 'Richiesta preventivo';
    righe = righePreventivo(prodotto);
  } else {
    oggetto = prodotto ? `Richiesta informazioni: ${prodotto.toLowerCase()}` : 'Richiesta informazioni';
    righe = RIGHE_INFO;
  }
  return `mailto:${azienda.email}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(righe.join('\r\n'))}`;
}
