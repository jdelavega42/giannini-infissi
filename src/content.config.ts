import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idCategorie, idFamiglie } from './config/catalogo';

const famiglie = defineCollection({
  loader: glob({ base: './src/content/famiglie', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      ordine: z.number(),
      h1: z.string(),
      title: z.string(),
      descrizione: z.string().max(170),
      sintesi: z.string(),
      foto: image(),
      intro: z.array(z.string()),
    }),
});

const prodotti = defineCollection({
  loader: glob({ base: './src/content/prodotti', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      h1: z.string(),
      title: z.string(),
      descrizione: z.string().max(170),
      famiglia: z.enum(idFamiglie),
      ordine: z.number(),
      sintesi: z.string(),
      intro: z.string(),
      copertina: image(),
      altCopertina: z.string(),
      vantaggi: z.array(z.object({ titolo: z.string(), testo: z.string() })),
      titoloSpecifiche: z.string().optional(),
      specifiche: z.array(z.object({ voce: z.string(), valore: z.string() })).default([]),
      notaSpecifiche: z.string().optional(),
      galleria: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      categorie: z.array(z.enum(idCategorie)).default([]),
      faq: z.array(z.object({ domanda: z.string(), risposta: z.string() })).default([]),
    }),
});

const realizzazioni = defineCollection({
  loader: glob({ base: './src/content/realizzazioni', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      titolo: z.string(),
      categoria: z.enum(idCategorie),
      ordine: z.number(),
      /** Posizione tra i lavori in evidenza nella home (1 = il più grande). Assente: non compare. */
      ordineHome: z.number().optional(),
      /** Prodotto a cui rimanda la scheda, quando la categoria ne copre più di uno (id del file in prodotti/). */
      prodottoId: z.string().optional(),
      galleria: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      // Facoltativi: si compilano solo se noti.
      zona: z.string().optional(),
      anno: z.number().optional(),
      prodotto: z.string().optional(),
    }),
});

const guide = defineCollection({
  loader: glob({ base: './src/content/guide', pattern: '**/*.md' }),
  schema: z.object({
    titolo: z.string(),
    descrizione: z.string().max(170),
    sintesi: z.string(),
    data: z.coerce.date(),
    prodottiCollegati: z.array(z.string()).default([]),
  }),
});

const notizie = defineCollection({
  loader: glob({ base: './src/content/notizie', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      titolo: z.string(),
      descrizione: z.string().max(170),
      sintesi: z.string(),
      data: z.coerce.date(),
      immagine: image().optional(),
      altImmagine: z.string().optional(),
    }),
});

export const collections = { famiglie, prodotti, realizzazioni, guide, notizie };
