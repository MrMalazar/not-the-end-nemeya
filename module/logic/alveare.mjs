/**
 * Regole dell'alveare, senza dipendenze da Foundry.
 * 19 esagoni: 0 archetipo, 1-6 qualità (primo anello), 7-18 abilità (secondo anello).
 */

/** Angolo in alto a sinistra di ogni esagono (104 x 90) dentro un alveare di 448 x 485. */
export const POSIZIONI = [
  [172, 197.5], [172, 100.5], [88, 149], [256, 149], [88, 246], [256, 246], [172, 294.5],
  [172, 3.5], [88, 52], [256, 52], [4, 100.5], [340, 100.5], [4, 197.5], [340, 197.5],
  [4, 294.5], [340, 294.5], [88, 343], [256, 343], [172, 391.5]
];

export const NUMERO = 19;
export const LARGHEZZA = 448;
export const ALTEZZA = 485;
export const PUNTI_ESTERNI = "26,1.5 78,1.5 102.5,45 78,88.5 26,88.5 1.5,45";
export const PUNTI_INTERNI = "29.6,7.6 74.4,7.6 95.4,45 74.4,82.4 29.6,82.4 8.6,45";

export const TIPI_ALTERNATIVI = ["modo", "oggetto", "legame", "origine", "trauma", "altro"];

export function anello(i) {
  return i === 0 ? 0 : (i <= 6 ? 1 : 2);
}

export function tipoDi(i) {
  const r = anello(i);
  return r === 0 ? "archetipo" : (r === 1 ? "qualita" : "abilita");
}

export function adiacenti(i, j) {
  if (i === j) return false;
  const a = POSIZIONI[i];
  const b = POSIZIONI[j];
  return Math.hypot(a[0] - b[0], a[1] - b[1]) < 100;
}

export function vuoto() {
  return { testo: "", alt: "", rafforzato: false, simbolo: "", coloreSimbolo: "", colore: "" };
}

/** Un colore #rrggbb, oppure vuoto: nient'altro arriva negli stili della scheda. */
export function coloreValido(c) {
  const s = String(c ?? "").trim();
  return /^#[0-9a-f]{6}$/i.test(s) ? s : "";
}

/** Restituisce sempre 19 esagoni puliti, anche da dati incompleti. */
export function normalizza(alveare) {
  const out = [];
  for (let i = 0; i < NUMERO; i++) {
    const e = (alveare && alveare[i]) || {};
    const testo = String(e.testo ?? "").trim();
    out.push({
      testo,
      alt: testo ? String(e.alt ?? "") : "",
      rafforzato: testo ? !!e.rafforzato : false,
      // Simbolo scelto a mano («» = dalle parole del tratto, «-» = nessuno) e suo colore («» = dal colore dell'eroe).
      simbolo: testo ? String(e.simbolo ?? "").slice(0, 40) : "",
      coloreSimbolo: testo ? coloreValido(e.coloreSimbolo) : "",
      // Colore della sola cella («» = quello dell'eroe, come le altre).
      colore: testo ? coloreValido(e.colore) : ""
    });
  }
  return out;
}

export function conta(alveare) {
  const alv = normalizza(alveare);
  let arc = 0, q = 0, a = 0;
  alv.forEach((e, i) => {
    if (!e.testo) return;
    const t = tipoDi(i);
    if (t === "archetipo") arc++;
    else if (t === "qualita") q++;
    else a++;
  });
  return { arc, q, a };
}

/**
 * Limiti della creazione guidata secondo le alternative scelte al tavolo.
 * conta: "otto" (di serie), "meno" o "piu"; lezione e cicatrice tolgono un tratto ciascuna.
 */
export function limiti(varianti = {}) {
  const c = varianti.conta;
  const base = c === "meno" ? { q: 3, a: 4, tot: 4 } : (c === "piu" ? { q: 6, a: 12, tot: 11 } : { q: 3, a: 4, tot: 7 });
  const meno = (varianti.lezione ? 1 : 0) + (varianti.cicatrice ? 1 : 0);
  return { q: base.q, a: base.a, tot: Math.max(1, base.tot - meno) };
}

export function standard(varianti = {}) {
  return (varianti.conta ?? "otto") === "otto" && !varianti.lezione && !varianti.cicatrice;
}

export function vicinoAQualita(i, alveare) {
  const alv = normalizza(alveare);
  for (let j = 1; j <= 6; j++) {
    if (alv[j].testo && adiacenti(i, j)) return true;
  }
  return false;
}

/** Tipo di tratto che la guida accetta in un esagono, oppure null se il posto è chiuso. */
export function tipoAccettato(i, alveare, varianti = {}) {
  const alv = normalizza(alveare);
  if (alv[i].testo) return tipoDi(i);
  const L = limiti(varianti);
  const c = conta(alv);
  const r = anello(i);
  if (r === 0) return "archetipo";
  if (r === 1) return (c.q < L.q && c.q + c.a < L.tot) ? "qualita" : null;
  return (vicinoAQualita(i, alv) && c.a < L.a && c.q + c.a < L.tot) ? "abilita" : null;
}

export function postiLiberi(tipo, alveare, varianti = {}) {
  const alv = normalizza(alveare);
  const out = [];
  for (let i = 0; i < NUMERO; i++) {
    if (!alv[i].testo && tipoAccettato(i, alv, varianti) === tipo) out.push(i);
  }
  return out;
}

/** Perché la guida non accetta un tratto in un esagono vuoto: chiave di traduzione o null. */
export function motivoBlocco(i, alveare, varianti = {}) {
  const alv = normalizza(alveare);
  if (alv[i].testo || tipoAccettato(i, alv, varianti)) return null;
  const L = limiti(varianti);
  const c = conta(alv);
  if (anello(i) === 1) return c.q >= L.q ? "NTE.Guida.Blocco.Qualita" : "NTE.Guida.Blocco.Tratti";
  if (!vicinoAQualita(i, alv)) return "NTE.Guida.Blocco.Vicina";
  return c.a >= L.a ? "NTE.Guida.Blocco.Abilita" : "NTE.Guida.Blocco.Tratti";
}

export function orfana(i, alveare) {
  const alv = normalizza(alveare);
  return anello(i) === 2 && !!alv[i].testo && !vicinoAQualita(i, alv);
}

const GENERICI = ["infallibile", "ridurre il margine di errore", "perfetto", "sempre pronto", "riuscire"];

export function generico(testo) {
  return GENERICI.includes(String(testo || "").trim().toLowerCase());
}

/** Alveare di 19 esagoni da una scheda d'esempio: [[posizione, testo, tipo, alternativo?], ...]. */
export function daTratti(tratti) {
  const alv = Array.from({ length: NUMERO }, vuoto);
  for (const t of tratti || []) {
    const i = Number(t[0]);
    if (Number.isInteger(i) && i >= 0 && i < NUMERO) alv[i] = Object.assign(vuoto(), { testo: String(t[1]), alt: t[3] || "" });
  }
  return alv;
}

/** Poligoni per una miniatura dell'alveare: tipo per posizione. */
export function miniatura(tratti) {
  const mappa = {};
  for (const t of tratti || []) mappa[t[0]] = t[2];
  return POSIZIONI.map((p, i) => ({
    punti: PUNTI_ESTERNI.split(" ").map(c => {
      const [x, y] = c.split(",").map(Number);
      return `${x + p[0]},${y + p[1]}`;
    }).join(" "),
    tipo: mappa[i] || "vuoto"
  }));
}
