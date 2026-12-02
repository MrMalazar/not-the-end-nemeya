/**
 * Dati pronti per i modelli della scheda e della guida, senza dipendenze da Foundry.
 * t(chiave, dati) è la funzione di traduzione.
 */
import * as A from "./alveare.mjs";

/** Testo bianco o scuro sopra un colore, quello che si legge meglio (WCAG). */
export function testoSopra(colore) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(colore || "").trim());
  if (!m) return "#FFFFFF";
  const lin = c => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const [r, g, b] = [0, 2, 4].map(i => lin(parseInt(m[1].slice(i, i + 2), 16)));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const conBianco = 1.05 / (L + 0.05);
  const conScuro = (L + 0.05) / (0.0105 + 0.05);
  return conBianco >= conScuro ? "#FFFFFF" : "#15161B";
}

export function esagoni(alveare, o) {
  const alv = A.normalizza(alveare);
  return A.POSIZIONI.map((p, i) => {
    const e = alv[i];
    const tipo = A.tipoDi(i);
    const pieno = !!e.testo;
    const aperto = !!o.modifica && o.aperto === i;
    let valido = false;
    let bloccato = false;
    if (o.modifica && o.guida && !pieno) {
      valido = !!A.tipoAccettato(i, alv, o.varianti);
      bloccato = !valido;
    }
    const tag = pieno && e.alt ? o.t(`NTE.Alt.${e.alt}`) : o.t(`NTE.Tipo.${tipo}`);
    const lunghezza = e.testo.length;
    const inGioco = !o.modifica && pieno && !!o.inGioco && o.inGioco.has(i);
    let avviso = "";
    if (o.modifica && o.guida && pieno) {
      if (A.generico(e.testo)) avviso = o.t("NTE.Guida.Avviso.Generico");
      else if (A.orfana(i, alv)) avviso = o.t("NTE.Guida.Avviso.Orfana");
    }
    const stato = pieno ? "" : o.t(o.modifica ? (bloccato ? "NTE.Esagono.Chiuso" : "NTE.Esagono.Libero") : "NTE.Esagono.Vuoto");
    return {
      i,
      x: p[0],
      y: p[1],
      sx: (p[0] / A.LARGHEZZA * 100).toFixed(3),
      sy: (p[1] / A.ALTEZZA * 100).toFixed(3),
      tipo,
      testo: e.testo,
      tag,
      aperto,
      piu: valido,
      disabilitato: !o.modifica && !(pieno && o.puoProvare),
      label: pieno ? `${tag}: ${e.testo}` : `${tag}, ${stato}`,
      etichettaTipo: o.t(`NTE.Tipo.${tipo}`),
      rafforzato: e.rafforzato,
      mostraRafforzo: pieno && (!!o.modifica || e.rafforzato),
      puoRafforzare: !!o.modifica,
      etichettaRafforzo: o.t(e.rafforzato ? "NTE.Rafforzo.Togli" : "NTE.Rafforzo.Metti"),
      avviso,
      idInput: `${o.idBase}-esagono-${i}`,
      classi: [
        tipo,
        pieno ? "pieno" : "vuoto",
        valido ? "valido" : "",
        bloccato ? "bloccato" : "",
        aperto ? "aperto" : "",
        inGioco ? "in-gioco" : "",
        o.campo === `esagono:${i}` && !aperto ? "scelto" : "",
        lunghezza > 26 ? "lunghissimo" : (lunghezza > 15 ? "lungo" : "")
      ].filter(Boolean).join(" ")
    };
  });
}

