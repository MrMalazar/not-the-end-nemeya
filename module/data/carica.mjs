/**
 * Dati grandi caricati solo quando servono: le sfide raccolte e, per genere, i ruoli proposti.
 * Si caricano una volta e restano in memoria.
 */
let sfide = null;

export async function sfideRaccolte() {
  if (!sfide) sfide = (await import("./sfide-raccolte.mjs")).SFIDE_RACCOLTE;
  return sfide;
}

/** Per chi le ha già caricate (o per le prove senza Foundry). */
export function sfideCaricate() {
  return sfide;
}
