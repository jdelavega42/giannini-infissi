// robots.txt. In anteprima non blocca nulla: a tenere le pagine fuori dai motori è il meta noindex
// (un robots.txt in sottocartella non viene nemmeno letto). In produzione indica la sitemap.
import type { APIRoute } from 'astro';
import { ANTEPRIMA } from '../config/ambiente';

export const GET: APIRoute = ({ site }) => {
  const righe = ['User-agent: *', 'Allow: /'];
  if (!ANTEPRIMA && site) righe.push('', `Sitemap: ${new URL(`${import.meta.env.BASE_URL}sitemap-index.xml`, site).href}`);
  return new Response(righe.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