export function checklist(nome, sys, varianti, t) {
  const alv = A.normalizza(sys.alveare);
  const c = A.conta(alv);
  const L = A.limiti(varianti);
  const std = A.standard(varianti);
  const nRisorse = (sys.risorse || []).filter(r => String(r.nome || "").trim()).length;
  const totOk = c.q + c.a >= L.tot;
  const qOk = std ? c.q >= 3 : totOk;
  const aOk = std ? c.a >= 4 : totOk;
  const frase = String(sys.frase || "").trim();
  const rischio = String(sys.rischio || "").trim();
  const n = String(nome || "").trim();
  const voce = (campo, etichetta, valore, livello) => ({
    campo, etichetta, valore,
    ok: livello === "ok", avviso: livello === "avviso", facoltativo: livello === "facoltativo"
  });
  return [
    voce("frase", t("NTE.Campo.Frase"), frase || t("NTE.Guida.DaScrivere"), frase ? "ok" : "avviso"),
    voce("archetipo", t("NTE.Tipo.archetipo"), alv[0].testo || t("NTE.Guida.Vuoto"), c.arc ? "ok" : "avviso"),
    voce("qualita", t("NTE.Tipo.qualitaPlurale"), std ? t("NTE.Guida.SuN", { n: c.q, tot: 3 }) : String(c.q), qOk ? "ok" : "avviso"),
    voce("abilita", t("NTE.Tipo.abilitaPlurale"), std ? t("NTE.Guida.SuN", { n: c.a, tot: 4 }) : String(c.a), aOk ? "ok" : "avviso"),
    voce("risorse", t("NTE.Campo.Risorse"), t("NTE.Guida.RisorseConta", { n: nRisorse }), nRisorse >= 3 && nRisorse <= 5 ? "ok" : "avviso"),
    voce("nome", t("NTE.Campo.Nome"), n || t("NTE.Guida.DaScegliere"), n ? "ok" : "avviso"),
    voce("rischio", t("NTE.Campo.Rischio"), rischio || t("NTE.Guida.Facoltativo"), rischio ? "ok" : "facoltativo")
  ];
}

/** Il campo in cui sta scrivendo il giocatore: "frase", "nome", "rischio", "risorse" o "esagono:N". */
export function tipoCampo(campo) {
  if (!campo) return null;
  if (campo.startsWith("esagono:")) return A.tipoDi(Number(campo.slice(8)));
  return campo;
}

export function testoGuida(campo, alveare, varianti, mancanti, t) {
  const tipo = tipoCampo(campo);
  const c = A.conta(alveare);
  const std = A.standard(varianti);
  const g = { chiave: tipo, kicker: t("NTE.Guida.Scheda"), titolo: t(mancanti ? "NTE.Guida.CosaResta" : "NTE.Guida.Completa"), righe: [], domande: [], nota: "", motivo: "", indeciso: false, riepilogo: !tipo };
  const testi = k => ({ kicker: t(`NTE.Guida.${k}.Kicker`), titolo: t(`NTE.Guida.${k}.Titolo`) });
  if (tipo === "frase") Object.assign(g, testi("Frase"), { righe: [t("NTE.Guida.Frase.Riga")], domande: [t("NTE.Guida.Frase.Domanda")], nota: t("NTE.Guida.Frase.Nota") });
  if (tipo === "rischio") Object.assign(g, testi("Rischio"), { righe: [t("NTE.Guida.Rischio.Riga")] });
  if (tipo === "risorse") Object.assign(g, testi("Risorse"), { righe: [t("NTE.Guida.Risorse.Riga")], nota: t("NTE.Guida.Risorse.Nota") });
  if (tipo === "nome") Object.assign(g, testi("Nome"), { righe: [t("NTE.Guida.Nome.Riga")] });
  if (tipo === "archetipo") Object.assign(g, testi("Archetipo"), { righe: [t("NTE.Guida.Archetipo.Riga"), t("NTE.Guida.Archetipo.Raccoglitori")] });
  if (tipo === "qualita") Object.assign(g, testi("Qualita"), { righe: [t("NTE.Guida.Qualita.Riga")], indeciso: true });
  if (tipo === "abilita") Object.assign(g, testi("Abilita"), { righe: [t("NTE.Guida.Abilita.Riga")], indeciso: true });
  if (tipo === "qualita" && std) g.kicker = `${g.kicker} · ${t("NTE.Guida.SuN", { n: c.q, tot: 3 })}`;
  if (tipo === "abilita" && std) g.kicker = `${g.kicker} · ${t("NTE.Guida.SuN", { n: c.a, tot: 4 })}`;
  if (campo && campo.startsWith("esagono:")) {
    const k = A.motivoBlocco(Number(campo.slice(8)), alveare, varianti);
    if (k) g.motivo = t(k);
  }
  return g;
}

