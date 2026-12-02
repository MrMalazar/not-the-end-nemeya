/**
 * Sfide del narratore (sezione «Dare vita alle sfide»), senza dipendenze da Foundry.
 * Difficoltà: "1"…"6" oppure "impossibile"; nelle eccezioni anche "come" (come la sfida).
 * Pericolo: 0 per niente, 4, 3, 2, 1. Nelle eccezioni -1 vuol dire «come la sfida».
 */

export const TIPI = ["persona", "gruppo", "luogo", "oggetto", "situazione", "fazione"];
export const ICONE_TIPO = {
  persona: "fa-solid fa-user",
  gruppo: "fa-solid fa-users",
  luogo: "fa-solid fa-map-location-dot",
  oggetto: "fa-solid fa-gem",
  situazione: "fa-solid fa-bolt",
  fazione: "fa-solid fa-flag"
};
export const DIFFICOLTA = ["1", "2", "3", "4", "5", "6", "impossibile"];
export const DIFFICOLTA_ECCEZIONE = ["come", "1", "2", "3", "4", "5", "6", "impossibile"];
export const PERICOLI = [0, 4, 3, 2, 1];
export const PERICOLI_ECCEZIONE = [-1, 0, 4, 3, 2, 1];
export const DOMANDE = ["segreti", "debolezze", "ragione", "chiSa", "dove", "come", "origini", "momenti", "custodisce", "beneRovina"];

/** I passi della creazione guidata: le cinque domande del manuale, con le eccezioni a parte, più le regole delle sfide avanzate. */
export const PASSI = ["chi", "difficolta", "eccezioni", "sventure", "complicazioni", "approfondimenti", "regole"];

export function pericoloEffettivo(pericolo, generale) {
  const p = Number(pericolo);
  return p === -1 ? Number(generale) || 0 : (Number.isFinite(p) ? p : 0);
}

export function difficoltaEffettiva(difficolta, generale) {
  return String(difficolta) === "come" ? String(generale) : String(difficolta);
}

export function impossibile(difficolta) {
  return String(difficolta) === "impossibile";
}

/** Sei gettoni neri per la difficoltà: pieni fino al valore. «Impossibile» non ne ha. */
export function gettoni(difficolta) {
  const n = Number(difficolta);
  if (!Number.isInteger(n)) return [];
  return [1, 2, 3, 4, 5, 6].map(k => ({ pieno: k <= n }));
}

/** Classe del pericolo per il colore del bollino: niente, poco, abbastanza, molto, estremo. */
export function classePericolo(p) {
  return ({ 0: "niente", 4: "poco", 3: "abbastanza", 2: "molto", 1: "estremo" })[Number(p)] ?? "niente";
}

/**
 * Una riga di «Difficoltà e pericolo delle prove».
 * t(chiave, dati) è la funzione di traduzione.
 */
export function riga(o, t) {
  const come = String(o.difficolta) === "come";
  const d = difficoltaEffettiva(o.difficolta, o.generaleDifficolta);
  const imp = impossibile(d);
  const pericolo = pericoloEffettivo(o.pericolo, o.generale);
  const eredita = Number(o.pericolo) === -1;
  return {
    indice: o.indice,
    prova: o.prova,
    impossibile: imp,
    difficolta: imp ? null : Number(d),
    pericolo,
    gettoni: imp ? [] : gettoni(d),
    classePericolo: classePericolo(pericolo),
    etichettaDifficolta: imp ? t("NTE.Sfida.Impossibile") : (t(`NTE.Difficolta.${d}`) + (come ? ` ${t("NTE.Sfida.ComeSfida")}` : "")),
    etichettaPericolo: imp ? "" : (pericolo ? t("NTE.Sfida.Esci", { n: pericolo }) : t("NTE.Sfida.PerNiente")) + (eredita ? ` ${t("NTE.Sfida.ComeSfida")}` : ""),
    breveDifficolta: imp ? t("NTE.Sfida.Impossibile") : t(`NTE.DifficoltaBreve.${d}`),
    brevePericolo: imp ? "" : (pericolo ? t("NTE.Sfida.EsciBreve", { n: pericolo }) : t("NTE.Sfida.Sicura")),
    puoUsare: !imp
  };
}

