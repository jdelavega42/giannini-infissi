#!/usr/bin/env node
// Misure Lighthouse (mobile e desktop) e schermate a pagina intera.
// Uso: node scripts/misura.mjs <cartella-di-uscita> <nome=url> [<nome=url> ...]
// Esempio: node scripts/misura.mjs docs/prima home=https://www.gianniniinfissi.it/
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [outDir, ...pairs] = process.argv.slice(2);
if (!outDir || pairs.length === 0) {
  console.error('Uso: node scripts/misura.mjs <cartella> <nome=url> ...');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const riepilogo = [];
for (const pair of pairs) {
  const i = pair.indexOf('=');
  const nome = pair.slice(0, i);
  const url = pair.slice(i + 1);
  for (const modo of ['mobile', 'desktop']) {
    const base = join(outDir, `${nome}-${modo}`);
    const args = [
      '--yes', 'lighthouse@12', url,
      '--output=json', '--output=html', `--output-path=${base}`,
      '--chrome-flags=--headless=new --no-sandbox',
      '--quiet',
    ];
    if (modo === 'desktop') args.push('--preset=desktop');
    try {
      execFileSync('npx', args, { stdio: ['ignore', 'ignore', 'inherit'], timeout: 240000 });
    } catch (e) {
      console.error(`Errore su ${nome} (${modo}): ${e.message}`);
      continue;
    }
    const r = JSON.parse(readFileSync(`${base}.report.json`, 'utf8'));
    const shot = r.fullPageScreenshot?.screenshot?.data;
    if (shot) {
      const m = shot.match(/^data:image\/(\w+);base64,(.+)$/);
      if (m) writeFileSync(`${base}.schermata.${m[1]}`, Buffer.from(m[2], 'base64'));
    }
    const a = r.audits;
    const riga = {
      pagina: nome,
      modo,
      prestazioni: Math.round((r.categories.performance?.score ?? 0) * 100),
      accessibilita: Math.round((r.categories.accessibility?.score ?? 0) * 100),
      buonePratiche: Math.round((r.categories['best-practices']?.score ?? 0) * 100),
      seo: Math.round((r.categories.seo?.score ?? 0) * 100),
      fcp: a['first-contentful-paint']?.displayValue,
      lcp: a['largest-contentful-paint']?.displayValue,
      tbt: a['total-blocking-time']?.displayValue,
      cls: a['cumulative-layout-shift']?.displayValue,
      pesoKB: Math.round((a['total-byte-weight']?.numericValue ?? 0) / 1024),
      richieste: a['network-requests']?.details?.items?.length,
      altezzaPagina: r.fullPageScreenshot?.screenshot?.height,
    };
    riepilogo.push(riga);
    console.log(JSON.stringify(riga));
  }
}
writeFileSync(join(outDir, 'riepilogo.json'), JSON.stringify(riepilogo, null, 2) + '\n');
