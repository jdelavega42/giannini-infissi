// Costruttori dei dati strutturati (schema.org). Funzioni pure: ricevono indirizzi già assoluti.
import { azienda } from '../config/azienda';

const CONTESTO = 'https://schema.org';

/**
 * LocalBusiness, generato dal file dei dati aziendali.
 * Niente aggregateRating: le linee guida di Google non lo ammettono per recensioni riportate dall'azienda.
 */
export function localBusiness(url: { home: string; logo: string; immagine: string }) {
  return {
    '@context': CONTESTO,
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${url.home}#azienda`,
    name: azienda.marchio,
    legalName: azienda.ragioneSociale,
    vatID: `IT${azienda.partitaIva}`,
    foundingDate: String(azienda.annoFondazione),
    description: 'Infissi in alluminio e PVC, porte blindate, grate di sicurezza e lavori in ferro su misura a Roma.',
    url: url.home,
    logo: url.logo,
    image: url.immagine,
    telephone: azienda.telefono.link,
    email: azienda.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: azienda.indirizzo.via,
      postalCode: azienda.indirizzo.cap,
      addressLocality: azienda.indirizzo.citta,
      addressRegion: azienda.indirizzo.provincia,
      addressCountry: azienda.indirizzo.paese,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: azienda.orari.giorni,
        opens: azienda.orari.apertura,
        closes: azienda.orari.chiusuraOra,
      },
    ],
    hasMap: azienda.mappa,
    sameAs: [azienda.social.facebook, azienda.social.instagram],
  };
}

export function breadcrumbList(voci: { nome: string; url: string }[]) {
  return {
    '@context': CONTESTO,
    '@type': 'BreadcrumbList',
    itemListElement: voci.map((voce, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: voce.nome,
      item: voce.url,
    })),
  };
}

export function faqPage(domande: { domanda: string; risposta: string }[]) {
  return {
    '@context': CONTESTO,
    '@type': 'FAQPage',
    mainEntity: domande.map((d) => ({
      '@type': 'Question',
      name: d.domanda,
      acceptedAnswer: { '@type': 'Answer', text: d.risposta },
    })),
  };
}

export function article(a: { titolo: string; descrizione: string; data: Date; url: string }) {
  return {
    '@context': CONTESTO,
    '@type': 'Article',
    headline: a.titolo,
    description: a.descrizione,
    datePublished: a.data.toISOString().slice(0, 10),
    inLanguage: 'it',
    author: { '@type': 'Organization', name: azienda.marchio },
    publisher: { '@type': 'Organization', name: azienda.marchio },
    mainEntityOfPage: a.url,
  };
}

/** Foto di una realizzazione: una voce ImageObject per ogni immagine, attribuita all'azienda. */
export function immagini(foto: { url: string; descrizione: string }[], home: string) {
  return {
    '@context': CONTESTO,
    '@graph': foto.map((f) => ({
      '@type': 'ImageObject',
      contentUrl: f.url,
      caption: f.descrizione,
      creator: { '@id': `${home}#azienda` },
      creditText: azienda.marchio,
      copyrightNotice: azienda.ragioneSociale,
    })),
  };
}
