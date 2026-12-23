export const categorie = {
  infissi: 'Infissi',
  'grate-di-sicurezza': 'Grate di sicurezza',
  'porte-blindate': 'Porte blindate',
  'ringhiere-cancelli': 'Ringhiere e cancelli',
  'vetrine-portoni': 'Vetrine e portoni condominiali',
  zanzariere: 'Zanzariere',
  'persiane-in-ferro': 'Persiane in ferro',
} as const;

export type Categoria = keyof typeof categorie;
export const idCategorie = Object.keys(categorie) as [Categoria, ...Categoria[]];

export type IdFamiglia = 'infissi' | 'sicurezza' | 'ferro';

export interface Famiglia {
  id: IdFamiglia;
  nome: string;
  h1: string;
  title: string;
  descrizione: string;
  sintesi: string;
  intro: string[];
  categorie: Categoria[];
}

export const famiglie: Famiglia[] = [
  {
    id: 'infissi',
    nome: 'Infissi',
    h1: 'Infissi in alluminio e PVC a Roma',
    title: 'Infissi in alluminio e PVC a Roma',
    descrizione:
      'Finestre e scorrevoli in alluminio Ponzio, infissi in PVC, persiane, avvolgibili e zanzariere su misura a Roma. Showroom Area Ponzio in Via Avenza.',
    sintesi: 'Finestre e scorrevoli in alluminio Ponzio, PVC, persiane, avvolgibili e zanzariere.',
    intro: [
      'Costruiamo e posiamo infissi su misura con i sistemi in alluminio Ponzio, che potete vedere e provare nel nostro showroom Area Ponzio, accanto all’officina di Via Avenza.',
      'Accanto all’alluminio proponiamo infissi in PVC e tutto ciò che completa la finestra: persiane, avvolgibili e zanzariere. Partiamo dalle misure e dall’uso della stanza, non dalla sigla di un profilo.',
    ],
    categorie: ['infissi', 'zanzariere'],
  },
  {
    id: 'sicurezza',
    nome: 'Sicurezza',
    h1: 'Porte blindate, grate e persiane di sicurezza a Roma',
    title: 'Porte blindate, grate e persiane in ferro a Roma',
    descrizione:
      'Porte blindate di produzione propria, grate di sicurezza e persiane in ferro costruite su misura nella nostra officina di Roma dal 1994.',
    sintesi: 'Porte blindate di produzione propria, grate di sicurezza e persiane in ferro.',
    intro: [
      'La sicurezza è il mestiere da cui siamo partiti nel 1994: lamiere d’acciaio pressopiegate, saldature a filo continuo, serrature di marca. Porte blindate, grate e persiane in ferro escono ancora oggi dalla nostra officina.',
      'Ogni pezzo è costruito sulle misure del vano e si può abbinare, nei colori e nelle finiture, agli infissi di casa.',
    ],
    categorie: ['porte-blindate', 'grate-di-sicurezza', 'persiane-in-ferro'],
  },
  {
    id: 'ferro',
    nome: 'Ferro e condomini',
    h1: 'Lavori in ferro, vetrine e portoni condominiali a Roma',
    title: 'Ringhiere, cancelli, vetrine e portoni condominiali a Roma',
    descrizione:
      'Ringhiere, cancelli e recinzioni in ferro su misura, vetrine per negozi e portoni condominiali. Officina a Roma, produzione propria dal 1994.',
    sintesi: 'Ringhiere, cancelli e recinzioni in ferro, vetrine e portoni condominiali.',
    intro: [
      'Lavoriamo il ferro dal 1994. Ringhiere, cancelli e recinzioni nascono in officina su disegno, spesso insieme all’architetto che segue il cantiere.',
      'Per negozi e condomini realizziamo vetrine e portoni d’ingresso, pensati per l’uso intenso di tutti i giorni.',
    ],
    categorie: ['ringhiere-cancelli', 'vetrine-portoni'],
  },
];

export const menu = [
  { label: 'Infissi', href: '/infissi/' },
  { label: 'Sicurezza', href: '/sicurezza/' },
  { label: 'Ferro e condomini', href: '/ferro/' },
  { label: 'Realizzazioni', href: '/realizzazioni/' },
  { label: 'Azienda', href: '/azienda/' },
  { label: 'Guide', href: '/guide/' },
  { label: 'Contatti', href: '/contatti/' },
];
