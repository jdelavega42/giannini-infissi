/**
 * Unica definizione della regola: l'anteprima è attiva salvo disattivazione esplicita
 * (meglio un noindex di troppo che un doppione su Google).
 * La usano sia astro.config.mjs (process.env) sia le pagine (import.meta.env).
 */
export function anteprimaAttiva(valore: string | undefined): boolean {
  return valore !== 'false';
}
