#!/usr/bin/env node
// Verifiche sulla build (dist/): link interni, risorse, richieste a terzi, segnaposto, mailto e tel.
// Uso: BASE_PATH=/giannini-infissi npm run build && BASE_PATH=/giannini-infissi node scripts/verifica-build.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const errori = [];
const pagine = [];
(function visita(dir) {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) visita(p);
    else if (nome.endsWith('.html')) pagine.push(p);
  }
})(DIST);

const esiste = (url) => {
  let p = url.split('#')[0].split('?')[0];
  if (base && !p.startsWith(base + '/') && p !== base) return false;
  p = decodeURIComponent(p.slice(base.length));
  const f = join(DIST, p);
  return p.endsWith('/') ? existsSync(join(f, 'index.html')) : existsSync(f);
};

let nLink = 0, nRisorse = 0;
const mailto = new Set(), tel = new Set(), esterni = new Set();
for (const file of pagine) {
  const html = readFileSync(file, 'utf8');
  const urlPagina = base + '/' + file.slice(DIST.length + 1).replace(/index\.html$/, '');
  const risolvi = (u) => new URL(u, 'http://x' + urlPagina).pathname + (u.includes('#') ? '#' + u.split('#')[1] : '');

  for (const m of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    const href = m[1].replaceAll('&amp;', '&');
    if (href.startsWith('mailto:')) { mailto.add(href); continue; }
    if (href.startsWith('tel:')) { tel.add(href); continue; }
    if (/^https?:/.test(href)) { esterni.add(href); continue; }
    if (href.startsWith('#')) {
      if (href.length > 1 && !html.includes(`id="${href.slice(1)}"`)) errori.push(`${file}: ancora inesistente ${href}`);
      continue;
    }
    nLink++;
    if (!esiste(risolvi(href))) errori.push(`${file}: link rotto ${href}`);
  }
  // Risorse caricate dalla pagina: devono essere locali ed esistere.
  const risorse = [];
  for (const m of html.matchAll(/<(?:img|script|source|link)\s[^>]*?(?:src|href)="([^"]+)"/g)) risorse.push(m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const parte of m[1].split(',')) risorse.push(parte.trim().split(/\s+/)[0]);
  for (const m of html.matchAll(/url\(["']?([^"')]+)["']?\)/g)) risorse.push(m[1]);
  for (const r of risorse) {
    if (r.startsWith('data:')) continue;
    if (/^(https?:)?\/\//.test(r)) {
      // canonical e sitemap puntano al sito stesso: non sono richieste di rete.
      if (!new RegExp(`<link rel="(canonical|sitemap)" href="${r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(html))
        errori.push(`${file}: risorsa di terzi ${r}`);
      continue;
    }
    nRisorse++;
    if (!esiste(risolvi(r))) errori.push(`${file}: risorsa mancante ${r}`);
  }
  if (/lorem ipsum|TODO|segnaposto|placeholder|\bXXX\b|undefined|\[object Object\]/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '')))
    errori.push(`${file}: possibile testo segnaposto`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) errori.push(`${file}: numero di H1 diverso da 1`);
  if (!file.endsWith('404.html') && !/<meta name="description" content="[^"]{50,170}"/.test(html)) errori.push(`${file}: meta description assente o fuori misura`);
}
// CSS: font e immagini di sfondo
for (const f of existsSync(join(DIST, '_astro')) ? readdirSync(join(DIST, '_astro')).filter((f) => f.endsWith('.css')) : []) {
  for (const m of readFileSync(join(DIST, '_astro', f), 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (m[1].startsWith('data:')) continue;
    if (/^(https?:)?\/\//.test(m[1])) errori.push(`${f}: risorsa di terzi ${m[1]}`);
    else if (!esiste(new URL(m[1], `http://x${base}/_astro/`).pathname)) errori.push(`${f}: risorsa mancante ${m[1]}`);
  }
}

const titoli = new Map();
for (const file of pagine) {
  const t = readFileSync(file, 'utf8').match(/<title>([^<]*)<\/title>/)?.[1];
  if (titoli.has(t)) errori.push(`${file}: title duplicato con ${titoli.get(t)}`);
  titoli.set(t, file);
}

console.log(`Pagine: ${pagine.length} · link interni: ${nLink} · risorse: ${nRisorse}`);
console.log(`\ntel: (${tel.size})`);
for (const t of tel) console.log('  ' + t);
console.log(`\nmailto: (${mailto.size})`);
for (const m of mailto) {
  const u = new URL(m);
  console.log(`  ${u.pathname} | ${u.searchParams.get('subject')} | corpo: ${JSON.stringify(u.searchParams.get('body')).slice(0, 90)}…`);
  if (m.includes(' ') || /[+]/.test(u.search)) errori.push(`mailto non codificato: ${m}`);
}
console.log(`\nLink esterni (solo collegamenti, nessuna risorsa caricata): (${esterni.size})`);
for (const e of esterni) console.log('  ' + e);
if (errori.length) {
  console.error(`\n${errori.length} problemi:`);
  for (const e of errori) console.error('  ' + e);
  process.exit(1);
}
console.log('\nNessun problema trovato.');
