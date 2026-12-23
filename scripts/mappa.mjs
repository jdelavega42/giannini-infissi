#!/usr/bin/env node
// Genera l'immagine statica della zona (src/assets/img/mappa-via-avenza.png) da tessere OpenStreetMap.
// Da rieseguire solo se cambia la sede. Dati © OpenStreetMap contributors (ODbL).
import sharp from 'sharp';

const lat = 41.8331471, lon = 12.4391895, z = 16, W = 1200, H = 675;
const n = 2 ** z;
const fx = ((lon + 180) / 360) * n;
const fy = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * n;
const px = fx * 256, py = fy * 256;
const left = Math.round(px - W / 2), top = Math.round(py - H / 2);
const x0 = Math.floor(left / 256), x1 = Math.floor((left + W - 1) / 256);
const y0 = Math.floor(top / 256), y1 = Math.floor((top + H - 1) / 256);
const tiles = [];
for (let x = x0; x <= x1; x++)
  for (let y = y0; y <= y1; y++) {
    const r = await fetch(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`, {
      headers: { 'User-Agent': 'anteprima-sito-statico/1.0 (immagine statica, una tantum)' },
    });
    if (!r.ok) throw new Error(`Tessera ${x}/${y}: ${r.status}`);
    tiles.push({ input: Buffer.from(await r.arrayBuffer()), left: (x - x0) * 256, top: (y - y0) * 256 });
    await new Promise((ok) => setTimeout(ok, 300));
  }
const mosaico = await sharp({
  create: { width: (x1 - x0 + 1) * 256, height: (y1 - y0 + 1) * 256, channels: 3, background: '#eee' },
}).composite(tiles).png().toBuffer();
const segnaposto = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><circle cx="${W / 2}" cy="${H / 2}" r="26" fill="#a8321c" fill-opacity=".22"/><circle cx="${W / 2}" cy="${H / 2}" r="10" fill="#a8321c" stroke="#fff" stroke-width="3"/></svg>`,
);
await sharp(mosaico)
  .extract({ left: left - x0 * 256, top: top - y0 * 256, width: W, height: H })
  .composite([{ input: segnaposto }])
  .png()
  .toFile('src/assets/img/mappa-via-avenza.png');
console.log('Mappa creata');
