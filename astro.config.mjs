// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// In locale le variabili si leggono dal file .env; su GitHub Actions dall'ambiente del job.
try {
  process.loadEnvFile();
} catch {
  /* nessun file .env: si usano le variabili d'ambiente o i valori predefiniti */
}

const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';
// L'anteprima è attiva salvo disattivazione esplicita: meglio un noindex di troppo che un doppione su Google.
const anteprima = process.env.PUBLIC_ANTEPRIMA !== 'false';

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