/** Il genere e il raccoglitore attivi; se gli id non esistono, i primi dell'elenco. */
export function scegliRaccoglitore(GENERI, genere, raccoglitore) {
  const g = (GENERI || []).find(x => x.id === genere) || (GENERI || [])[0] || null;
  const r = g ? (g.raccoglitori.find(x => x.id === raccoglitore) || g.raccoglitori[0] || null) : null;
  return { g, r };
}

/** Chip dei generi e dei raccoglitori, con le fonti del raccoglitore attivo. */
export function contestoRaccoglitori(GENERI, genere, raccoglitore, t) {
  const { g, r } = scegliRaccoglitore(GENERI, genere, raccoglitore);
  return {
    generi: (GENERI || []).map(x => ({ id: x.id, nome: x.nome, attivo: !!g && x.id === g.id })),
    raccoglitori: g ? g.raccoglitori.map(x => ({ id: x.id, nome: x.nome, attivo: !!r && x.id === r.id })) : [],
    descrizioneGenere: g ? g.descrizione : "",
    fontiRaccoglitore: r && r.fonti && r.fonti.length ? t("NTE.Raccoglitori.Fonti", { fonti: r.fonti.join(", ") }) : ""
  };
}

/** Sezioni del compendio per il campo attivo, come nel mock della creazione. */
export function sezioniCompendio(o) {
  const { tab, campo, ESEMPI, AMBIENTAZIONI, SCHEDE, t } = o;
  const tipo = tipoCampo(campo);
  const amb = AMBIENTAZIONI.find(a => a.id === o.ambiente) || AMBIENTAZIONI[0];
  const chip = (testo, extra) => Object.assign({ testo, filtro: testo.toLowerCase() }, extra);
  const sez = (titolo, voci, extra = {}) => ({
    titolo,
    chips: voci.map(v => chip(v, { cat: extra.cat || "tratto", tipo: extra.tipo || "", alt: extra.alt || "" })),
    righe: !!extra.righe,
    chiave: extra.chiave || "",
    apribile: !!extra.chiave,
    aperta: extra.chiave ? (o.altAperto === extra.chiave || !!o.cerca) : true,
    etichetta: !!extra.etichetta
  });
  const alternativi = () => [{ titolo: t("NTE.Compendio.Alternativi"), chips: [], etichetta: true, aperta: false }]
    .concat(ESEMPI.alt.map(g => sez(t(`NTE.AltGruppo.${g.k}`), g.items, { alt: g.k, chiave: g.k })));
  const manuale = SCHEDE[0] ? SCHEDE[0].schede : [];
  let out = [];
  if (tab === "esempi") {
    if (!tipo) out = [sez(t("NTE.Tipo.archetipoPlurale"), ESEMPI.archetipi, { tipo: "archetipo" }), sez(t("NTE.Tipo.qualitaPlurale"), ESEMPI.qualita, { tipo: "qualita" }), sez(t("NTE.Tipo.abilitaPlurale"), ESEMPI.abilita, { tipo: "abilita" })].concat(alternativi());
    if (tipo === "archetipo") out = [sez(t("NTE.Tipo.archetipoPlurale"), ESEMPI.archetipi, { tipo: "archetipo" })];
    if (tipo === "qualita") out = [sez(t("NTE.Tipo.qualitaPlurale"), ESEMPI.qualita, { tipo: "qualita" })].concat(alternativi());
    if (tipo === "abilita") out = [sez(t("NTE.Tipo.abilitaPlurale"), ESEMPI.abilita, { tipo: "abilita" })].concat(alternativi());
    if (tipo === "frase") out = [sez(t("NTE.Compendio.Frasi"), ESEMPI.frasi.concat(manuale.map(s => s.frase).filter(Boolean)), { cat: "frase", righe: true })];
    if (tipo === "risorse") out = manuale.map(s => sez(t("NTE.Compendio.RisorseDi", { nome: s.nome }), s.risorse || [], { cat: "risorsa" }));
    if (tipo === "nome") {
      const nomi = [];
      SCHEDE.forEach(g => g.schede.forEach(s => nomi.push(s.nome)));
      out = [sez(t("NTE.Compendio.NomiEroi"), nomi, { cat: "nome" })];
    }
  } else if (tab === "raccoglitori") {
    const { g, r } = scegliRaccoglitore(o.GENERI, o.genere, o.raccoglitore);
    if (tipo === "frase" || tipo === "risorse") return sezioniCompendio(Object.assign({}, o, { tab: "esempi" }));
    if (r) {
      const se = (titolo, voci, extra) => (voci && voci.length ? sez(titolo, voci, extra) : null);
      const A_ = se(t("NTE.Tipo.archetipoPlurale"), r.archetipi, { tipo: "archetipo" });
      const Q_ = se(t("NTE.Tipo.qualitaPlurale"), r.qualita, { tipo: "qualita" });
      const B_ = se(t("NTE.Tipo.abilitaPlurale"), r.abilita, { tipo: "abilita" });
      const alt = se(t("NTE.Compendio.Alternativi"), r.alt, { alt: "altro" });
      if (!tipo) out = [A_, Q_, B_, alt];
      if (tipo === "archetipo") out = [A_];
      if (tipo === "qualita") out = [Q_, alt];
      if (tipo === "abilita") out = [B_, alt];
      if (tipo === "nome") out = (g.nomi || []).map(n => se(n.titolo, n.nomi, { cat: "nome" }));
      out = out.filter(Boolean);
    }
  } else if (tab === "ambientazioni" && amb) {
    const alt = sez(t("NTE.Compendio.Alternativi"), amb.alt, { alt: "altro" });
    if (!tipo) out = [sez(t("NTE.Tipo.archetipoPlurale"), amb.archetipi, { tipo: "archetipo" }), sez(t("NTE.Tipo.qualitaPlurale"), amb.qualita, { tipo: "qualita" }), sez(t("NTE.Tipo.abilitaPlurale"), amb.abilita, { tipo: "abilita" }), alt];
    if (tipo === "archetipo") out = [sez(t("NTE.Tipo.archetipoPlurale"), amb.archetipi, { tipo: "archetipo" })];
    if (tipo === "qualita") out = [sez(t("NTE.Tipo.qualitaPlurale"), amb.qualita, { tipo: "qualita" }), alt];
    if (tipo === "abilita") out = [sez(t("NTE.Tipo.abilitaPlurale"), amb.abilita, { tipo: "abilita" }), alt];
    if (tipo === "risorse") out = [sez(t("NTE.Compendio.Comuni"), amb.risorse.comuni, { cat: "risorsa" }), sez(t("NTE.Compendio.Rare"), amb.risorse.rare, { cat: "risorsa" }), sez(t("NTE.Compendio.Eccezionali"), amb.risorse.eccezionali, { cat: "risorsa" })];
    if (tipo === "nome") {
      out = [sez(t("NTE.Compendio.NomiTipici"), amb.nomi, { cat: "nome" })];
      if (amb.knight) out.push(sez(t("NTE.Compendio.PerKnight"), amb.knight, { cat: "nome" }));
    }
  }
  return out;
}

