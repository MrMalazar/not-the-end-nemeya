/**
 * Sacchetto e prova, senza dipendenze da Foundry.
 * "bianco" è il successo (○), "nero" la complicazione (●).
 */

export const BIANCO = "bianco";
export const NERO = "nero";

/** Difficoltà: numero di ● nel sacchetto (sezione «Difficoltà» del manuale). */
export const DIFFICOLTA = [1, 2, 3, 4, 5, 6];

/** Pericolo: numero di ● estratti con cui si esce di scena; 0 vuol dire mai (sezione «Pericolo»). */
export const PERICOLI = [0, 4, 3, 2, 1];

/**
 * Compone il sacchetto di una prova (sezione «Comporre il sacchetto»).
 * - 1 ○ per tratto in gioco, più il ○ di ogni tratto rafforzato
 * - tanti ● quanta la difficoltà, più i ● delle sventure in gioco
 * - 1 ● per cicatrice in gioco
 * - 1 ○ per aiuto, 1 ● per ostacolo
 * - prova di gruppo: 1 ○ per eroe con un tratto, 1 ● per eroe senza tratti
 * - confusione: i tratti aggiungono gettoni pescati a caso invece dei ○
 */
export function componi(o = {}, rng = Math.random) {
  const n = v => Math.max(0, Math.floor(Number(v) || 0));
  const tratti = n(o.tratti);
  const rafforzati = n(o.rafforzati);
  const aiuti = n(o.aiuti);
  const casuali = [];
  let bianchi = 0;
  let neri = 0;

  const aCaso = quanti => {
    for (let i = 0; i < quanti; i++) {
      const g = pescaRiserva(rng);
      casuali.push(g);
      if (g === BIANCO) bianchi++;
      else neri++;
    }
  };

  if (o.confusione) aCaso(tratti);
  else bianchi += tratti;
  bianchi += rafforzati;

  if (o.confusione && o.aiutoConfuso) aCaso(aiuti);
  else bianchi += aiuti;

  bianchi += n(o.partecipanti);
  neri += n(o.difficolta) + n(o.sventure) + n(o.cicatrici) + n(o.ostacoli) + n(o.intralci);

  return { bianchi, neri, casuali };
}

/**
 * Un gettone pescato alla cieca dalla riserva (confusione).
 * Si assume una riserva con ○ e ● in pari numero.
 */
export function pescaRiserva(rng = Math.random) {
  return rng() < 0.5 ? BIANCO : NERO;
}

export function riempi(bianchi, neri) {
  return [...Array(Math.max(0, bianchi)).fill(BIANCO), ...Array(Math.max(0, neri)).fill(NERO)];
}

/** Estrae n gettoni alla cieca, tutti in una volta. */
export function estrai(sacchetto, quanti, rng = Math.random) {
  const resto = sacchetto.slice();
  const estratti = [];
  for (let i = 0; i < quanti && resto.length; i++) {
    const j = Math.floor(rng() * resto.length);
    estratti.push(resto.splice(j, 1)[0]);
  }
  return { estratti, resto };
}

export function conta(gettoni) {
  let bianchi = 0, neri = 0;
  for (const g of gettoni || []) {
    if (g === BIANCO) bianchi++;
    else if (g === NERO) neri++;
  }
  return { bianchi, neri };
}

/** Quanti se ne possono estrarre la prima volta: da 1 a 4, mai più di quelli nel sacchetto. */
export function massimoPrima(totale) {
  return Math.max(1, Math.min(4, totale));
}

/** Con il rischio si arriva sempre a 5 estratti in tutto (sezione «Decidere se rischiare»). */
export function quantiRischio(primi) {
  return Math.max(0, 5 - primi.length);
}

export function puoRischiare(primi, resto, giaRischiato = false) {
  const k = quantiRischio(primi);
  return !giaRischiato && primi.length > 0 && k > 0 && resto.length >= k;
}

/** Ogni cicatrice in gioco permette di ignorare 1 ● estratto. */
export function neriEffettivi(neri, ignorabili) {
  return Math.max(0, neri - Math.max(0, ignorabili || 0));
}

export function esceDiScena(neri, pericolo) {
  return pericolo > 0 && neri >= pericolo;
}

function combinazioni(n, k) {
  if (k < 0 || k > n) return 0;
  k = Math.min(k, n - k);
  let r = 1;
  for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}

/** Probabilità di estrarre esattamente x ● su k, da un sacchetto con b ○ e n ●. */
export function probNeri(b, n, k, x) {
  const tot = combinazioni(b + n, k);
  if (!tot) return 0;
  return combinazioni(n, x) * combinazioni(b, k - x) / tot;
}

export function probAlmenoUnBianco(b, n, k) {
  if (k <= 0 || b + n === 0) return 0;
  return 1 - probNeri(b, n, k, k);
}

/** Probabilità di uscire di scena, tenendo conto dei ● che le cicatrici fanno ignorare. */
export function probUscita(b, n, k, pericolo, ignorabili = 0) {
  if (pericolo <= 0) return 0;
  let p = 0;
  for (let x = 0; x <= k; x++) {
    if (neriEffettivi(x, ignorabili) >= pericolo) p += probNeri(b, n, k, x);
  }
  return p;
}
