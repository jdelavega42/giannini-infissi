// Unica fonte dei dati aziendali: intestazione, footer, contatti e dati strutturati leggono da qui.
export const azienda = {
  marchio: 'Giannini Infissi',
  ragioneSociale: 'Giannini S.r.l.',
  indirizzo: {
    via: 'Via Avenza',
    cap: '00148',
    citta: 'Roma',
    provincia: 'RM',
    regione: 'Lazio',
    paese: 'IT',
  },
  telefono: { visibile: '06 6539935', link: '+39066539935' },
  email: 'gianninisrl94@libero.it',
  pec: 'gianninisrl94@pec.it',
  partitaIva: '04670681008',
  rea: 'RM-791001',
  capitaleSociale: '€ 10.330',
  annoFondazione: 1994,
  sede: { superficieMq: 300 },
  squadra: 5,
  orari: {
    testo: 'Dal lunedì al venerdì, 7:30–17:00',
    chiusura: 'Sabato e domenica chiuso',
    giorni: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    apertura: '07:30',
    chiusuraOra: '17:00',
  },
  social: {
    facebook: 'https://www.facebook.com/p/Giannini-Infissi-Srl-100063464803044/',
    instagram: 'https://www.instagram.com/gianniniinfissi/',
  },
  schedaGoogle: 'https://share.google/ujUPozqn7rsnKSgVS',
  /** Identificativo del luogo su Google: serve per i link alle recensioni. */
  googlePlaceId: 'ChIJOYNb1CqLJRMRJfZ5cZABq5A',
  mappa: 'https://www.google.com/maps/search/?api=1&query=Giannini+Infissi+Via+Avenza+00148+Roma',
  recensioni: { voto: '5,0', numero: 78, rilevate: '23 dicembre 2026' },
  sitoUfficiale: 'gianniniinfissi.it',
} as const;

/** «circa 300 m²» */
export const superficie = `circa ${azienda.sede.superficieMq} m²`;
/** «5 persone» */
export const squadra = `${azienda.squadra} persone`;
/** «dal lunedì al venerdì, 7:30–17:00», per l'uso dentro una frase */
export const orariInFrase = azienda.orari.testo.charAt(0).toLowerCase() + azienda.orari.testo.slice(1);

/** Pagine Google delle recensioni: per leggerle e per lasciarne una. */
export const linkRecensioni = {
  leggi: `https://search.google.com/local/reviews?placeid=${azienda.googlePlaceId}`,
  scrivi: `https://search.google.com/local/writereview?placeid=${azienda.googlePlaceId}`,
};

export const indirizzoCompleto = `${azienda.indirizzo.via}, ${azienda.indirizzo.cap} ${azienda.indirizzo.citta} (${azienda.indirizzo.provincia})`;