export function gruppiSchede(SCHEDE, confronto) {
  return SCHEDE.map(g => ({
    nome: g.gruppo,
    schede: g.schede.map(s => ({
      id: s.id,
      nome: s.nome,
      arch: s.arch,
      filtro: `${s.nome} ${s.arch}`.toLowerCase(),
      miniatura: A.miniatura(s.tratti),
      inConfronto: confronto.includes(s.id)
    }))
  }));
}

export function trovaScheda(SCHEDE, id) {
  for (const g of SCHEDE) {
    const s = g.schede.find(x => x.id === id);
    if (s) return Object.assign({ gruppo: g.gruppo }, s);
  }
  return null;
}

export function colonneConfronto(SCHEDE, confronto, t) {
  return confronto.map(id => trovaScheda(SCHEDE, id)).filter(Boolean).map(s => {
    const per = tipo => s.tratti.filter(x => x[2] === tipo).sort((a, b) => a[0] - b[0]).map(x => x[3] ? `${x[1]} (${t(`NTE.Alt.${x[3]}`)})` : x[1]);
    return {
      id: s.id,
      nome: s.nome,
      sotto: `${s.arch} · ${s.gruppo}`,
      miniatura: A.miniatura(s.tratti),
      archetipo: per("archetipo")[0] || "",
      qualita: per("qualita"),
      abilita: per("abilita")
    };
  });
}
