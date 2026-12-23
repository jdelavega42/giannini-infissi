// Tutti i link interni passano da qui, così rispettano il percorso di base (GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function u(percorso: string): string {
  return base + (percorso.startsWith('/') ? percorso : `/${percorso}`);
}

/** Percorso della pagina corrente senza il percorso di base, con barra iniziale e finale. */
export function senzaBase(pathname: string): string {
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p.endsWith('/') ? p : `${p}/`;
}
