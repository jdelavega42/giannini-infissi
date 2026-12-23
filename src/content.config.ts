import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { idCategorie } from './config/catalogo';

const prodotti = defineCollection({
  loader: glob({ base: './src/content/prodotti', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      h1: z.string(),
      title: z.string(),
      descrizione: z.string().max(170),
      famiglia: z.enum(['infissi', 'sicurezza', 'ferro']),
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
      inEvidenza: z.boolean().default(false),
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

export const collections = { prodotti, realizzazioni, guide };
