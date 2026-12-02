/**
 * Sfide del narratore (sezione «Dare vita alle sfide»), senza dipendenze da Foundry.
 * Difficoltà: "1"…"6" oppure "impossibile". Pericolo: 0 per niente, 4, 3, 2, 1.
 * Nelle eccezioni il pericolo -1 vuol dire «come la sfida»: l'eccezione cambia solo quello che dice.
 */

export const TIPI = ["persona", "gruppo", "luogo", "oggetto", "situazione", "fazione"];
export const DIFFICOLTA = ["1", "2", "3", "4", "5", "6", "impossibile"];
export const PERICOLI = [0, 4, 3, 2, 1];
export const PERICOLI_ECCEZIONE = [-1, 0, 4, 3, 2, 1];
export const DOMANDE = ["segreti", "debolezze", "ragione", "chiSa", "dove", "come", "origini", "momenti", "custodisce", "beneRovina"];

export function pericoloEffettivo(pericolo, generale) {
  const p = Number(pericolo);
  return p === -1 ? Number(generale) || 0 : (Number.isFinite(p) ? p : 0);
}

export function impossibile(difficolta) {
  return String(difficolta) === "impossibile";
}

/**
 * Una riga di «Difficoltà e pericolo delle prove».
 * t(chiave, dati) è la funzione di traduzione.
 */
export function riga(o, t) {
  const imp = impossibile(o.difficolta);
  const pericolo = pericoloEffettivo(o.pericolo, o.generale);
  const eredita = Number(o.pericolo) === -1;
  return {
    indice: o.indice,
    prova: o.prova,
    impossibile: imp,
    difficolta: imp ? null : Number(o.difficolta),
    pericolo,
    etichettaDifficolta: imp ? t("NTE.Sfida.Impossibile") : t(`NTE.Difficolta.${o.difficolta}`),
    etichettaPericolo: imp ? "" : (pericolo ? t("NTE.Sfida.Esci", { n: pericolo }) : t("NTE.Sfida.PerNiente")) + (eredita ? ` ${t("NTE.Sfida.ComeSfida")}` : ""),
    puoUsare: !imp
  };
}

/** Le righe della sfida: la prima è quella generale, poi le eccezioni. */
export function righe(sys, t) {
  const generale = Number(sys.pericolo) || 0;
  const out = [riga({ indice: "generale", prova: t("NTE.Sfida.Affrontare"), difficolta: sys.difficolta, pericolo: generale, generale }, t)];
  (sys.eccezioni || []).forEach((e, i) => {
    if (!String(e.prova || "").trim()) return;
    out.push(riga({ indice: i, prova: e.prova, difficolta: e.difficolta, pericolo: e.pericolo, generale }, t));
  });
  return out;
}

/** Dati della richiesta di prova che il narratore manda in chat. */
export function richiesta(nome, sys, indice, t) {
  const generale = Number(sys.pericolo) || 0;
  let prova, difficolta, pericolo;
  if (indice === "generale") {
    prova = t("NTE.Sfida.Affrontare");
    difficolta = sys.difficolta;
    pericolo = generale;
  } else {
    const e = (sys.eccezioni || [])[Number(indice)];
    if (!e) return null;
    prova = e.prova;
    difficolta = e.difficolta;
    pericolo = pericoloEffettivo(e.pericolo, generale);
  }
  if (impossibile(difficolta)) return null;
  return {
    sfida: nome,
    prova,
    obiettivo: `${prova} · ${nome}`,
    difficolta: Number(difficolta),
    pericolo
  };
}

export function vuota(sys) {
  return !String(sys.descrizione || "").trim()
    && !(sys.eccezioni || []).length
    && !(sys.sventure || []).length
    && !(sys.complicazioni || []).length
    && !(sys.approfondimenti || []).length
    && !String(sys.regole || "").trim();
}