/** Le righe della sfida: la prima è quella generale, poi le eccezioni. */
export function righe(sys, t) {
  const generale = Number(sys.pericolo) || 0;
  const generaleDifficolta = sys.difficolta;
  const out = [riga({ indice: "generale", prova: t("NTE.Sfida.Affrontare"), difficolta: sys.difficolta, pericolo: generale, generale, generaleDifficolta }, t)];
  (sys.eccezioni || []).forEach((e, i) => {
    if (!String(e.prova || "").trim()) return;
    out.push(riga({ indice: i, prova: e.prova, difficolta: e.difficolta, pericolo: e.pericolo, generale, generaleDifficolta }, t));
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
    difficolta = difficoltaEffettiva(e.difficolta, sys.difficolta);
    pericolo = pericoloEffettivo(e.pericolo, generale);
  }
  if (impossibile(difficolta) || !Number.isInteger(Number(difficolta))) return null;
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

/* ------------------------------------------------------------------ */
/*  Sfide raccolte dal manuale e da Echoes                            */
/* ------------------------------------------------------------------ */

/** I dati della scheda di una sfida a partire da una sfida raccolta (la prima prova è quella generale). */
export function daRaccolta(s) {
  const [g, ...altre] = s.prove;
  return {
    name: s.nome,
    "system.tipo": s.tipo,
    "system.descrizione": s.descrizione,
    "system.difficolta": g.difficolta,
    "system.pericolo": g.pericolo,
    "system.eccezioni": altre.map(p => ({ prova: p.prova, difficolta: p.difficolta, pericolo: p.pericolo })),
    "system.sventure": (s.sventure || []).map(testo => ({ testo })),
    "system.complicazioni": (s.complicazioni || []).map(testo => ({ testo })),
    "system.approfondimenti": s.approfondimenti ? [{ domanda: "", risposta: s.approfondimenti }] : [],
    "system.regole": s.regole || "",
    "system.fonte": fonte(s)
  };
}

export function fonte(s) {
  return s && s.fonte ? `${s.fonte.libro}, p. ${s.fonte.pagina}${s.ambientazione ? ` · ${s.ambientazione}` : ""}` : "";
}

/** Una sfida raccolta come la vuole la scheda: per le righe serve la forma di system. */
export function comeSistema(s) {
  const [g, ...altre] = s.prove;
  return {
    tipo: s.tipo,
    descrizione: s.descrizione,
    difficolta: g.difficolta,
    pericolo: g.pericolo,
    eccezioni: altre.map(p => ({ prova: p.prova, difficolta: p.difficolta, pericolo: p.pericolo }))
  };
}

const minuscolo = s => String(s || "").toLowerCase();

/**
 * La libreria filtrata e divisa per tipo.
 * o: { SFIDE, tipo, genere, cerca, scelta, t }
 */
export function libreria(o) {
  const { SFIDE, t } = o;
  const q = minuscolo(o.cerca).trim();
  const passa = s => (!o.tipo || s.tipo === o.tipo)
    && (!o.genere || (s.generi || []).includes(o.genere))
    && (!q || minuscolo([s.nome, s.ambientazione, s.descrizione].concat(s.prove.map(p => p.prova), s.sventure, s.complicazioni).join(" ")).includes(q));
  const filtrate = SFIDE.filter(passa);
  const conta = k => SFIDE.filter(s => s.tipo === k && (!o.genere || (s.generi || []).includes(o.genere))).length;
  const gruppi = TIPI.map(k => ({
    tipo: k,
    icona: ICONE_TIPO[k],
    titolo: t(`NTE.Sfida.TipoPlurale.${k}`),
    sfide: filtrate.filter(s => s.tipo === k).map(s => {
      const g = riga({ indice: "generale", prova: "", difficolta: s.prove[0].difficolta, pericolo: s.prove[0].pericolo, generale: s.prove[0].pericolo, generaleDifficolta: s.prove[0].difficolta }, t);
      return {
        id: s.id,
        nome: s.nome,
        ambientazione: s.ambientazione,
        gettoni: g.gettoni,
        impossibile: g.impossibile,
        breveDifficolta: g.breveDifficolta,
        brevePericolo: g.brevePericolo,
        classePericolo: g.classePericolo,
        avanzata: !!s.avanzata,
        nProve: s.prove.length,
        scelta: s.id === o.scelta
      };
    })
  })).filter(gr => gr.sfide.length);
  return {
    tipi: [{ valore: "", etichetta: t("NTE.Libreria.Tutti"), icona: "fa-solid fa-layer-group", n: SFIDE.filter(s => !o.genere || (s.generi || []).includes(o.genere)).length, attivo: !o.tipo }]
      .concat(TIPI.map(k => ({ valore: k, etichetta: t(`NTE.Sfida.TipoPlurale.${k}`), icona: ICONE_TIPO[k], n: conta(k), attivo: o.tipo === k }))),
    gruppi,
    trovate: filtrate.length,
    totale: SFIDE.length
  };
}

/** La sfida scelta nella libreria, pronta per il dettaglio. */
export function dettaglio(SFIDE, id, t) {
  const s = SFIDE.find(x => x.id === id);
  if (!s) return null;
  const sys = comeSistema(s);
  const prove = righe(Object.assign({}, sys, { eccezioni: sys.eccezioni }), t).map((r, i) => Object.assign(r, { prova: s.prove[i].prova, k: i }));
  return {
    id: s.id,
    nome: s.nome,
    tipo: s.tipo,
    icona: ICONE_TIPO[s.tipo],
    etichettaTipo: t(`NTE.Sfida.Tipo.${s.tipo}`),
    ambientazione: s.ambientazione,
    fonte: fonte(s),
    descrizione: s.descrizione,
    prove,
    sventure: s.sventure || [],
    complicazioni: s.complicazioni || [],
    approfondimenti: s.approfondimenti || "",
    regole: s.regole || "",
    testo: s.testo || [],
    avanzata: !!s.avanzata
  };
}

/** La richiesta di prova da una riga di una sfida raccolta (k: indice della prova). */
export function richiestaDaRaccolta(s, k, t) {
  if (!s || !s.prove[k]) return null;
  const g = s.prove[0];
  const p = s.prove[k];
  const difficolta = difficoltaEffettiva(p.difficolta, g.difficolta);
  if (impossibile(difficolta)) return null;
  const pericolo = pericoloEffettivo(p.pericolo, g.pericolo);
  return { sfida: s.nome, prova: p.prova, obiettivo: `${p.prova} · ${s.nome}`, difficolta: Number(difficolta), pericolo };
}

/**
 * Esempi per un passo della creazione guidata, presi dalle sfide raccolte dello stesso tipo
 * (se sono poche, anche dalle altre). Al massimo n voci, senza doppioni.
 */
export function esempiPasso(SFIDE, tipo, passo, n = 12) {
  const stesse = SFIDE.filter(s => s.tipo === tipo);
  const fonti = stesse.length >= 4 ? stesse : stesse.concat(SFIDE.filter(s => s.tipo !== tipo));
  const visti = new Set();
  const out = [];
  const metti = (testo, extra = {}) => {
    const k = minuscolo(testo);
    if (!testo || visti.has(k) || out.length >= n) return;
    visti.add(k);
    out.push(Object.assign({ testo }, extra));
  };
  for (const s of fonti) {
    if (passo === "sventure") (s.sventure || []).forEach(x => metti(x, { da: s.nome }));
    if (passo === "complicazioni") (s.complicazioni || []).forEach(x => metti(x, { da: s.nome }));
    if (passo === "eccezioni") s.prove.slice(1).filter(p => p.difficolta !== "come").forEach(p => metti(p.prova, { da: s.nome, difficolta: p.difficolta, pericolo: p.pericolo }));
    if (passo === "chi" && s.tipo === tipo) metti(s.descrizione, { da: s.nome });
    if (passo === "difficolta" && s.tipo === tipo) metti(s.prove[0].prova, { da: s.nome, difficolta: s.prove[0].difficolta, pericolo: s.prove[0].pericolo });
    if (passo === "regole" && s.regole) metti(s.regole, { da: s.nome });
  }
  return out;
}
