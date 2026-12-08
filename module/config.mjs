export const SISTEMA = "not-the-end-nemeya";

export const percorso = p => `systems/${SISTEMA}/${p}`;

export const NTE = {
  difficolta: [1, 2, 3, 4, 5, 6],
  pericoli: [0, 4, 3, 2, 1],
  colori: [
    { valore: "#9A521F", nome: "rame" },
    { valore: "#1F6E68", nome: "petrolio" },
    { valore: "#2E5E98", nome: "blu" },
    { valore: "#664A90", nome: "viola" },
    { valore: "#5E6826", nome: "oliva" }
  ],
  coloreDiSerie: "#9A521F",
  // Per i simboli dei tratti, oltre ai colori della scheda: uno chiaro e uno scuro.
  coloriSimboli: [
    { valore: "#E9E4DA", nome: "avorio" },
    { valore: "#3A3530", nome: "inchiostro" }
  ],
  // Per la singola cella dell'alveare: i colori della scheda, due in più e uno scuro.
  coloriCelle: [
    { valore: "#9A521F", nome: "rame" },
    { valore: "#1F6E68", nome: "petrolio" },
    { valore: "#2E5E98", nome: "blu" },
    { valore: "#664A90", nome: "viola" },
    { valore: "#5E6826", nome: "oliva" },
    { valore: "#9B2F2A", nome: "rosso" },
    { valore: "#A87A16", nome: "ocra" },
    { valore: "#3A3530", nome: "inchiostro" }
  ]
};

/** renderTemplate e loadTemplates hanno cambiato posto in v13: si prende quello che c'è. */
export function renderizza(percorsoModello, dati) {
  const fn = foundry.applications?.handlebars?.renderTemplate ?? globalThis.renderTemplate;
  return fn(percorsoModello, dati);
}

export function precarica(percorsi) {
  const fn = foundry.applications?.handlebars?.loadTemplates ?? globalThis.loadTemplates;
  return fn(percorsi);
}

export const t = (chiave, dati) => (dati ? game.i18n.format(chiave, dati) : game.i18n.localize(chiave));

export function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
}

/**
 * Un testo con i segni ○ e ● diventa HTML con i gettoni disegnati (bianchi e neri, con l'esagono inciso):
 * i segni restano nei testi, così valgono anche dove non c'è HTML (titoli, lettori di schermo).
 */
export function gettoniHtml(testo, etichette = { bianco: "○", nero: "●" }) {
  return escapeHtml(testo)
    .replace(/○/g, `<span class="nte-gettone bianco mini" role="img" aria-label="${escapeHtml(etichette.bianco)}"></span>`)
    .replace(/●/g, `<span class="nte-gettone nero mini" role="img" aria-label="${escapeHtml(etichette.nero)}"></span>`);
}

/**
 * Contenuto per DialogV2. Da Foundry 14 un contenuto in testo passa da cleanHTML, che toglie gli <svg>
 * (i simboli dei tratti): un elemento invece entra com'è. Foundry 13 vuole il testo.
 */
export function contenutoFinestra(html) {
  if ((globalThis.game?.release?.generation ?? 13) < 14 || typeof document === "undefined") return html;
  const div = document.createElement("div");
  div.innerHTML = html;
  return div;
}

