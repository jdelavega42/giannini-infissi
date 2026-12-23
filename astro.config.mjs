// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { anteprimaAttiva } from './src/config/anteprima.ts';

// In locale le variabili si leggono dal file .env; su GitHub Actions dall'ambiente del job.
try {
  process.loadEnvFile();
} catch {
  /* nessun file .env: si usano le variabili d'ambiente o i valori predefiniti */
}

const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';
const anteprima = anteprimaAttiva(process.env.PUBLIC_ANTEPRIMA);

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: anteprima ? [] : [sitemap()],
  image: {
    responsiveStyles: false,
  },
});
