#!/usr/bin/env node
// Misure Lighthouse (mobile e desktop) e schermate a pagina intera.
// Ogni pagina è misurata più volte (tre, se non indicato altrimenti): una misura singola oscilla
// molto con il carico del computer. Il riepilogo riporta la mediana di ogni valore; i report
// salvati sono quelli dell'esecuzione mediana.
//
// Uso: node scripts/misura.mjs <cartella-di-uscita> <nome=url> [<nome=url> ...]
// Esempio: node scripts/misura.mjs docs/prima home=https://www.gianniniinfissi.it/
// Numero di esecuzioni: ESECUZIONI=5 node scripts/misura.mjs ...
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [outDir, ...pairs] = process.argv.slice(2);
const ESECUZIONI = Math.max(1, Number.parseInt(process.env.ESECUZIONI ?? '3', 10) || 3);
if (!outDir || pairs.length === 0) {
  console.error('Uso: node scripts/misura.mjs <cartella> <nome=url> ...');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const lavoro = mkdtempSync(join(tmpdir(), 'misura-'));

/** Mediana; con un numero pari di valori prende il più basso dei due centrali, che è un valore misurato. */
const mediana = (valori) => {
  const v = valori.filter((x) => typeof x === 'number' && !Number.isNaN(x)).sort((a, b) => a - b);
  return v.length ? v[Math.floor((v.length - 1) / 2)] : undefined;
};
const secondi = (ms) => (ms === undefined ? undefined : `${(ms / 1000).toFixed(1)} s`);

/** Valori numerici di un report, per poterne calcolare la mediana. */
function leggi(r) {
  const a = r.audits;
  return {
    prestazioni: Math.round((r.categories.performance?.score ?? 0) * 100),
    accessibilita: Math.round((r.categories.accessibility?.score ?? 0) * 100),
    buonePratiche: Math.round((r.categories['best-practices']?.score ?? 0) * 100),
    seo: Math.round((r.categories.seo?.score ?? 0) * 100),
    fcp: a['first-contentful-paint']?.numericValue,
    lcp: a['largest-contentful-paint']?.numericValue,
    tbt: a['total-blocking-time']?.numericValue,
    cls: a['cumulative-layout-shift']?.numericValue,
    pesoKB: Math.round((a['total-byte-weight']?.numericValue ?? 0) / 1024),
    richieste: a['network-requests']?.details?.items?.length,
    altezzaPagina: r.fullPageScreenshot?.screenshot?.height,
  };
}

const riepilogo = [];
for (const pair of pairs) {
  const i = pair.indexOf('=');
  const nome = pair.slice(0, i);
  const url = pair.slice(i + 1);
  for (const modo of ['mobile', 'desktop']) {
    const esecuzioni = [];
    for (let n = 1; n <= ESECUZIONI; n++) {
      const base = join(lavoro, `${nome}-${modo}-${n}`);
      const args = [
        '--yes', 'lighthouse@12', url,
        '--output=json', '--output=html', `--output-path=${base}`,
        '--chrome-flags=--headless=new --no-sandbox',
        '--quiet',
      ];
      if (modo === 'desktop') args.push('--preset=desktop');
      try {
        execFileSync('npx', args, { stdio: ['ignore', 'ignore', 'inherit'], timeout: 240000 });
        const report = JSON.parse(readFileSync(`${base}.report.json`, 'utf8'));
        esecuzioni.push({ base, report, valori: leggi(report) });
      } catch (e) {
        console.error(`Errore su ${nome} (${modo}), esecuzione ${n}: ${e.message}`);
      }
    }
    if (esecuzioni.length === 0) continue;

    const m = {};
    for (const chiave of Object.keys(esecuzioni[0].valori)) m[chiave] = mediana(esecuzioni.map((e) => e.valori[chiave]));

    // Esecuzione mediana: quella con il punteggio di prestazioni mediano; a parità, la più vicina all'LCP mediano.
    const scelta = [...esecuzioni].sort(
      (a, b) =>
        Math.abs(a.valori.prestazioni - m.prestazioni) - Math.abs(b.valori.prestazioni - m.prestazioni) ||
        Math.abs((a.valori.lcp ?? 0) - (m.lcp ?? 0)) - Math.abs((b.valori.lcp ?? 0) - (m.lcp ?? 0)),
    )[0];
    const dest = join(outDir, `${nome}-${modo}`);
    copyFileSync(`${scelta.base}.report.json`, `${dest}.report.json`);
    copyFileSync(`${scelta.base}.report.html`, `${dest}.report.html`);
    const shot = scelta.report.fullPageScreenshot?.screenshot?.data?.match(/^data:image\/(\w+);base64,(.+)$/);
    if (shot) writeFileSync(`${dest}.schermata.${shot[1]}`, Buffer.from(shot[2], 'base64'));

    const riga = {
      pagina: nome,
      modo,
      esecuzioni: esecuzioni.length,
      prestazioni: m.prestazioni,
      accessibilita: m.accessibilita,
      buonePratiche: m.buonePratiche,
      seo: m.seo,
      fcp: secondi(m.fcp),
      lcp: secondi(m.lcp),
      tbt: m.tbt === undefined ? undefined : `${Math.round(m.tbt)} ms`,
      cls: m.cls === undefined ? undefined : String(Math.round(m.cls * 1000) / 1000),
      pesoKB: m.pesoKB,
      richieste: m.richieste,
      altezzaPagina: m.altezzaPagina,
      // Minimo e massimo tra le esecuzioni, per vedere quanto oscillano.
      intervalloPrestazioni: [Math.min(...esecuzioni.map((e) => e.valori.prestazioni)), Math.max(...esecuzioni.map((e) => e.valori.prestazioni))],
      intervalloTbt: [Math.round(Math.min(...esecuzioni.map((e) => e.valori.tbt ?? 0))), Math.round(Math.max(...esecuzioni.map((e) => e.valori.tbt ?? 0)))],
    };
    riepilogo.push(riga);
    console.log(JSON.stringify(riga));
  }
}
writeFileSync(join(outDir, 'riepilogo.json'), JSON.stringify(riepilogo, null, 2) + '\n');
rmSync(lavoro, { recursive: true, force: true });
