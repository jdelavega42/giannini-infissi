import { azienda } from '../config/azienda';

export const telHref = `tel:${azienda.telefono.link}`;

const RIGHE_PREVENTIVO = [
  'Buongiorno,',
  'vorrei un preventivo. Ecco qualche informazione:',
  '',
  '- Tipo di lavoro: ',
  '- Zona (quartiere o comune): ',
  '- Misure indicative: ',
  '- Telefono per essere richiamato: ',
  '',
  'Grazie.',
];

const RIGHE_INFO = [
  'Buongiorno,',
  'vi scrivo per avere informazioni.',
  '',
  '- Di cosa ho bisogno: ',
  '- Zona (quartiere o comune): ',
  '- Telefono per essere richiamato: ',
  '',
  'Grazie.',
];

/**
 * Costruisce un indirizzo mailto: con oggetto e corpo codificati (RFC 6068:
 * spazi come %20, ritorni a capo come %0D%0A).
 */
export function mailtoHref(tipo: 'preventivo' | 'informazioni' = 'preventivo', prodotto?: string): string {
  const base = tipo === 'preventivo' ? 'Richiesta preventivo' : 'Richiesta informazioni';
  const oggetto = prodotto ? `${base}: ${prodotto.toLowerCase()}` : base;
  const righe = tipo === 'preventivo' ? [...RIGHE_PREVENTIVO] : [...RIGHE_INFO];
  if (prodotto && tipo === 'preventivo') righe[3] = `- Tipo di lavoro: ${prodotto.toLowerCase()}`;
  const corpo = righe.join('\r\n');
  return `mailto:${azienda.email}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(corpo)}`;
}
