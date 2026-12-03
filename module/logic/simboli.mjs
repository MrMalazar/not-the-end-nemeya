/**
 * Simboli dei tratti: dalle parole di un tratto il piccolo simbolo che sta sotto la parola, nell'esagono.
 * Le abilità guardano prima il verbo che le apre, poi gli oggetti; le qualità i loro aggettivi;
 * l'archetipo il nome del mestiere o del ruolo. Se nessuna parola risponde, niente simbolo.
 */
import { SIMBOLI, RADICI, FRASI, GENERICI, ICONE } from "../data/simboli.mjs";

const PICCOLE = new Set("a al alla alle allo ai agli che col con coi d da dai dal dalla dalle dagli dei del della delle dello degli di e ed fra gli i il in l la le lo nel nella nelle nei negli per senza su sul sulla sui sulle tra un una uno o come ogni sotto sopra all dell nell sull dall chi cosa tutto tutti ne si se mi ti ci vi".split(" "));
const VERBO = /(are|ere|ire|arre|arsi|ersi|irsi|arla|erla|irla|arle|erle|irle|arli|erli|irli|arlo|erlo|irlo|arne|erne|irne|arci|erci|irci|orre|urre|orsi|ursi)$/;
const PER_ID = new Map(SIMBOLI.map(s => [s.id, s]));

export const STILI = Object.keys(ICONE);
export { SIMBOLI };

/** Minuscole, senza accenti, solo lettere, apostrofi e spazi. */
export function normTesto(s) {
  return String(s ?? "").toLowerCase().replace(/’/g, "'").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z' ]+/g, " ");
}

export function parole(s) {
  return (normTesto(s).match(/[a-z]+/g) || []).filter(w => !PICCOLE.has(w));
}

/** Il concetto della radice più lunga che apre la parola, nel campo v (verbi), n (nomi) o q (aggettivi). */
function radiceDi(w, k) {
  let best = null, lung = 0;
  for (const [r, c] of RADICI[k]) {
    if (r.startsWith("=")) {
      if (w === r.slice(1) && r.length > lung) { best = c; lung = r.length; }
    } else if (r.length > lung && w.startsWith(r)) { best = c; lung = r.length; }
  }
  return best;
}

function fraseDi(testo, k) {
  const t = ` ${normTesto(testo).trim()} `;
  let best = null, lung = 0;
  for (const [r, c] of FRASI[k]) if (r.length > lung && t.includes(` ${r}`)) { best = c; lung = r.length; }
  return best;
}

export function concettoAbilita(testo) {
  const ws = parole(testo);
  if (!ws.length) return null;
  for (const k of ["v", "n"]) {
    const c = fraseDi(testo, k);
    if (c) return c;
  }
  const primo = ws[0];
  if (!(primo in GENERICI) && VERBO.test(primo)) {
    const c = radiceDi(primo, "v");
    if (c) return c;
  }
  for (const w of ws) {
    const c = radiceDi(w, "n");
    if (c) return c;
  }
  for (const w of ws.slice(1)) {
    if (!VERBO.test(w)) continue;
    const c = radiceDi(w, "v");
    if (c) return c;
  }
  if (GENERICI[primo]) return GENERICI[primo];
  for (const w of ws) {
    const c = radiceDi(w, "q");
    if (c) return c;
  }
  return null;
}

export function concettoQualita(testo) {
  const ws = parole(testo);
  if (!ws.length) return null;
  for (const k of ["q", "n"]) {
    const c = fraseDi(testo, k);
    if (c) return c;
  }
  for (const k of ["q", "n"]) {
    for (const w of ws) {
      const c = radiceDi(w, k);
      if (c) return c;
    }
  }
  return null;
}

export function concettoArchetipo(testo) {
  const ws = parole(testo);
  if (!ws.length) return null;
  const f = fraseDi(testo, "n");
  if (f) return f;
  for (const k of ["n", "q"]) {
    for (const w of ws) {
      const c = radiceDi(w, k);
      if (c) return c;
    }
  }
  return concettoAbilita(testo);
}

/** Il concetto di un tratto secondo il suo tipo (archetipo, qualita, abilita). */
export function concettoDi(testo, tipo) {
  if (tipo === "archetipo") return concettoArchetipo(testo);
  if (tipo === "qualita") return concettoQualita(testo);
  return concettoAbilita(testo);
}

export function simbolo(id) {
  return PER_ID.get(id) || null;
}

/** L'icona del concetto come SVG pronto per il modello (contenuto nostro, non scritto dagli utenti). */
export function iconaSvg(id, stile = STILI[0]) {
  const ic = ICONE[stile]?.[id] || ICONE[STILI[0]]?.[id];
  if (!ic) return "";
  return `<svg viewBox="0 0 ${ic[0]} ${ic[0]}" xmlns="http://www.w3.org/2000/svg" fill="currentColor" focusable="false">${ic[1]}</svg>`;
}
