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
 * Una sfumatura dal formato compatto del file: [nome, 3 qualità, 4 abilità] più, se vale per tutti,
 * {f, q} con il nome e le qualità al femminile (forme).
 */
function espandiRuolo(r, base) {
  const extra = r.length > 8 && r[8] && typeof r[8] === "object" ? r[8] : null;
  return {
    id: slug(r[0]),
    nome: r[0],
    qualita: r.slice(1, 4),
    abilita: r.slice(4, 8),
    base: base.id,
    baseNome: base.nome,
    forme: extra ? { nome: extra.f || r[0], qualita: (extra.q || r.slice(1, 4)).slice(0, 3) } : null
  };
}

/**
 * Dal file del genere agli oggetti del compendio: ogni categoria ha i suoi ruoli base (nome, parole di
 * «Come te la cavi?», sfumature) e, per la ricerca e la scelta, tutte le sfumature in un elenco piatto.
 * n resta il numero dei ruoli, come nelle famiglie di raccoglitori.mjs.
 */
export function espandiFamiglie(FAMIGLIE) {
  return (FAMIGLIE || []).map(f => {
    const basi = (f.basi || []).map(b => {
      const base = { id: slug(b.nome), nome: b.nome, come: (b.come || []).slice(0, 2) };
      base.ruoli = (b.ruoli || []).map(r => espandiRuolo(r, base));
      return base;
    });
    const ruoli = basi.flatMap(b => b.ruoli);
    return { id: f.id, nome: f.nome, raccoglitori: f.raccoglitori || [], n: ruoli.length, basi, ruoli };
  });
}

/** I ruoli di un genere (quasi mille, divisi per ruolo base), caricati la prima volta che il compendio apre quel genere. */
export async function ruoliGenere(id) {
  if (!id) return null;
  if (!ruoli[id]) ruoli[id] = espandiFamiglie((await import(`./ruoli/${id}.mjs`)).FAMIGLIE);
  return ruoli[id];
}

/** I ruoli già caricati di un genere, o null. */
export function ruoliCaricati(id) {
  return ruoli[id] || null;
}
