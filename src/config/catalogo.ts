// Struttura del catalogo: categorie delle realizzazioni, famiglie di prodotto, menu.
// I testi delle famiglie stanno in src/content/famiglie/, quelli dei prodotti in src/content/prodotti/.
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

/** Corrispondono ai file in src/content/famiglie/ e al primo livello degli indirizzi. */
export const idFamiglie = ['infissi', 'sicurezza', 'ferro'] as const;
export type IdFamiglia = (typeof idFamiglie)[number];

export const menu = [
  { label: 'Realizzazioni', href: '/realizzazioni/' },
  { label: 'Area Ponzio', href: '/area-ponzio/' },
  { label: 'Infissi', href: '/infissi/' },
  { label: 'Sicurezza', href: '/sicurezza/' },
  { label: 'Ferro e condomini', href: '/ferro/' },
  { label: 'Azienda', href: '/azienda/' },
  { label: 'News', href: '/news/' },
  { label: 'Contatti', href: '/contatti/' },
];
