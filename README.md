# Giannini Infissi — anteprima del nuovo sito

Proposta di restyling di [gianniniinfissi.it](https://www.gianniniinfissi.it/) per Giannini S.r.l., serramentista di Roma.

**Anteprima:** https://jdelavega42.github.io/giannini-infissi/

 Sito statico in [Astro](https://astro.build/), pubblicato su GitHub Pages.

Nome, logo, testi e fotografie sono usati con l'autorizzazione del cliente.

- Nessun framework CSS o JavaScript. Gli unici script sono il menu mobile e il filtro delle realizzazioni, e il sito funziona anche senza.
- Nessuno script di terzi, nessun cookie, nessun font remoto: non serve il banner di consenso.
- Nessun modulo: i contatti passano da link `tel:` e `mailto:` con oggetto e corpo precompilati.

## Avvio in locale

Serve Node.js 22.23 o successivo.

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

Il sito è su `http://localhost:4321/giannini-infissi/` (o sul percorso indicato in `BASE_PATH`).

Per provare la build come su GitHub Pages:

```bash
npm run build && npm run check:link && npm run preview
```

### Con Docker

In alternativa, senza Node installato. Il sito non pubblica porte: passa da un proxy comune (Traefik, rete Docker `proxy`, porta 80) che va avviato una volta sola e serve tutti i progetti in locale.

```bash
docker compose up -d
```

Costruisce il sito, controlla i link e lo serve su `http://giannini-infissi.localhost/giannini-infissi/`.

```bash
docker compose exec sito npm run verifica
```

Ricostruisce e ricontrolla dopo una modifica; l'anteprima serve subito la nuova build.

```bash
docker compose run --rm misura
```

Esegue Lighthouse (Chromium nel container) su home, porte blindate e contatti; i report vanno in `docs/locale/`, che non è nel repository.

`check:link` controlla su `dist/` link interni, immagini, font, richieste a terzi, testi segnaposto, title e description, e stampa tutti i link `tel:` e `mailto:` decodificati.

## Variabili d'ambiente

| Variabile | Anteprima | Produzione | A cosa serve |
| --- | --- | --- | --- |
| `SITE_URL` | `https://<utente>.github.io` | `https://www.gianniniinfissi.it` | Indirizzi assoluti: Open Graph, dati strutturati, canonical, sitemap |
| `BASE_PATH` | `/<repository>` | `/` | Percorso di base di link e risorse |
| `PUBLIC_ANTEPRIMA` | `true` | `false` | Vedi sotto |

Con `PUBLIC_ANTEPRIMA=true` (o non impostata) ogni pagina ha `<meta name="robots" content="noindex, nofollow">` e il footer mostra la nota «Anteprima del nuovo sito». Con `false` spariscono entrambi e si attivano il canonical e la sitemap (`sitemap-index.xml`).

In locale le variabili stanno in `.env`; su GitHub Actions nel file `.github/workflows/deploy.yml`.

## Pubblicazione

Ogni push su `main` avvia il workflow `.github/workflows/deploy.yml`, che compila il sito con l'azione ufficiale di Astro, esegue le verifiche sulla build e pubblica su GitHub Pages. `SITE_URL` e `BASE_PATH` sono ricavati dal nome dell'utente e del repository.

Una sola volta, nelle impostazioni del repository: **Settings → Pages → Source: GitHub Actions**.

## Passaggio al dominio definitivo

Non richiede modifiche al codice.

1. Compilare con le variabili di produzione:

   ```bash
   SITE_URL=https://www.gianniniinfissi.it BASE_PATH=/ PUBLIC_ANTEPRIMA=false npm run build
   ```

2. Caricare il contenuto di `dist/` sull'hosting del cliente.
3. Aggiungere i reindirizzamenti 301 dai vecchi indirizzi (`.htaccess`), a partire da `docs/inventario.md`.
4. Sostituire la pagina `/privacy/` con l'informativa del consulente.

Restano fuori dall'anteprima: modulo di contatto, statistiche con consenso, intestazioni di sicurezza (HSTS, CSP), che GitHub Pages non permette di impostare.

## Struttura

```
src/
  config/azienda.ts      dati aziendali: unica fonte per intestazione, footer, contatti, dati strutturati
  config/anteprima.ts    regola dell'anteprima, usata da astro.config.mjs e dalle pagine
  config/catalogo.ts     categorie delle realizzazioni, elenco delle famiglie, menu
  config/partner.ts      marchi partner e relativo logo
  content.config.ts      schemi delle collezioni
  content/famiglie/      testi e foto delle tre famiglie (Infissi, Sicurezza, Ferro e condomini)
  content/prodotti/      una pagina prodotto per file (testo, vantaggi, tabella, galleria, domande)
  content/realizzazioni/ una scheda per file; zona, anno e prodotto sono facoltativi
  content/guide/         articoli
  lib/contenuti.ts       unico accesso alle collezioni: ordinamento, filtri, relazioni, indirizzi
  lib/immagini.ts        larghezze e attributo sizes delle immagini responsive
  lib/schema.ts          costruttori dei dati strutturati
  lib/contatto.ts        tel: e mailto: con oggetto e corpo codificati
  lib/url.ts             u('/percorso/'): tutti i link interni passano da qui e rispettano BASE_PATH
  components/            Seo.astro (metadati), JsonLd.astro (dati strutturati), LinkContatto.astro (mailto:)
  layouts/Base.astro     struttura comune delle pagine
  pages/                 [famiglia]/index.astro e [famiglia]/[prodotto].astro generano Infissi, Sicurezza, Ferro
scripts/
  verifica-build.mjs     verifiche sulla build
  misura.mjs             Lighthouse mobile e desktop, mediana di tre esecuzioni, con schermate a pagina intera
  mappa.mjs              rigenera l'immagine statica della mappa (dati OpenStreetMap)
docs/
  prima/                 misure e schermate del sito attuale (23 dicembre 2026)
  dopo/                  le stesse misure sull'anteprima pubblicata
  inventario.md          contenuti recuperati, origine e destinazione
TODO-cliente.md          dati da chiedere o far confermare al cliente
```

Per aggiungere una realizzazione basta un file in `src/content/realizzazioni/` con titolo, categoria e almeno una foto. Le realizzazioni mostrate in una famiglia o in un prodotto dipendono dal campo `categorie` dei prodotti.

## Prima e dopo

Sito attuale: WordPress 4.9, WooCommerce, tema Kalium, WPBakery, Slider Revolution, jQuery 1.12.

### Lighthouse, da mobile

Misure con Lighthouse 12 (`npm run misura`). «Prima»: sito attuale, misura singola del 23 dicembre 2026, report in `docs/prima/`. «Dopo»: anteprima pubblicata su GitHub Pages, 25 dicembre 2026, mediana di tre esecuzioni per pagina, report in `docs/dopo/`. Lo script ripete ogni misura tre volte perché una misura singola oscilla con il carico del computer; il numero di esecuzioni si cambia con `ESECUZIONI=5`.

| Pagina | Metrica | Prima | Dopo |
| --- | --- | --- | --- |
| Home | Prestazioni | 55 | 100 |
| Home | Accessibilità | 78 | 100 |
| Home | Buone pratiche | 96 | 100 |
| Home | Primo contenuto visibile (FCP) | 4,9 s | 0,9 s |
| Home | Contenuto principale (LCP) | 9,6 s | 1,4 s |
| Home | Peso trasferito | 2.491 KB | 419 KB |
| Home | Richieste | 72 | 17 |
| Home | Altezza della pagina (412 px) | 7.765 px | 7.953 px |
| Porte blindate | Prestazioni | 70 | 100 |
| Porte blindate | Accessibilità | 84 | 100 |
| Porte blindate | LCP | 5,2 s | 1,2 s |
| Porte blindate | Peso trasferito | 2.024 KB | 117 KB |
| Contatti | Prestazioni | 58 | 100 |
| Contatti | Accessibilità | 84 | 100 |
| Contatti | LCP | 15,3 s | 1,1 s |
| Contatti | Richieste | 112 | 8 |

L'altezza della home su mobile è di poco superiore a quella di partenza (circa 190 px in più): il design mette in pagina il mosaico dei lavori e la sezione Area Ponzio. La differenza è nel contenuto: prima erano 16 loghi impilati e un lungo testo, ora sono fotografie di lavori.

Il punteggio SEO dell'anteprima (63) è penalizzato dal `noindex`: è previsto, e sparisce con `PUBLIC_ANTEPRIMA=false`.

### Audit del 23 dicembre 2026, da desktop

| Metrica | Prima | Dopo |
| --- | --- | --- |
| JavaScript | 988 KB in 23 file | Meno di 2 KB, in linea nelle pagine |
| Immagini della home con testo alternativo | 0 su 35 | Tutte (vuoto solo sulle immagini decorative) |
| Pagine con meta description | 0 su 10 controllate | 58 su 58 |
| Cookie non tecnici prima del consenso | 5 | 0 |
| Richieste a domini di terzi | Google Fonts, Maps, Analytics, Clicky | 0 |
| Dati strutturati | Assenti | LocalBusiness, BreadcrumbList, FAQPage, Article |
| Sitemap XML | Assente | Generata con `PUBLIC_ANTEPRIMA=false` |
| Telefono cliccabile | Solo in Contatti | In ogni pagina: intestazione, barra mobile, invito finale |
