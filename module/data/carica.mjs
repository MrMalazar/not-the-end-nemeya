/**
 * Dati grandi caricati solo quando servono: le sfide raccolte e, per genere, i ruoli proposti.
 * Si caricano una volta e restano in memoria.
 */
let sfide = null;
const ruoli = {};

export async function sfideRaccolte() {
  if (!sfide) sfide = (await import("./sfide-raccolte.mjs")).SFIDE_RACCOLTE;
  return sfide;
}

/** Per chi le ha già caricate (o per le prove senza Foundry). */
export function sfideCaricate() {
  return sfide;
}

/** Lo stesso id che usa il costruttore dei ruoli (ruoli.py): senza accenti né altri segni non ASCII, minuscole, trattini al posto del resto. */
export function slug(s) {
  return String(s).normalize("NFKD").replace(/[^\x00-\x7f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/**
 * Dal formato compatto del file ([nome, 3 qualità, 4 abilità]) agli oggetti che usa il compendio.
 * n resta il numero dei ruoli, come nelle famiglie di raccoglitori.mjs.
 */
export function espandiFamiglie(FAMIGLIE) {
  return (FAMIGLIE || []).map(f => ({
    id: f.id,
    nome: f.nome,
    raccoglitori: f.raccoglitori || [],
    n: f.ruoli.length,
    ruoli: f.ruoli.map(r => ({ id: slug(r[0]), nome: r[0], qualita: r.slice(1, 4), abilita: r.slice(4, 8) }))
  }));
}

/** I ruoli di un genere (cento per categoria), caricati la prima volta che il compendio apre quel genere. */
export async function ruoliGenere(id) {
  if (!id) return null;
  if (!ruoli[id]) ruoli[id] = espandiFamiglie((await import(`./ruoli/${id}.mjs`)).FAMIGLIE);
  return ruoli[id];
}

/** I ruoli già caricati di un genere, o null. */
export function ruoliCaricati(id) {
  return ruoli[id] || null;
}
